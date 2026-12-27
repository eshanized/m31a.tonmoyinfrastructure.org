/**
 * Single source of truth for M31A's official cross-platform installation
 * commands, hosted script endpoints, platform support matrix, and requirements.
 */

export const SITE_ORIGIN = 'https://m31a.tonmoyinfrastructure.org';
export const GITHUB_REPO_SLUG = 'eshanized/M31A';
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO_SLUG}`;
export const GITHUB_RELEASES_URL = `${GITHUB_REPO_URL}/releases`;
export const GITHUB_LATEST_RELEASE_URL = `${GITHUB_RELEASES_URL}/latest`;

export const MIN_NODE_VERSION = '22.0.0';
export const MIN_NODE_MAJOR = 22;
export const MIN_GLIBC_VERSION = '2.28';

export const INSTALL_ENDPOINTS = {
  sh: `${SITE_ORIGIN}/install.sh`,
  ps1: `${SITE_ORIGIN}/install.ps1`,
  cmd: `${SITE_ORIGIN}/install.cmd`,
  page: `${SITE_ORIGIN}/install`,
};

export const INSTALL_COMMANDS = {
  unix: `curl -fsSL ${INSTALL_ENDPOINTS.sh} | bash`,
  powershell: `irm ${INSTALL_ENDPOINTS.ps1} | iex`,
  cmd: `curl -fsSL ${INSTALL_ENDPOINTS.cmd} -o install.cmd && install.cmd && del install.cmd`,
  inspectUnix: `curl -fsSL ${INSTALL_ENDPOINTS.sh} -o install.sh\nless install.sh\nbash install.sh`,
  inspectPowerShell: `Invoke-WebRequest -Uri ${INSTALL_ENDPOINTS.ps1} -OutFile install.ps1\nGet-Content .\\install.ps1\n.\\install.ps1`,
  inspectCmd: `curl.exe -fsSL ${INSTALL_ENDPOINTS.cmd} -o install.cmd\ntype install.cmd\ninstall.cmd\ndel install.cmd`,
  npx: 'npx m31a',
  npmGlobal: 'npm install --global m31a',
  choco: 'choco install m31a',
};

export const INSTALL_PLATFORMS = [
  {
    id: 'linux',
    label: 'Linux',
    shortLabel: 'Linux',
    command: INSTALL_COMMANDS.unix,
    commandLabel: 'bash',
    inspectCommand: INSTALL_COMMANDS.inspectUnix,
    inspectFilename: 'inspect-install-linux.sh',
    runtime: `GNU glibc >= ${MIN_GLIBC_VERSION} · No Node.js required`,
    summary:
      'Installs the SHA-256-verified standalone archive into ~/.local/share/m31a with a symlink at ~/.local/bin/m31a (no sudo required). Detects Debian/Ubuntu (.deb), Fedora/RHEL/Rocky (.rpm), and Arch (.pkg.tar.zst).',
    architectures: 'x86_64 (x64), ARM64 (aarch64)',
    defaultLocation: '~/.local/share/m31a (bin: ~/.local/bin/m31a)',
    nativeAlternatives: [
      'Debian / Ubuntu: .deb (x86_64, ARM64)',
      'Fedora / RHEL / Rocky: .rpm (x86_64, ARM64)',
      'Arch Linux: .pkg.tar.zst (x86_64 only)',
      'Generic GNU/Linux: standalone .tar.gz',
    ],
    versionPinnedCommand: (ver) =>
      `curl -fsSL ${INSTALL_ENDPOINTS.sh} | bash -s -- --version ${ver}`,
    customDirCommand: `curl -fsSL ${INSTALL_ENDPOINTS.sh} | bash -s -- --install-dir "$HOME/opt/m31a"`,
    nonInteractiveCommand: `curl -fsSL ${INSTALL_ENDPOINTS.sh} | bash -s -- --yes`,
    dryRunCommand: `curl -fsSL ${INSTALL_ENDPOINTS.sh} | bash -s -- --dry-run`,
    checksumCommand: 'sha256sum -c SHA256SUMS.txt --ignore-missing',
  },
  {
    id: 'macos',
    label: 'macOS',
    shortLabel: 'macOS',
    command: INSTALL_COMMANDS.unix,
    commandLabel: 'bash / zsh',
    inspectCommand: INSTALL_COMMANDS.inspectUnix,
    inspectFilename: 'inspect-install-macos.sh',
    runtime: 'Apple Silicon & Intel · No Node.js required',
    summary:
      'Detects Apple Silicon (arm64, including under Rosetta 2) or Intel (x86_64), verifies SHA-256 checksums, and installs into ~/.local/share/m31a without sudo. Official .pkg and .dmg installers remain available on GitHub Releases.',
    architectures: 'Apple Silicon (arm64), Intel (x86_64)',
    defaultLocation: '~/.local/share/m31a (bin: ~/.local/bin/m31a)',
    nativeAlternatives: [
      'Apple Silicon: .pkg, .dmg, .tar.gz',
      'Intel x64: .pkg, .dmg, .tar.gz',
    ],
    versionPinnedCommand: (ver) =>
      `curl -fsSL ${INSTALL_ENDPOINTS.sh} | bash -s -- --version ${ver}`,
    customDirCommand: `curl -fsSL ${INSTALL_ENDPOINTS.sh} | bash -s -- --install-dir "$HOME/opt/m31a"`,
    nonInteractiveCommand: `curl -fsSL ${INSTALL_ENDPOINTS.sh} | bash -s -- --yes`,
    dryRunCommand: `curl -fsSL ${INSTALL_ENDPOINTS.sh} | bash -s -- --dry-run`,
    checksumCommand: 'shasum -a 256 -c SHA256SUMS.txt --ignore-missing',
  },
  {
    id: 'windows',
    label: 'Windows',
    shortLabel: 'Windows',
    command: INSTALL_COMMANDS.powershell,
    commandLabel: 'PowerShell',
    secondaryCommand: INSTALL_COMMANDS.cmd,
    secondaryCommandLabel: 'Command Prompt (CMD)',
    inspectCommand: INSTALL_COMMANDS.inspectPowerShell,
    inspectFilename: 'inspect-install-windows.ps1',
    runtime: 'Windows x64 · PowerShell 5.1+ / 7+ · No Node.js required',
    summary:
      'Downloads the verified win32-x64 .zip payload into %LOCALAPPDATA%\\Programs\\M31A and updates only your User PATH (no Administrator rights required). Windows CMD bootstraps the same PowerShell installer.',
    architectures: 'Windows x64 (win32-x64 only; ARM64 not published)',
    defaultLocation: '%LOCALAPPDATA%\\Programs\\M31A',
    nativeAlternatives: [
      'Per-machine installer: .msi (stable releases, requires Admin)',
      'Standalone executable: .exe (portable SEA binary)',
      'Chocolatey: choco install m31a',
      'Windows ARM64: use WSL2 or npm (Node.js >= 22)',
    ],
    versionPinnedCommand: (ver) =>
      `$env:M31A_VERSION="${ver}"; irm ${INSTALL_ENDPOINTS.ps1} | iex`,
    customDirCommand: `$env:M31A_INSTALL_DIR="$env:USERPROFILE\\tools\\m31a"; irm ${INSTALL_ENDPOINTS.ps1} | iex`,
    nonInteractiveCommand: `$env:M31A_YES="1"; irm ${INSTALL_ENDPOINTS.ps1} | iex`,
    dryRunCommand: `$env:M31A_DRY_RUN="1"; irm ${INSTALL_ENDPOINTS.ps1} | iex`,
    checksumCommand: 'Get-FileHash .\\m31a-vX.Y.Z-win32-x64.zip -Algorithm SHA256',
  },
  {
    id: 'wsl',
    label: 'WSL',
    shortLabel: 'WSL',
    command: INSTALL_COMMANDS.unix,
    commandLabel: 'bash (WSL)',
    inspectCommand: INSTALL_COMMANDS.inspectUnix,
    inspectFilename: 'inspect-install-wsl.sh',
    runtime: `WSL2 Linux (glibc >= ${MIN_GLIBC_VERSION}) · No Node.js required`,
    summary:
      'Automatically recognizes WSL environments, selects the matching Linux glibc artifact (x86_64 or ARM64), and installs into ~/.local/share/m31a. Bundled Lightpanda web rendering works natively inside WSL2.',
    architectures: 'x86_64 (x64), ARM64 (aarch64)',
    defaultLocation: '~/.local/share/m31a (bin: ~/.local/bin/m31a)',
    nativeAlternatives: [
      'Debian / Ubuntu WSL distros: .deb',
      'Fedora / openSUSE WSL distros: .rpm',
      'Arch WSL: .pkg.tar.zst (x86_64)',
      'Portable inside WSL: standalone .tar.gz',
    ],
    versionPinnedCommand: (ver) =>
      `curl -fsSL ${INSTALL_ENDPOINTS.sh} | bash -s -- --version ${ver}`,
    customDirCommand: `curl -fsSL ${INSTALL_ENDPOINTS.sh} | bash -s -- --install-dir "$HOME/opt/m31a"`,
    nonInteractiveCommand: `curl -fsSL ${INSTALL_ENDPOINTS.sh} | bash -s -- --yes`,
    dryRunCommand: `curl -fsSL ${INSTALL_ENDPOINTS.sh} | bash -s -- --dry-run`,
    checksumCommand: 'sha256sum -c SHA256SUMS.txt --ignore-missing',
  },
];

export const PLATFORM_SUPPORT_MATRIX = [
  {
    platform: 'Linux x86_64',
    target: 'linux-x64',
    artifacts: '.tar.gz (default), .deb, .rpm, .pkg.tar.zst',
    requirement: `GNU glibc >= ${MIN_GLIBC_VERSION}`,
    status: 'Supported',
  },
  {
    platform: 'Linux ARM64',
    target: 'linux-arm64',
    artifacts: '.tar.gz (default), .deb, .rpm (no Arch ARM64)',
    requirement: `GNU glibc >= ${MIN_GLIBC_VERSION}`,
    status: 'Supported',
  },
  {
    platform: 'WSL / WSL2',
    target: 'linux-x64 / linux-arm64',
    artifacts: 'Linux glibc artifacts (Lightpanda supported)',
    requirement: `GNU glibc >= ${MIN_GLIBC_VERSION}`,
    status: 'Supported',
  },
  {
    platform: 'macOS Apple Silicon',
    target: 'darwin-arm64',
    artifacts: '.tar.gz (default), .pkg, .dmg',
    requirement: 'ARM64 (auto-selected under Rosetta 2)',
    status: 'Supported',
  },
  {
    platform: 'macOS Intel',
    target: 'darwin-x64',
    artifacts: '.tar.gz (default), .pkg, .dmg',
    requirement: 'x86_64',
    status: 'Supported',
  },
  {
    platform: 'Windows x64',
    target: 'win32-x64',
    artifacts: '.zip (default), .exe, .msi (stable), Chocolatey',
    requirement: 'PowerShell 5.1+ or 7+ (no Lightpanda native binary)',
    status: 'Supported',
  },
  {
    platform: 'Alpine / musl Linux',
    target: 'musl',
    artifacts: 'Use npm install -g m31a instead',
    requirement: `Requires Node.js >= ${MIN_NODE_VERSION}`,
    status: 'npm only',
  },
  {
    platform: 'Windows ARM64',
    target: 'win32-arm64',
    artifacts: 'Use WSL2 or npm install -g m31a',
    requirement: `Requires Node.js >= ${MIN_NODE_VERSION}`,
    status: 'npm / WSL2',
  },
];

export const INSTALL_TROUBLESHOOTING = [
  {
    title: 'Unsupported Linux distribution (Alpine / musl)',
    detail:
      `Published native SEA and Lightpanda binaries require GNU glibc >= ${MIN_GLIBC_VERSION}. On Alpine or musl systems, install with npm on Node.js >= ${MIN_NODE_VERSION}: \`npm install --global m31a\`.`,
  },
  {
    title: 'Unsupported CPU architecture (e.g. Windows ARM64)',
    detail:
      `Native release binaries are built for Linux x64/ARM64, macOS ARM64/x64, and Windows x64. On Windows ARM64, run the Linux installer inside WSL2 or install via npm with Node.js >= ${MIN_NODE_VERSION}.`,
  },
  {
    title: 'SHA-256 checksum mismatch',
    detail:
      'The installer aborts immediately before extracting or running the file. Re-run the installer to retry the download. If mismatches persist, verify the asset directly against GitHub Releases and report the issue.',
  },
  {
    title: 'Existing installation conflict (npm, dpkg, rpm, pacman, Chocolatey, MSI)',
    detail:
      'By design, the installer never overwrites externally managed packages. Upgrade through the original manager (e.g. `npm install -g m31a@latest`, `choco upgrade m31a`, `sudo apt install ./m31a_<ver>_<arch>.deb`), or pass `--install-dir` / `-InstallDir` to install an isolated copy.',
  },
  {
    title: 'm31a: command not found after installation',
    detail:
      'Open a new terminal window so updated shell profile / User PATH entries load. On Linux/macOS/WSL, ensure `~/.local/bin` is on PATH; on Windows, check `%LOCALAPPDATA%\\Programs\\M31A` in User environment variables.',
  },
  {
    title: 'Permission errors or corporate proxy / TLS failures',
    detail:
      'Default installs write only to user-owned directories and need no admin rights. If using `--method deb|rpm|arch` or `-Method msi`, run with explicit privileges. All downloads require HTTPS (TLS 1.2+) with no insecure fallback.',
  },
  {
    title: 'GitHub API rate limit (HTTP 403 / 429) or network errors',
    detail:
      'Unauthenticated GitHub API requests are rate-limited per IP. Wait a few minutes, set `GITHUB_TOKEN` in your shell environment, or download verified artifacts directly from GitHub Releases.',
  },
  {
    title: 'Interrupted or failed upgrade',
    detail:
      'Downloads are staged in temporary directories and swapped only after verification. Your `~/.m31a` configuration, credentials, sessions, and checkpoints are never deleted during install or upgrade.',
  },
];
