<#
.SYNOPSIS
  M31A Official Installer for Windows PowerShell (5.1+ and 7+).

.DESCRIPTION
  Downloads the verified M31A Windows x64 release artifact from GitHub Releases,
  verifies its SHA-256 checksum against SHA256SUMS.txt, installs into a
  user-owned directory by default (%LOCALAPPDATA%\Programs\M31A), updates the
  User PATH safely, and verifies `m31a --version` and `m31a --help`.

  Official website: https://m31a.tonmoyinfrastructure.org/install

  Security notes:
    - HTTPS (TLS 1.2+) only; insecure TLS fallbacks are never used.
    - Mandatory SHA-256 verification before extracting or running any artifact.
    - SHA256SUMS.txt is fetched from the same GitHub Release endpoint; it guards
      against corrupted/truncated downloads, not compromised release infrastructure.
    - Protects against Zip Slip path traversal during extraction.
    - Never overwrites Chocolatey-, npm-, or MSI-managed installations.

.EXAMPLE
  irm https://m31a.tonmoyinfrastructure.org/install.ps1 | iex

.EXAMPLE
  .\install.ps1 -Version 2.7.0 -DryRun

.EXAMPLE
  .\install.ps1 -InstallDir "$env:USERPROFILE\tools\m31a" -Yes
#>

[CmdletBinding()]
param(
  [Alias('v')]
  [string]$Version = '',

  [string]$InstallDir = '',

  [ValidateSet('auto', 'zip', 'exe', 'msi')]
  [string]$Method = 'auto',

  [Alias('y')]
  [switch]$Yes,

  [switch]$DryRun,

  [switch]$Force,

  [switch]$NoModifyPath,

  [switch]$AllowPrerelease,

  [Alias('h')]
  [switch]$Help
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

# Support parameters passed via environment variables (used by install.cmd and irm|iex wrappers)
if (-not $Version -and $env:M31A_VERSION) { $Version = $env:M31A_VERSION }
if (-not $InstallDir -and $env:M31A_INSTALL_DIR) { $InstallDir = $env:M31A_INSTALL_DIR }
if ($Method -eq 'auto' -and $env:M31A_INSTALL_METHOD) { $Method = $env:M31A_INSTALL_METHOD }
if (-not $Yes -and $env:M31A_YES -eq '1') { $Yes = $true }
if (-not $DryRun -and $env:M31A_DRY_RUN -eq '1') { $DryRun = $true }
if (-not $Force -and $env:M31A_FORCE -eq '1') { $Force = $true }
if (-not $NoModifyPath -and $env:M31A_NO_MODIFY_PATH -eq '1') { $NoModifyPath = $true }
if (-not $AllowPrerelease -and $env:M31A_ALLOW_PRERELEASE -eq '1') { $AllowPrerelease = $true }
if (-not $Help -and $env:M31A_HELP -eq '1') { $Help = $true }

$script:InstallerVersion = '1.0.0'
$script:RepoSlug = 'eshanized/M31A'
$script:ApiBase = "https://api.github.com/repos/$($script:RepoSlug)"
$script:DownloadPrefix = "https://github.com/$($script:RepoSlug)/releases/download/"
$script:WebsiteInstallUrl = 'https://m31a.tonmoyinfrastructure.org/install'
$script:MsiUpgradeCode = '{A9C4E12B-7B4F-4E91-8A54-3B2E9D6F1C80}'
$script:ReceiptName = '.m31a-installer-receipt.json'

function Show-Usage {
  @"
M31A Official Windows Installer v$($script:InstallerVersion)

Usage:
  install.ps1 [options]
  irm https://m31a.tonmoyinfrastructure.org/install.ps1 | iex

Options:
  -Help                 Show this help message and exit
  -Version <ver>        Install a specific release (e.g. 2.7.0 or v2.7.0)
  -InstallDir <dir>     Custom user-owned installation directory
                        (default: %LOCALAPPDATA%\Programs\M31A)
  -Method <mode>        Artifact selection: auto, zip, exe, msi
                        (default: auto -> user-owned portable .zip)
  -Yes                  Run non-interactively
  -DryRun               Detect platform, resolve release metadata, and print
                        planned operations without downloading or modifying files
  -Force                Reinstall even if the same installer-managed version is
                        already installed
  -NoModifyPath         Do not append the install directory to the User PATH
  -AllowPrerelease      Allow installing an explicit prerelease version tag

Environment variables (for irm | iex and install.cmd):
  M31A_VERSION, M31A_INSTALL_DIR, M31A_INSTALL_METHOD, M31A_YES=1,
  M31A_DRY_RUN=1, M31A_FORCE=1, M31A_NO_MODIFY_PATH=1,
  M31A_ALLOW_PRERELEASE=1, GITHUB_TOKEN / GH_TOKEN

Supported platforms:
  - Windows x64 (win32-x64): .zip (default), .exe, .msi (stable releases only)
  - Windows ARM64 is not currently supported by published native releases.

More information: $($script:WebsiteInstallUrl)
"@ | Write-Host
}

function Write-Info([string]$Message) { Write-Host "[info] $Message" -ForegroundColor Cyan }
function Write-Ok([string]$Message)   { Write-Host "[ok] $Message" -ForegroundColor Green }
function Write-Warn([string]$Message) { Write-Host "[warn] $Message" -ForegroundColor Yellow }
function Write-Err([string]$Message)  { Write-Host "[error] $Message" -ForegroundColor Red }

function Test-ValidVersion([string]$Raw) {
  if ([string]::IsNullOrWhiteSpace($Raw)) { return $false }
  $clean = $Raw.Trim() -replace '^v', ''
  return $clean -match '^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)(-[0-9A-Za-z.-]+)?$'
}

function Get-NormalizedVersion([string]$Raw) {
  return ($Raw.Trim() -replace '^v', '')
}

function Test-DownloadUrl([string]$Url) {
  if ([string]::IsNullOrWhiteSpace($Url)) { return $false }
  if (-not $Url.StartsWith($script:DownloadPrefix, [System.StringComparison]::Ordinal)) { return $false }
  if ($Url -match '[\r\n\s]') { return $false }
  return $true
}

function Enable-Tls12 {
  try {
    $current = [System.Net.ServicePointManager]::SecurityProtocol
    [System.Net.ServicePointManager]::SecurityProtocol = $current -bor [System.Net.SecurityProtocolType]::Tls12
  } catch {
    # PowerShell 7+ on .NET Core manages TLS automatically
  }
}

function Get-M31APlatform {
  $isWin = $false
  if ($PSVersionTable.PSVersion.Major -ge 6) {
    $isWin = [System.Runtime.InteropServices.RuntimeInformation]::IsOSPlatform([System.Runtime.InteropServices.OSPlatform]::Windows)
  } else {
    $isWin = ($env:OS -eq 'Windows_NT')
  }

  if (-not $isWin) {
    throw "This installer is for Windows. On Linux, macOS, or WSL run:`n  curl -fsSL https://m31a.tonmoyinfrastructure.org/install.sh | bash"
  }

  $archRaw = ''
  try {
    $archRaw = [System.Runtime.InteropServices.RuntimeInformation]::OSArchitecture.ToString()
  } catch {
    if ($env:PROCESSOR_ARCHITEW6432) {
      $archRaw = $env:PROCESSOR_ARCHITEW6432
    } else {
      $archRaw = $env:PROCESSOR_ARCHITECTURE
    }
  }

  switch -Regex ($archRaw) {
    '^(X64|AMD64)$' {
      return 'win32-x64'
    }
    '^(Arm64|ARM64)$' {
      throw "Windows ARM64 is not currently supported by published M31A native releases.`nYou can run M31A under WSL2 or install via npm with Node.js >= 22:`n  npm install -g m31a`nSee: $($script:WebsiteInstallUrl)"
    }
    default {
      throw "Unsupported Windows architecture '$archRaw'. Only Windows x64 (win32-x64) is currently supported."
    }
  }
}

function Invoke-ApiJson([string]$Url) {
  if (-not $Url.StartsWith('https://', [System.StringComparison]::OrdinalIgnoreCase)) {
    throw "Refusing non-HTTPS URL: $Url"
  }

  $headers = @{
    'Accept'     = 'application/vnd.github+json'
    'User-Agent' = "m31a-installer/$($script:InstallerVersion)"
  }
  $token = if ($env:GITHUB_TOKEN) { $env:GITHUB_TOKEN } elseif ($env:GH_TOKEN) { $env:GH_TOKEN } else { '' }
  if ($token) {
    $headers['Authorization'] = "Bearer $token"
  }

  $attempts = 3
  for ($i = 1; $i -le $attempts; $i++) {
    try {
      $params = @{
        Uri        = $Url
        Headers    = $headers
        Method     = 'Get'
        TimeoutSec = 30
      }
      if ($PSVersionTable.PSVersion.Major -lt 6) {
        $params['UseBasicParsing'] = $true
      }
      return Invoke-RestMethod @params
    } catch {
      $status = 0
      if ($_.Exception.Response -and $_.Exception.Response.StatusCode) {
        $status = [int]$_.Exception.Response.StatusCode
      }
      if ($status -eq 404) {
        throw "Release metadata not found (HTTP 404): $Url"
      }
      if ($status -eq 403 -or $status -eq 429) {
        throw "GitHub API rate limit exceeded (HTTP $status). Wait a few minutes, set GITHUB_TOKEN, or retry later."
      }
      if ($i -eq $attempts) {
        throw "Failed to fetch release metadata from $Url after $attempts attempts: $($_.Exception.Message)"
      }
      Start-Sleep -Seconds (2 * $i)
    }
  }
}

function Save-HttpsFile([string]$Url, [string]$OutFile) {
  if (-not (Test-DownloadUrl $Url)) {
    throw "Refusing unexpected download URL: $Url"
  }

  $attempts = 3
  $prevProgress = $ProgressPreference
  $ProgressPreference = 'SilentlyContinue'
  try {
    for ($i = 1; $i -le $attempts; $i++) {
      try {
        $params = @{
          Uri        = $Url
          OutFile    = $OutFile
          Headers    = @{ 'User-Agent' = "m31a-installer/$($script:InstallerVersion)" }
          TimeoutSec = 300
        }
        if ($PSVersionTable.PSVersion.Major -lt 6) {
          $params['UseBasicParsing'] = $true
        }
        Invoke-WebRequest @params
        return
      } catch {
        if (Test-Path -LiteralPath $OutFile) {
          Remove-Item -LiteralPath $OutFile -Force -ErrorAction SilentlyContinue
        }
        if ($i -eq $attempts) {
          throw "Download failed for $Url after $attempts attempts: $($_.Exception.Message)"
        }
        Start-Sleep -Seconds (2 * $i)
      }
    }
  } finally {
    $ProgressPreference = $prevProgress
  }
}

function Get-ExpectedSha256([string]$SumsPath, [string]$AssetName) {
  $lines = Get-Content -LiteralPath $SumsPath -Encoding UTF8
  $matchesList = New-Object System.Collections.Generic.List[string]
  foreach ($raw in $lines) {
    $line = $raw.Trim()
    if (-not $line) { continue }
    if ($line -match '^([0-9a-fA-F]{64})\s+\*?(\S+)$') {
      if ($Matches[2] -eq $AssetName) {
        $matchesList.Add($Matches[1].ToLowerInvariant())
      }
    }
  }
  if ($matchesList.Count -eq 0) {
    throw "No checksum entry found for '$AssetName' in SHA256SUMS.txt. Aborting."
  }
  if ($matchesList.Count -gt 1) {
    throw "Multiple checksum entries found for '$AssetName' in SHA256SUMS.txt. Aborting."
  }
  return $matchesList[0]
}

function Confirm-Sha256([string]$FilePath, [string]$SumsPath, [string]$AssetName) {
  $expected = Get-ExpectedSha256 -SumsPath $SumsPath -AssetName $AssetName
  $actual = (Get-FileHash -LiteralPath $FilePath -Algorithm SHA256).Hash.ToLowerInvariant()
  if ($actual -ne $expected) {
    throw "SHA-256 checksum mismatch for $AssetName!`n  Expected: $expected`n  Actual:   $actual`nInstallation aborted. Do not run the downloaded file."
  }
  Write-Ok "SHA-256 verified for $AssetName ($($actual.Substring(0, 16))...)"
}

function Expand-ZipSafely([string]$ZipPath, [string]$DestinationDir) {
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  $fullDest = [System.IO.Path]::GetFullPath($DestinationDir)
  if (-not $fullDest.EndsWith([System.IO.Path]::DirectorySeparatorChar)) {
    $fullDest += [System.IO.Path]::DirectorySeparatorChar
  }

  $archive = [System.IO.Compression.ZipFile]::OpenRead($ZipPath)
  try {
    foreach ($entry in $archive.Entries) {
      $relName = $entry.FullName
      if ($relName -match '(^|[\\/])\.\.([\\/]|$)' -or [System.IO.Path]::IsPathRooted($relName)) {
        throw "Refusing ZIP archive containing unsafe path entry: $relName"
      }
      $targetPath = [System.IO.Path]::GetFullPath((Join-Path $DestinationDir $relName))
      if (-not $targetPath.StartsWith($fullDest, [System.StringComparison]::OrdinalIgnoreCase)) {
        throw "Refusing ZIP archive entry escaping destination directory: $relName"
      }
    }
  } finally {
    $archive.Dispose()
  }

  Expand-Archive -LiteralPath $ZipPath -DestinationPath $DestinationDir -Force
}

function Test-IsAdministrator {
  try {
    $identity = [Security.Principal.WindowsIdentity]::GetCurrent()
    $principal = New-Object Security.Principal.WindowsPrincipal($identity)
    return $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
  } catch {
    return $false
  }
}

function Get-MsiInstallInfo {
  $roots = @(
    'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*',
    'HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*'
  )
  foreach ($root in $roots) {
    $items = Get-ItemProperty -Path $root -ErrorAction SilentlyContinue
    foreach ($item in $items) {
      $psChild = $item.PSChildName
      $dispName = $null
      if ($item.PSObject.Properties['DisplayName']) { $dispName = $item.DisplayName }
      if ($psChild -eq $script:MsiUpgradeCode -or $dispName -eq 'M31A') {
        return $item
      }
    }
  }
  return $null
}

function Get-ExistingInstallOwner([string]$TargetDir) {
  $existing = Get-Command m31a -ErrorAction SilentlyContinue
  $receiptPath = Join-Path $TargetDir $script:ReceiptName

  if ($existing) {
    $src = $existing.Source
    if ($src -like '*\chocolatey\*' -or ($env:ChocolateyInstall -and $src.StartsWith($env:ChocolateyInstall, [System.StringComparison]::OrdinalIgnoreCase))) {
      return [PSCustomObject]@{ Owner = 'chocolatey'; Path = $src }
    }
    if ($src -like '*\npm\*' -or $src -like '*\node_modules\*') {
      return [PSCustomObject]@{ Owner = 'npm'; Path = $src }
    }
    $programFilesM31A = Join-Path $env:ProgramFiles 'M31A'
    if ($src.StartsWith($programFilesM31A, [System.StringComparison]::OrdinalIgnoreCase)) {
      return [PSCustomObject]@{ Owner = 'msi'; Path = $src }
    }
    if ((Test-Path -LiteralPath $receiptPath) -and $src.StartsWith($TargetDir, [System.StringComparison]::OrdinalIgnoreCase)) {
      return [PSCustomObject]@{ Owner = 'installer'; Path = $src }
    }
    return [PSCustomObject]@{ Owner = 'unknown'; Path = $src }
  }

  $msi = Get-MsiInstallInfo
  if ($msi) {
    return [PSCustomObject]@{ Owner = 'msi'; Path = (Join-Path $env:ProgramFiles 'M31A\m31a.exe') }
  }

  if (Test-Path -LiteralPath $receiptPath) {
    return [PSCustomObject]@{ Owner = 'installer'; Path = (Join-Path $TargetDir 'm31a.exe') }
  }

  return $null
}

function Add-UserPathEntry([string]$DirPath) {
  $normalized = $DirPath.TrimEnd('\')
  $userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
  if ($null -eq $userPath) { $userPath = '' }

  $segments = @($userPath -split ';' | Where-Object { $_ -and $_.Trim() -ne '' })
  $alreadyPresent = $false
  foreach ($seg in $segments) {
    if ($seg.Trim().TrimEnd('\').Equals($normalized, [System.StringComparison]::OrdinalIgnoreCase)) {
      $alreadyPresent = $true
      break
    }
  }

  if (-not $alreadyPresent) {
    $segments += $normalized
    $newUserPath = ($segments -join ';')
    [Environment]::SetEnvironmentVariable('Path', $newUserPath, 'User')
    Write-Ok "Added '$normalized' to your User PATH."
    Write-Info 'Restart your terminal to use `m31a` in new sessions.'
  }

  # Ensure current session can invoke m31a immediately for verification
  $sessionSegments = @($env:PATH -split ';' | Where-Object { $_ -and $_.Trim() -ne '' })
  $inSession = $false
  foreach ($seg in $sessionSegments) {
    if ($seg.Trim().TrimEnd('\').Equals($normalized, [System.StringComparison]::OrdinalIgnoreCase)) {
      $inSession = $true
      break
    }
  }
  if (-not $inSession) {
    $env:PATH = "$normalized;$env:PATH"
  }
}

function Install-M31A {
  if ($Help) {
    Show-Usage
    exit 0
  }

  if ($Method -notin @('auto', 'zip', 'exe', 'msi')) {
    throw "Invalid -Method '$Method'. Expected one of: auto, zip, exe, msi."
  }

  Enable-Tls12
  $target = Get-M31APlatform
  $selectedMethod = if ($Method -eq 'auto') { 'zip' } else { $Method }
  $defaultInstallDir = Join-Path $env:LOCALAPPDATA 'Programs\M31A'
  $targetDir = if ($InstallDir) { [System.IO.Path]::GetFullPath($InstallDir) } else { $defaultInstallDir }
  $hasCustomDir = [bool]$InstallDir

  # Resolve release metadata
  if ($Version) {
    if (-not (Test-ValidVersion $Version)) {
      throw "Invalid version '$Version'. Expected semantic version like '2.7.0' or 'v2.7.0'."
    }
    $cleanVer = Get-NormalizedVersion $Version
    $apiUrl = "$($script:ApiBase)/releases/tags/v$cleanVer"
    Write-Info "Resolving M31A release v$cleanVer..."
  } else {
    $apiUrl = "$($script:ApiBase)/releases/latest"
    Write-Info 'Resolving latest stable M31A release...'
  }

  $release = Invoke-ApiJson -Url $apiUrl
  $tagName = [string]$release.tag_name
  if (-not (Test-ValidVersion $tagName)) {
    throw "Release tag '$tagName' is not a valid semantic version."
  }
  $resolvedVer = Get-NormalizedVersion $tagName
  $isDraft = [bool]$release.draft
  $isPre = [bool]$release.prerelease

  if ($isDraft) {
    throw "Refusing to install draft release $tagName."
  }
  if ($isPre -and -not $AllowPrerelease) {
    throw "Release $tagName is a prerelease. Pass -AllowPrerelease to install it explicitly."
  }
  if ($isPre) {
    Write-Warn "Installing prerelease version $tagName."
  }
  if ($selectedMethod -eq 'msi' -and $isPre) {
    throw "Windows MSI packages are only published for stable releases. Use -Method zip or -Method exe for prereleases."
  }

  $assetName = "m31a-$tagName-$target.$selectedMethod"
  $asset = $release.assets | Where-Object { $_.name -eq $assetName } | Select-Object -First 1
  $sumsAsset = $release.assets | Where-Object { $_.name -eq 'SHA256SUMS.txt' } | Select-Object -First 1

  if (-not $asset -or -not $asset.browser_download_url) {
    throw "Release $tagName does not contain expected asset '$assetName'."
  }
  if (-not $sumsAsset -or -not $sumsAsset.browser_download_url) {
    throw "Release $tagName is missing SHA256SUMS.txt; refusing unverified installation."
  }

  $assetUrl = [string]$asset.browser_download_url
  $sumsUrl = [string]$sumsAsset.browser_download_url
  if (-not (Test-DownloadUrl $assetUrl) -or -not (Test-DownloadUrl $sumsUrl)) {
    throw 'Release asset URL failed origin validation.'
  }

  $existingInfo = Get-ExistingInstallOwner -TargetDir $targetDir
  Write-Info "Detected platform: $target (PowerShell $($PSVersionTable.PSVersion))"

  if ($DryRun) {
    Write-Host ''
    Write-Host 'Dry run plan (no changes will be made):' -ForegroundColor White
    Write-Host "  Release:       $tagName$(if ($isPre) { ' (prerelease)' } else { ' (stable)' })"
    Write-Host "  Platform:      $target"
    Write-Host "  PowerShell:    $($PSVersionTable.PSVersion)"
    Write-Host "  Method:        $selectedMethod"
    Write-Host "  Asset:         $assetName"
    Write-Host "  Asset URL:     $assetUrl"
    Write-Host "  Checksums URL: $sumsUrl"
    if ($selectedMethod -eq 'msi') {
      Write-Host "  Install scope: Per-machine (C:\Program Files\M31A via msiexec)"
    } else {
      Write-Host "  Install dir:   $targetDir"
      Write-Host "  Install scope: Per-user (User PATH)"
    }
    if ($existingInfo) {
      Write-Host "  Existing CLI:  $($existingInfo.Path) (owner=$($existingInfo.Owner))"
    } else {
      Write-Host '  Existing CLI:  none'
    }
    exit 0
  }

  # Protect externally managed installations unless user chose a separate -InstallDir
  if ($existingInfo -and -not $hasCustomDir -and $selectedMethod -ne 'msi') {
    if ($existingInfo.Owner -ne 'installer') {
      switch ($existingInfo.Owner) {
        'chocolatey' {
          throw "M31A is already managed by Chocolatey at $($existingInfo.Path).`nUpgrade via Chocolatey instead:`n  choco upgrade m31a`nOr install a separate copy using -InstallDir <path>."
        }
        'npm' {
          throw "M31A is already managed by npm at $($existingInfo.Path).`nUpgrade via npm instead:`n  npm install -g m31a@latest`nOr install a separate copy using -InstallDir <path>."
        }
        'msi' {
          throw "M31A is already installed via the Windows MSI installer at $($existingInfo.Path).`nUpgrade with the latest .msi (or pass -Method msi from an elevated terminal), or install a separate copy using -InstallDir <path>."
        }
        default {
          if (-not $Force) {
            throw "Found existing m31a at $($existingInfo.Path) not managed by this installer.`nUse -InstallDir <path> for an isolated copy, remove the existing install, or re-run with -Force."
          }
        }
      }
    }
  }

  # Idempotency check for installer-managed installations
  $receiptPath = Join-Path $targetDir $script:ReceiptName
  if ($selectedMethod -ne 'msi' -and (Test-Path -LiteralPath $receiptPath)) {
    try {
      $prevReceipt = Get-Content -LiteralPath $receiptPath -Raw | ConvertFrom-Json
      if ($prevReceipt.version -eq $resolvedVer -and (Test-Path -LiteralPath (Join-Path $targetDir 'm31a.exe'))) {
        if (-not $Force) {
          Write-Ok "M31A v$resolvedVer is already installed at $targetDir (up to date)."
          Write-Info 'Use -Force to reinstall.'
          exit 0
        }
        Write-Info "Reinstalling M31A v$resolvedVer (-Force)."
      } elseif ($prevReceipt.version) {
        Write-Info "Upgrading installer-managed M31A from v$($prevReceipt.version) to v$resolvedVer..."
      }
    } catch {
      # Malformed receipt; continue with fresh install
    }
  }

  if ($selectedMethod -eq 'msi' -and -not (Test-IsAdministrator)) {
    throw "Per-machine MSI installation (-Method msi) requires an Administrator terminal.`nThis installer never elevates privileges automatically.`nRun the default user-owned install (no admin required), or re-run -Method msi as Administrator."
  }

  $tempDir = Join-Path ([System.IO.Path]::GetTempPath()) ("m31a-install-" + [Guid]::NewGuid().ToString('N'))
  New-Item -ItemType Directory -Path $tempDir -Force | Out-Null

  try {
    $artifactPath = Join-Path $tempDir $assetName
    $sumsPath = Join-Path $tempDir 'SHA256SUMS.txt'

    Write-Info "Downloading $assetName..."
    Save-HttpsFile -Url $assetUrl -OutFile $artifactPath

    Write-Info 'Downloading SHA256SUMS.txt...'
    Save-HttpsFile -Url $sumsUrl -OutFile $sumsPath

    Confirm-Sha256 -FilePath $artifactPath -SumsPath $sumsPath -AssetName $assetName

    $verifyExe = ''
    if ($selectedMethod -eq 'msi') {
      Write-Info "Installing $assetName via msiexec..."
      $msiArgs = @('/i', "`"$artifactPath`"")
      if ($Yes) { $msiArgs += '/qn' } else { $msiArgs += '/qb' }
      $proc = Start-Process -FilePath 'msiexec.exe' -ArgumentList $msiArgs -Wait -PassThru
      if ($proc.ExitCode -ne 0 -and $proc.ExitCode -ne 3010) {
        throw "msiexec failed with exit code $($proc.ExitCode)."
      }
      if ($proc.ExitCode -eq 3010) {
        Write-Warn 'Windows Installer requested a reboot to complete the installation.'
      }
      $verifyExe = Join-Path $env:ProgramFiles 'M31A\m31a.exe'
    } else {
      $stageDir = Join-Path $tempDir 'stage'
      New-Item -ItemType Directory -Path $stageDir -Force | Out-Null

      if ($selectedMethod -eq 'zip') {
        Write-Info "Extracting $assetName..."
        Expand-ZipSafely -ZipPath $artifactPath -DestinationDir $stageDir
        foreach ($reqDir in @('builtin', 'bundled', 'docs', 'vendor', 'worker')) {
          if (-not (Test-Path -LiteralPath (Join-Path $stageDir $reqDir))) {
            throw "Archive is missing required runtime directory '$reqDir'."
          }
        }
      } else {
        Copy-Item -LiteralPath $artifactPath -Destination (Join-Path $stageDir 'm31a.exe') -Force
      }

      if (-not (Test-Path -LiteralPath (Join-Path $stageDir 'm31a.exe'))) {
        throw "Extracted payload is missing 'm31a.exe'."
      }

      # Ensure target directory exists and replace only installer-managed files
      New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
      $backupDir = Join-Path $tempDir 'backup'
      $hadExisting = $false
      $managedEntries = @('m31a.exe', 'builtin', 'bundled', 'docs', 'fonts', 'vendor', 'worker', $script:ReceiptName)

      New-Item -ItemType Directory -Path $backupDir -Force | Out-Null
      try {
        foreach ($entryName in $managedEntries) {
          $destItem = Join-Path $targetDir $entryName
          if (Test-Path -LiteralPath $destItem) {
            Move-Item -LiteralPath $destItem -Destination (Join-Path $backupDir $entryName) -Force
            $hadExisting = $true
          }
        }
        Get-ChildItem -LiteralPath $stageDir -Force | ForEach-Object {
          Copy-Item -LiteralPath $_.FullName -Destination (Join-Path $targetDir $_.Name) -Recurse -Force
        }
      } catch {
        # Roll back previous managed payload on failure
        if ($hadExisting) {
          Get-ChildItem -LiteralPath $backupDir -Force | ForEach-Object {
            $restoreDest = Join-Path $targetDir $_.Name
            if (Test-Path -LiteralPath $restoreDest) {
              Remove-Item -LiteralPath $restoreDest -Recurse -Force -ErrorAction SilentlyContinue
            }
            Move-Item -LiteralPath $_.FullName -Destination $restoreDest -Force -ErrorAction SilentlyContinue
          }
        }
        throw "Failed to install payload into '$targetDir': $($_.Exception.Message)"
      }

      $receipt = [ordered]@{
        installer         = 'm31a-official-install-ps1'
        installer_version = $script:InstallerVersion
        version           = $resolvedVer
        tag               = $tagName
        target            = $target
        asset             = $assetName
        install_dir       = $targetDir
        bin_path          = (Join-Path $targetDir 'm31a.exe')
      } | ConvertTo-Json
      Set-Content -LiteralPath $receiptPath -Value $receipt -Encoding UTF8

      if ($NoModifyPath) {
        Write-Warn "Skipped modifying User PATH (-NoModifyPath). Add '$targetDir' to PATH manually."
      } else {
        Add-UserPathEntry -DirPath $targetDir
      }

      $verifyExe = Join-Path $targetDir 'm31a.exe'
    }

    # Post-install verification
    Write-Info 'Verifying installation...'
    if (-not (Test-Path -LiteralPath $verifyExe)) {
      throw "Verification failed: expected executable not found at '$verifyExe'."
    }
    $verOutput = (& $verifyExe --version 2>&1 | Out-String).Trim()
    if ($LASTEXITCODE -ne 0) {
      throw "Post-install verification failed: '$verifyExe --version' exited with code $LASTEXITCODE. Output: $verOutput"
    }
    $baseVer = $resolvedVer.Split('-')[0]
    if (-not ($verOutput.Contains($resolvedVer) -or $verOutput.Contains($baseVer))) {
      throw "Installed version mismatch! Expected '$resolvedVer', reported '$verOutput'."
    }
    & $verifyExe --help *> $null
    if ($LASTEXITCODE -ne 0) {
      throw "Post-install verification failed: '$verifyExe --help' exited with code $LASTEXITCODE."
    }

    Write-Ok "Verified M31A $verOutput ($verifyExe)"
    Write-Host ''
    Write-Host "M31A $tagName installed successfully." -ForegroundColor Green
    Write-Host "  Next: run 'm31a' inside any repository, or see $($script:WebsiteInstallUrl)"
  } finally {
    if (Test-Path -LiteralPath $tempDir) {
      Remove-Item -LiteralPath $tempDir -Recurse -Force -ErrorAction SilentlyContinue
    }
  }
}

try {
  Install-M31A
} catch {
  Write-Err $_.Exception.Message
  exit 1
}
