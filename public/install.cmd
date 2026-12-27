@echo off
setlocal EnableExtensions DisableDelayedExpansion

rem M31A Official Windows CMD Bootstrapper
rem Downloads and executes https://m31a.tonmoyinfrastructure.org/install.ps1
rem using PowerShell (pwsh.exe preferred, falling back to powershell.exe).
rem Usage:
rem   curl -fsSL https://m31a.tonmoyinfrastructure.org/install.cmd -o install.cmd && install.cmd && del install.cmd

set "M31A_INSTALL_PS1_URL=https://m31a.tonmoyinfrastructure.org/install.ps1"
set "M31A_EXIT_CODE=0"
set "M31A_TMP_PS1="

rem Clear inherited bootstrap env vars unless explicitly set by CLI args below
set "M31A_HELP="
set "M31A_YES="
set "M31A_DRY_RUN="
set "M31A_FORCE="
set "M31A_NO_MODIFY_PATH="
set "M31A_ALLOW_PRERELEASE="

:parse_args
if "%~1"=="" goto :args_done
if /I "%~1"=="-h" (
  set "M31A_HELP=1"
  shift
  goto :parse_args
)
if /I "%~1"=="--help" (
  set "M31A_HELP=1"
  shift
  goto :parse_args
)
if /I "%~1"=="-v" (
  if "%~2"=="" (
    echo [error] Option %~1 requires a version argument. 1>&2
    exit /b 1
  )
  set "M31A_VERSION=%~2"
  shift
  shift
  goto :parse_args
)
if /I "%~1"=="--version" (
  if "%~2"=="" (
    echo [error] Option %~1 requires a version argument. 1>&2
    exit /b 1
  )
  set "M31A_VERSION=%~2"
  shift
  shift
  goto :parse_args
)
if /I "%~1"=="--install-dir" (
  if "%~2"=="" (
    echo [error] Option %~1 requires a directory argument. 1>&2
    exit /b 1
  )
  set "M31A_INSTALL_DIR=%~2"
  shift
  shift
  goto :parse_args
)
if /I "%~1"=="--method" (
  if "%~2"=="" (
    echo [error] Option %~1 requires a method argument ^(auto, zip, exe, msi^). 1>&2
    exit /b 1
  )
  set "M31A_INSTALL_METHOD=%~2"
  shift
  shift
  goto :parse_args
)
if /I "%~1"=="-y" (
  set "M31A_YES=1"
  shift
  goto :parse_args
)
if /I "%~1"=="--yes" (
  set "M31A_YES=1"
  shift
  goto :parse_args
)
if /I "%~1"=="--dry-run" (
  set "M31A_DRY_RUN=1"
  shift
  goto :parse_args
)
if /I "%~1"=="--force" (
  set "M31A_FORCE=1"
  shift
  goto :parse_args
)
if /I "%~1"=="--no-modify-path" (
  set "M31A_NO_MODIFY_PATH=1"
  shift
  goto :parse_args
)
if /I "%~1"=="--allow-prerelease" (
  set "M31A_ALLOW_PRERELEASE=1"
  shift
  goto :parse_args
)
echo [error] Unknown option: %~1. Run with --help for usage. 1>&2
exit /b 1

:args_done

if defined M31A_HELP (
  echo M31A Official Windows CMD Installer Bootstrapper
  echo.
  echo Usage:
  echo   install.cmd [options]
  echo.
  echo Options:
  echo   -h, --help              Show this help message and exit
  echo   -v, --version VERSION   Install a specific release ^(e.g. 2.7.0 or v2.7.0^)
  echo       --install-dir DIR   Custom user-owned installation directory
  echo       --method METHOD     Artifact selection: auto, zip, exe, msi
  echo   -y, --yes               Run non-interactively
  echo       --dry-run           Detect platform and display planned operations
  echo       --force             Reinstall an existing installer-managed version
  echo       --no-modify-path    Do not append the install directory to User PATH
  echo       --allow-prerelease  Allow installing an explicit prerelease version
  echo.
  echo More information: https://m31a.tonmoyinfrastructure.org/install
  exit /b 0
)

rem Locate PowerShell (prefer PowerShell 7+ pwsh.exe, fall back to Windows PowerShell 5.1)
set "M31A_PS="
where pwsh.exe >nul 2>&1
if not errorlevel 1 (
  set "M31A_PS=pwsh.exe"
) else (
  where powershell.exe >nul 2>&1
  if not errorlevel 1 (
    set "M31A_PS=powershell.exe"
  )
)

if not defined M31A_PS (
  echo [error] PowerShell ^(pwsh.exe or powershell.exe^) was not found on PATH. 1>&2
  echo [error] Install PowerShell or download a release directly from https://github.com/eshanized/M31A/releases 1>&2
  exit /b 1
)

rem Prepare unique temporary script path (handles spaces in %TEMP%)
set "M31A_TMP_PS1=%TEMP%\m31a-install-%RANDOM%-%RANDOM%.ps1"

rem Prefer curl.exe for HTTPS download with TLS 1.2+, fall back to PowerShell Invoke-WebRequest
where curl.exe >nul 2>&1
if not errorlevel 1 (
  curl.exe --proto =https --tlsv1.2 -fsSL --retry 3 --retry-delay 2 --connect-timeout 15 --max-time 60 -o "%M31A_TMP_PS1%" "%M31A_INSTALL_PS1_URL%"
  if errorlevel 1 (
    echo [error] Failed to download installer script from %M31A_INSTALL_PS1_URL%. 1>&2
    set "M31A_EXIT_CODE=1"
    goto :cleanup
  )
) else (
  "%M31A_PS%" -NoProfile -NonInteractive -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri $env:M31A_INSTALL_PS1_URL -OutFile $env:M31A_TMP_PS1 -UseBasicParsing -TimeoutSec 60"
  if errorlevel 1 (
    echo [error] Failed to download installer script from %M31A_INSTALL_PS1_URL%. 1>&2
    set "M31A_EXIT_CODE=1"
    goto :cleanup
  )
)

if not exist "%M31A_TMP_PS1%" (
  echo [error] Downloaded installer script is missing at "%M31A_TMP_PS1%". 1>&2
  set "M31A_EXIT_CODE=1"
  goto :cleanup
)

"%M31A_PS%" -NoProfile -ExecutionPolicy Bypass -File "%M31A_TMP_PS1%"
set "M31A_EXIT_CODE=%ERRORLEVEL%"

:cleanup
if defined M31A_TMP_PS1 (
  if exist "%M31A_TMP_PS1%" del /f /q "%M31A_TMP_PS1%" >nul 2>&1
)

exit /b %M31A_EXIT_CODE%
