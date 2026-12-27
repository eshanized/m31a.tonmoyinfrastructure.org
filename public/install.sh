#!/usr/bin/env bash
# M31A Official Installer for Linux, macOS, and WSL
# Usage:
#   curl -fsSL https://m31a.tonmoyinfrastructure.org/install.sh | bash
#   curl -fsSL https://m31a.tonmoyinfrastructure.org/install.sh | bash -s -- --help
#
# Official repository: https://github.com/eshanized/M31A
# Official website:    https://m31a.tonmoyinfrastructure.org/install
#
# Security notes:
#   - HTTPS (TLS 1.2+) only; insecure fallbacks are never used.
#   - Mandatory SHA-256 verification against the release SHA256SUMS.txt before
#     extracting or installing any artifact.
#   - Note: SHA256SUMS.txt is fetched from the same GitHub Release endpoint.
#     It protects against corrupted or truncated downloads, not compromised
#     release infrastructure (GPG/Sigstore attestations are not yet published).
#   - Never uses eval on release metadata and protects against tar path traversal.
#   - Installs to a user-owned directory by default (no sudo required).
#   - Never overwrites npm-, dpkg-, rpm-, pacman-, Homebrew-, or pkg-managed installs.

set -euo pipefail

M31A_INSTALLER_VERSION="1.0.0"
M31A_REPO="eshanized/M31A"
M31A_API_BASE="https://api.github.com/repos/${M31A_REPO}"
M31A_DOWNLOAD_PREFIX="https://github.com/${M31A_REPO}/releases/download/"
M31A_WEBSITE_INSTALL_URL="https://m31a.tonmoyinfrastructure.org/install"
M31A_MIN_GLIBC_MAJOR=2
M31A_MIN_GLIBC_MINOR=28
M31A_RECEIPT_NAME=".m31a-installer-receipt"

# Globals populated during execution
OPT_VERSION="${M31A_VERSION:-}"
OPT_INSTALL_DIR="${M31A_INSTALL_DIR:-}"
OPT_BIN_DIR="${M31A_BIN_DIR:-}"
OPT_METHOD="${M31A_INSTALL_METHOD:-auto}"
OPT_YES=0
OPT_DRY_RUN=0
OPT_FORCE=0
OPT_NO_MODIFY_PATH=0
OPT_ALLOW_PRERELEASE=0

DETECTED_OS=""
DETECTED_ARCH=""
DETECTED_TARGET=""
DETECTED_IS_WSL=0
DETECTED_LIBC=""
DETECTED_GLIBC_VERSION=""
DETECTED_DISTRO_ID=""
DETECTED_DISTRO_LIKE=""
DETECTED_DISTRO_FAMILY="generic"
DETECTED_PKG_MGR=""
RESOLVED_TAG=""
RESOLVED_VERSION=""
RESOLVED_PRERELEASE="false"
SELECTED_METHOD=""
SELECTED_ASSET=""
SELECTED_ASSET_URL=""
CHECKSUMS_URL=""
TMP_DIR=""
INSTALL_BASE=""
BIN_DIR=""

# --- Output helpers ---

is_tty() {
  [[ -t 1 ]]
}

if is_tty && [[ -z "${NO_COLOR:-}" ]]; then
  C_RESET=$'\033[0m'
  C_RED=$'\033[31m'
  C_GREEN=$'\033[32m'
  C_YELLOW=$'\033[33m'
  C_BLUE=$'\033[36m'
  C_BOLD=$'\033[1m'
else
  C_RESET=""
  C_RED=""
  C_GREEN=""
  C_YELLOW=""
  C_BLUE=""
  C_BOLD=""
fi

info()  { printf '%s[info]%s %s\n' "$C_BLUE" "$C_RESET" "$*"; }
ok()    { printf '%s[ok]%s %s\n' "$C_GREEN" "$C_RESET" "$*"; }
warn()  { printf '%s[warn]%s %s\n' "$C_YELLOW" "$C_RESET" "$*" >&2; }
error() { printf '%s[error]%s %s\n' "$C_RED" "$C_RESET" "$*" >&2; }
die()   { error "$*"; exit 1; }

cleanup() {
  if [[ -n "${TMP_DIR:-}" && -d "${TMP_DIR}" ]]; then
    rm -rf -- "${TMP_DIR}"
  fi
}

usage() {
  cat <<EOF
M31A Official Installer v${M31A_INSTALLER_VERSION}

Usage:
  install.sh [options]
  curl -fsSL https://m31a.tonmoyinfrastructure.org/install.sh | bash -s -- [options]

Options:
  -h, --help              Show this help message and exit
  -v, --version VERSION   Install a specific release (e.g. 2.7.0 or v2.7.0)
      --install-dir DIR   Custom base installation directory
                          (default: \${XDG_DATA_HOME:-\$HOME/.local/share}/m31a)
      --bin-dir DIR       Directory for the 'm31a' command symlink
                          (default: \$HOME/.local/bin, or <install-dir>/bin when
                          --install-dir is set without --bin-dir)
      --method METHOD     Artifact selection: auto, archive, deb, rpm, arch
                          (default: auto -> user-owned standalone archive)
  -y, --yes               Run non-interactively
      --dry-run           Detect platform, resolve release metadata, and print
                          planned operations without downloading or modifying files
      --force             Reinstall even if the same installer-managed version is
                          already installed
      --no-modify-path    Do not append the bin directory to shell profiles
      --allow-prerelease  Allow installing an explicit prerelease version tag

Environment variables:
  M31A_VERSION            Same as --version
  M31A_INSTALL_DIR        Same as --install-dir
  M31A_BIN_DIR            Same as --bin-dir
  M31A_INSTALL_METHOD     Same as --method
  GITHUB_TOKEN / GH_TOKEN Optional token for GitHub API rate-limit relief
  NO_COLOR                Disable colored output

Supported platforms:
  - Linux x86_64 (glibc >= 2.28): standalone .tar.gz (default), .deb, .rpm, .pkg.tar.zst
  - Linux ARM64  (glibc >= 2.28): standalone .tar.gz (default), .deb, .rpm
  - macOS Apple Silicon (arm64):  standalone .tar.gz (default); .pkg/.dmg on GitHub Releases
  - macOS Intel (x86_64):         standalone .tar.gz (default); .pkg/.dmg on GitHub Releases
  - WSL (x86_64 / ARM64):         uses Linux glibc artifacts

Unsupported platforms:
  - Alpine / musl Linux (native SEA and Lightpanda binaries require glibc >= 2.28)
  - On Alpine or other platforms, install via npm with Node.js >= 22:
      npm install -g m31a

More information: ${M31A_WEBSITE_INSTALL_URL}
EOF
}

# --- Argument parsing ---

parse_args() {
  while [[ $# -gt 0 ]]; do
    case "$1" in
      -h|--help)
        usage
        exit 0
        ;;
      -v|--version)
        [[ $# -ge 2 ]] || die "Option $1 requires a version argument."
        OPT_VERSION="$2"
        shift 2
        ;;
      --version=*)
        OPT_VERSION="${1#*=}"
        shift
        ;;
      --install-dir)
        [[ $# -ge 2 ]] || die "Option $1 requires a directory argument."
        OPT_INSTALL_DIR="$2"
        shift 2
        ;;
      --install-dir=*)
        OPT_INSTALL_DIR="${1#*=}"
        shift
        ;;
      --bin-dir)
        [[ $# -ge 2 ]] || die "Option $1 requires a directory argument."
        OPT_BIN_DIR="$2"
        shift 2
        ;;
      --bin-dir=*)
        OPT_BIN_DIR="${1#*=}"
        shift
        ;;
      --method)
        [[ $# -ge 2 ]] || die "Option $1 requires a method argument (auto, archive, deb, rpm, arch)."
        OPT_METHOD="$2"
        shift 2
        ;;
      --method=*)
        OPT_METHOD="${1#*=}"
        shift
        ;;
      -y|--yes)
        OPT_YES=1
        shift
        ;;
      --dry-run)
        OPT_DRY_RUN=1
        shift
        ;;
      --force)
        OPT_FORCE=1
        shift
        ;;
      --no-modify-path)
        OPT_NO_MODIFY_PATH=1
        shift
        ;;
      --allow-prerelease)
        OPT_ALLOW_PRERELEASE=1
        shift
        ;;
      --)
        shift
        if [[ $# -gt 0 ]]; then
          die "Unexpected positional arguments: $*"
        fi
        ;;
      *)
        die "Unknown option: $1. Run with --help for usage."
        ;;
    esac
  done

  case "$OPT_METHOD" in
    auto|archive|deb|rpm|arch) ;;
    *) die "Invalid --method '${OPT_METHOD}'. Expected one of: auto, archive, deb, rpm, arch." ;;
  esac
}

# --- Validation helpers ---

validate_version() {
  local raw="${1:-}"
  raw="${raw#v}"
  if [[ -z "$raw" ]]; then
    return 1
  fi
  if [[ ! "$raw" =~ ^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)(-[0-9A-Za-z.-]+)?$ ]]; then
    return 1
  fi
  return 0
}

normalize_version() {
  local raw="${1:-}"
  printf '%s' "${raw#v}"
}

version_ge() {
  local a_maj a_min b_maj b_min
  a_maj="${1%%.*}"
  a_min="${1#*.}"; a_min="${a_min%%.*}"
  b_maj="${2%%.*}"
  b_min="${2#*.}"; b_min="${b_min%%.*}"
  if (( a_maj > b_maj )); then
    return 0
  elif (( a_maj == b_maj && a_min >= b_min )); then
    return 0
  fi
  return 1
}

validate_download_url() {
  local url="$1"
  [[ "$url" == "${M31A_DOWNLOAD_PREFIX}"* ]] || return 1
  [[ "$url" != *$'\n'* && "$url" != *$'\r'* && "$url" != *" "* ]] || return 1
  return 0
}

validate_abs_or_safe_dir() {
  local dir="$1"
  [[ -n "$dir" ]] || return 1
  [[ "$dir" != *$'\n'* && "$dir" != *$'\r'* ]] || return 1
  return 0
}

# --- HTTP helpers (HTTPS-only, bounded retries & timeouts) ---

have_cmd() {
  command -v "$1" >/dev/null 2>&1
}

http_get_text() {
  local url="$1"
  local use_auth="${2:-0}"
  local out_file="$3"
  local status_file="$4"
  local http_code=""

  if [[ "$url" != https://* ]]; then
    die "Refusing non-HTTPS URL: ${url}"
  fi

  if have_cmd curl; then
    local -a curl_args=(
      --proto '=https'
      --tlsv1.2
      -sS
      --retry 3
      --retry-delay 2
      --connect-timeout 15
      --max-time 60
      -A "m31a-installer/${M31A_INSTALLER_VERSION}"
      -H "Accept: application/vnd.github+json"
      -o "$out_file"
      -w '%{http_code}'
    )
    if [[ "$use_auth" == "1" ]]; then
      local token="${GITHUB_TOKEN:-${GH_TOKEN:-}}"
      if [[ -n "$token" ]]; then
        curl_args+=(-H "Authorization: Bearer ${token}")
      fi
    fi
    if ! http_code="$(curl "${curl_args[@]}" "$url")"; then
      printf '000' > "$status_file"
      return 1
    fi
    printf '%s' "$http_code" > "$status_file"
    return 0
  elif have_cmd wget; then
    local -a wget_args=(
      --https-only
      --secure-protocol=TLSv1_2
      --tries=3
      --timeout=30
      -q
      --header="User-Agent: m31a-installer/${M31A_INSTALLER_VERSION}"
      --header="Accept: application/vnd.github+json"
      -O "$out_file"
      --server-response
    )
    if [[ "$use_auth" == "1" ]]; then
      local token="${GITHUB_TOKEN:-${GH_TOKEN:-}}"
      if [[ -n "$token" ]]; then
        wget_args+=(--header="Authorization: Bearer ${token}")
      fi
    fi
    local stderr_tmp="${status_file}.stderr"
    if wget "${wget_args[@]}" "$url" 2>"$stderr_tmp"; then
      http_code="$(awk '/^  HTTP\//{code=$2} END{print code}' "$stderr_tmp")"
      printf '%s' "${http_code:-200}" > "$status_file"
      rm -f -- "$stderr_tmp"
      return 0
    else
      http_code="$(awk '/^  HTTP\//{code=$2} END{print code}' "$stderr_tmp")"
      printf '%s' "${http_code:-000}" > "$status_file"
      rm -f -- "$stderr_tmp"
      return 1
    fi
  else
    die "Neither curl nor wget is installed. Please install curl and try again."
  fi
}

http_download_file() {
  local url="$1"
  local dest="$2"

  validate_download_url "$url" || die "Refusing unexpected download URL: ${url}"

  if have_cmd curl; then
    curl --proto '=https' --tlsv1.2 -fSL \
      --retry 3 --retry-delay 2 --connect-timeout 15 --max-time 600 \
      -A "m31a-installer/${M31A_INSTALLER_VERSION}" \
      -o "$dest" "$url"
  elif have_cmd wget; then
    wget --https-only --secure-protocol=TLSv1_2 \
      --tries=3 --timeout=60 -q --show-progress \
      --header="User-Agent: m31a-installer/${M31A_INSTALLER_VERSION}" \
      -O "$dest" "$url"
  else
    die "Neither curl nor wget is installed. Please install curl and try again."
  fi
}

# --- Platform detection ---

detect_platform() {
  local raw_os raw_arch
  raw_os="$(uname -s 2>/dev/null || printf 'unknown')"
  raw_arch="$(uname -m 2>/dev/null || printf 'unknown')"

  case "$raw_os" in
    Linux)
      DETECTED_OS="linux"
      ;;
    Darwin)
      DETECTED_OS="darwin"
      ;;
    MINGW*|MSYS*|CYGWIN*)
      die "Detected Windows shell (${raw_os}). Use the official Windows installers instead:
  PowerShell: irm https://m31a.tonmoyinfrastructure.org/install.ps1 | iex
  CMD:        curl -fsSL https://m31a.tonmoyinfrastructure.org/install.cmd -o install.cmd && install.cmd && del install.cmd"
      ;;
    *)
      die "Unsupported operating system: ${raw_os}. Supported: Linux (glibc >= 2.28), macOS, WSL."
      ;;
  esac

  case "$raw_arch" in
    x86_64|amd64)
      DETECTED_ARCH="x64"
      ;;
    aarch64|arm64)
      DETECTED_ARCH="arm64"
      ;;
    *)
      die "Unsupported CPU architecture: ${raw_arch}. Supported architectures on ${DETECTED_OS}: x86_64 (x64), arm64 (aarch64)."
      ;;
  esac

  # Prefer native Apple Silicon binary when running inside Rosetta 2
  if [[ "$DETECTED_OS" == "darwin" && "$DETECTED_ARCH" == "x64" ]]; then
    if have_cmd sysctl && [[ "$(sysctl -n sysctl.proc_translated 2>/dev/null || echo 0)" == "1" ]]; then
      info "Detected Rosetta 2 on Apple Silicon; selecting native darwin-arm64 artifact."
      DETECTED_ARCH="arm64"
    fi
  fi

  DETECTED_TARGET="${DETECTED_OS}-${DETECTED_ARCH}"

  if [[ "$DETECTED_OS" == "linux" ]]; then
    detect_wsl
    detect_linux_distro
    detect_linux_libc
    detect_linux_pkg_mgr
  fi
}

detect_wsl() {
  if [[ -n "${WSL_DISTRO_NAME:-}" ]] || [[ -r /proc/version && "$(tr '[:upper:]' '[:lower:]' < /proc/version)" == *microsoft* ]]; then
    DETECTED_IS_WSL=1
  else
    DETECTED_IS_WSL=0
  fi
}

detect_linux_distro() {
  DETECTED_DISTRO_ID="unknown"
  DETECTED_DISTRO_LIKE=""
  DETECTED_DISTRO_FAMILY="generic"

  if [[ -r /etc/os-release ]]; then
    # Parse safely without sourcing untrusted shell code
    local line key val
    while IFS= read -r line || [[ -n "$line" ]]; do
      [[ "$line" == *=* ]] || continue
      key="${line%%=*}"
      val="${line#*=}"
      val="${val#\"}"; val="${val%\"}"
      val="${val#\'}"; val="${val%\'}"
      case "$key" in
        ID) DETECTED_DISTRO_ID="$(printf '%s' "$val" | tr '[:upper:]' '[:lower:]')" ;;
        ID_LIKE) DETECTED_DISTRO_LIKE="$(printf '%s' "$val" | tr '[:upper:]' '[:lower:]')" ;;
      esac
    done < /etc/os-release
  fi

  local combined=" ${DETECTED_DISTRO_ID} ${DETECTED_DISTRO_LIKE} "
  case "$combined" in
    *" alpine "*)
      DETECTED_DISTRO_FAMILY="alpine"
      ;;
    *" debian "*|*" ubuntu "*|*" linuxmint "*|*" pop "*|*" kali "*|*" raspbian "*)
      DETECTED_DISTRO_FAMILY="debian"
      ;;
    *" arch "*|*" manjaro "*|*" endeavouros "*|*" cachyos "*|*" garuda "*)
      DETECTED_DISTRO_FAMILY="arch"
      ;;
    *" fedora "*|*" rhel "*|*" rocky "*|*" almalinux "*|*" centos "*|*" opensuse "*|*" suse "*|*" amzn "*)
      DETECTED_DISTRO_FAMILY="rpm"
      ;;
    *)
      DETECTED_DISTRO_FAMILY="generic"
      ;;
  esac
}

detect_linux_libc() {
  DETECTED_LIBC="unknown"
  DETECTED_GLIBC_VERSION=""

  if [[ "$DETECTED_DISTRO_FAMILY" == "alpine" ]]; then
    DETECTED_LIBC="musl"
  fi

  if have_cmd ldd; then
    local ldd_out
    ldd_out="$(ldd --version 2>&1 || true)"
    if [[ "$ldd_out" == *musl* ]]; then
      DETECTED_LIBC="musl"
    elif [[ "$ldd_out" == *"GNU libc"* || "$ldd_out" == *"GLIBC"* || "$ldd_out" == *"glibc"* ]]; then
      DETECTED_LIBC="glibc"
      DETECTED_GLIBC_VERSION="$(printf '%s\n' "$ldd_out" | head -n 1 | grep -oE '[0-9]+\.[0-9]+' | tail -n 1 || true)"
    fi
  fi

  if [[ "$DETECTED_LIBC" == "unknown" ]] && have_cmd getconf; then
    local gc
    gc="$(getconf GNU_LIBC_VERSION 2>/dev/null || true)"
    if [[ "$gc" == glibc* ]]; then
      DETECTED_LIBC="glibc"
      DETECTED_GLIBC_VERSION="$(printf '%s' "$gc" | grep -oE '[0-9]+\.[0-9]+' | head -n 1 || true)"
    fi
  fi

  if [[ "$DETECTED_LIBC" == "unknown" ]]; then
    if compgen -G "/lib/ld-musl-*.so*" >/dev/null 2>&1; then
      DETECTED_LIBC="musl"
    fi
  fi

  if [[ "$DETECTED_LIBC" == "musl" ]]; then
    die "Alpine/musl Linux is not supported by M31A native binaries (they require GNU glibc >= ${M31A_MIN_GLIBC_MAJOR}.${M31A_MIN_GLIBC_MINOR}).
Alternative: install via npm with Node.js >= 22:
  npm install -g m31a
See: ${M31A_WEBSITE_INSTALL_URL}"
  fi

  if [[ "$DETECTED_LIBC" == "glibc" && -n "$DETECTED_GLIBC_VERSION" ]]; then
    if ! version_ge "$DETECTED_GLIBC_VERSION" "${M31A_MIN_GLIBC_MAJOR}.${M31A_MIN_GLIBC_MINOR}"; then
      die "Detected GNU glibc ${DETECTED_GLIBC_VERSION}, but M31A native binaries require glibc >= ${M31A_MIN_GLIBC_MAJOR}.${M31A_MIN_GLIBC_MINOR}.
Alternative: install via npm with Node.js >= 22:
  npm install -g m31a"
    fi
  fi
}

detect_linux_pkg_mgr() {
  if have_cmd apt-get && have_cmd dpkg; then
    DETECTED_PKG_MGR="apt"
  elif have_cmd dnf && have_cmd rpm; then
    DETECTED_PKG_MGR="dnf"
  elif have_cmd pacman; then
    DETECTED_PKG_MGR="pacman"
  elif have_cmd rpm; then
    DETECTED_PKG_MGR="rpm"
  elif have_cmd dpkg; then
    DETECTED_PKG_MGR="dpkg"
  else
    DETECTED_PKG_MGR=""
  fi
}

# --- Asset naming (mirrors M31A scripts/packaging/metadata.mjs) ---

format_os_version() {
  local clean="$1"
  local kind="$2"
  local base="${clean%%-*}"
  local pre=""
  if [[ "$clean" == *-* ]]; then
    pre="${clean#*-}"
  fi

  case "$kind" in
    deb)
      if [[ -n "$pre" ]]; then
        printf '%s~%s' "$base" "$(printf '%s' "$pre" | sed 's/[^0-9A-Za-z.+~]/./g')"
      else
        printf '%s' "$base"
      fi
      ;;
    rpm)
      if [[ -n "$pre" ]]; then
        printf '%s~%s' "$base" "$(printf '%s' "$pre" | sed 's/[^0-9A-Za-z._~]/./g')"
      else
        printf '%s' "$base"
      fi
      ;;
    arch)
      if [[ -n "$pre" ]]; then
        printf '%s%s' "$base" "$(printf '%s' "$pre" | sed 's/[^0-9A-Za-z]//g' | tr '[:upper:]' '[:lower:]')"
      else
        printf '%s' "$base"
      fi
      ;;
    *)
      printf '%s' "$clean"
      ;;
  esac
}

resolve_artifact_name() {
  local tag="$1"
  local ver="$2"
  local target="$3"
  local method="$4"

  case "$method" in
    archive)
      printf 'm31a-%s-%s.tar.gz' "$tag" "$target"
      ;;
    deb)
      local deb_ver deb_arch
      deb_ver="$(format_os_version "$ver" deb)"
      if [[ "$target" == "linux-x64" ]]; then
        deb_arch="amd64"
      elif [[ "$target" == "linux-arm64" ]]; then
        deb_arch="arm64"
      else
        die "DEB packages are only published for linux-x64 and linux-arm64."
      fi
      printf 'm31a_%s_%s.deb' "$deb_ver" "$deb_arch"
      ;;
    rpm)
      local rpm_ver rpm_arch
      rpm_ver="$(format_os_version "$ver" rpm)"
      if [[ "$target" == "linux-x64" ]]; then
        rpm_arch="x86_64"
      elif [[ "$target" == "linux-arm64" ]]; then
        rpm_arch="aarch64"
      else
        die "RPM packages are only published for linux-x64 and linux-arm64."
      fi
      printf 'm31a-%s.%s.rpm' "$rpm_ver" "$rpm_arch"
      ;;
    arch)
      if [[ "$target" != "linux-x64" ]]; then
        die "Arch Linux (.pkg.tar.zst) packages are only published for linux-x64. Use --method archive on linux-arm64."
      fi
      local arch_ver
      arch_ver="$(format_os_version "$ver" arch)"
      printf 'm31a-%s-x86_64.pkg.tar.zst' "$arch_ver"
      ;;
    *)
      die "Unsupported installation method: ${method}"
      ;;
  esac
}

# --- JSON parsing (safe, no eval) ---

parse_release_json() {
  local json_file="$1"
  local asset_name="$2"

  if have_cmd jq; then
    jq -r --arg name "$asset_name" '
      [
        (.tag_name // ""),
        (if .draft == true then "true" else "false" end),
        (if .prerelease == true then "true" else "false" end),
        ((.assets // [] | map(select(.name == $name)) | first | .browser_download_url) // ""),
        ((.assets // [] | map(select(.name == "SHA256SUMS.txt")) | first | .browser_download_url) // "")
      ] | join("\n")
    ' "$json_file"
  elif have_cmd python3; then
    python3 - "$json_file" "$asset_name" <<'PY'
import json, sys
with open(sys.argv[1], "r", encoding="utf-8") as f:
    data = json.load(f)
target = sys.argv[2]
assets = data.get("assets") or []
asset_url = ""
sums_url = ""
for a in assets:
    if a.get("name") == target and not asset_url:
        asset_url = a.get("browser_download_url") or ""
    if a.get("name") == "SHA256SUMS.txt" and not sums_url:
        sums_url = a.get("browser_download_url") or ""
print(data.get("tag_name") or "")
print("true" if data.get("draft") is True else "false")
print("true" if data.get("prerelease") is True else "false")
print(asset_url)
print(sums_url)
PY
  elif have_cmd node; then
    node -e '
      const fs = require("node:fs");
      const data = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
      const target = process.argv[2];
      const assets = Array.isArray(data.assets) ? data.assets : [];
      const a = assets.find((x) => x && x.name === target);
      const s = assets.find((x) => x && x.name === "SHA256SUMS.txt");
      console.log(data.tag_name || "");
      console.log(data.draft === true ? "true" : "false");
      console.log(data.prerelease === true ? "true" : "false");
      console.log((a && a.browser_download_url) || "");
      console.log((s && s.browser_download_url) || "");
    ' "$json_file" "$asset_name"
  else
    die "Unable to parse GitHub Releases API JSON: install jq, python3, or node."
  fi
}

parse_tag_only_json() {
  local json_file="$1"
  if have_cmd jq; then
    jq -r '(.tag_name // "")' "$json_file"
  elif have_cmd python3; then
    python3 -c 'import json,sys; print(json.load(open(sys.argv[1])).get("tag_name") or "")' "$json_file"
  elif have_cmd node; then
    node -e 'console.log(JSON.parse(require("node:fs").readFileSync(process.argv[1],"utf8")).tag_name||"")' "$json_file"
  else
    die "Unable to parse GitHub Releases API JSON: install jq, python3, or node."
  fi
}

resolve_release() {
  local api_url json_file status_file http_code is_draft is_pre

  json_file="${TMP_DIR}/release.json"
  status_file="${TMP_DIR}/release.status"

  if [[ -n "$OPT_VERSION" ]]; then
    if ! validate_version "$OPT_VERSION"; then
      die "Invalid version '${OPT_VERSION}'. Expected semantic version like '2.7.0' or 'v2.7.0'."
    fi
    local clean_ver
    clean_ver="$(normalize_version "$OPT_VERSION")"
    api_url="${M31A_API_BASE}/releases/tags/v${clean_ver}"
    info "Resolving M31A release v${clean_ver}..."
  else
    api_url="${M31A_API_BASE}/releases/latest"
    info "Resolving latest stable M31A release..."
  fi

  if ! http_get_text "$api_url" 1 "$json_file" "$status_file"; then
    http_code="$(cat "$status_file" 2>/dev/null || echo "000")"
    die "Failed to contact GitHub Releases API (${api_url}, HTTP ${http_code}). Check network connectivity and try again."
  fi

  http_code="$(cat "$status_file" 2>/dev/null || echo "000")"
  case "$http_code" in
    200) ;;
    404)
      if [[ -n "$OPT_VERSION" ]]; then
        die "Release v$(normalize_version "$OPT_VERSION") was not found on https://github.com/${M31A_REPO}/releases."
      else
        die "No latest stable release found on https://github.com/${M31A_REPO}/releases."
      fi
      ;;
    403|429)
      die "GitHub API rate limit exceeded (HTTP ${http_code}). Wait a few minutes, set GITHUB_TOKEN, or retry later."
      ;;
    *)
      die "GitHub Releases API returned HTTP ${http_code} for ${api_url}."
      ;;
  esac

  RESOLVED_TAG="$(parse_tag_only_json "$json_file")"
  if [[ -z "$RESOLVED_TAG" ]]; then
    die "GitHub Releases API response did not include a valid tag_name."
  fi
  if ! validate_version "$RESOLVED_TAG"; then
    die "Release tag '${RESOLVED_TAG}' is not a valid semantic version."
  fi
  RESOLVED_VERSION="$(normalize_version "$RESOLVED_TAG")"

  if [[ "$OPT_METHOD" == "auto" ]]; then
    SELECTED_METHOD="archive"
  else
    SELECTED_METHOD="$OPT_METHOD"
  fi

  SELECTED_ASSET="$(resolve_artifact_name "$RESOLVED_TAG" "$RESOLVED_VERSION" "$DETECTED_TARGET" "$SELECTED_METHOD")"

  local parsed_lines=()
  while IFS= read -r line; do
    parsed_lines+=("$line")
  done < <(parse_release_json "$json_file" "$SELECTED_ASSET")

  RESOLVED_TAG="${parsed_lines[0]:-}"
  is_draft="${parsed_lines[1]:-false}"
  is_pre="${parsed_lines[2]:-false}"
  SELECTED_ASSET_URL="${parsed_lines[3]:-}"
  CHECKSUMS_URL="${parsed_lines[4]:-}"
  RESOLVED_PRERELEASE="$is_pre"

  if [[ "$is_draft" == "true" ]]; then
    die "Refusing to install draft release ${RESOLVED_TAG}."
  fi
  if [[ "$is_pre" == "true" && "$OPT_ALLOW_PRERELEASE" != "1" ]]; then
    die "Release ${RESOLVED_TAG} is a prerelease. Pass --allow-prerelease to install it explicitly."
  fi
  if [[ "$is_pre" == "true" ]]; then
    warn "Installing prerelease version ${RESOLVED_TAG}."
  fi

  if [[ -z "$SELECTED_ASSET_URL" ]]; then
    die "Release ${RESOLVED_TAG} does not contain expected asset '${SELECTED_ASSET}' for ${DETECTED_TARGET}."
  fi
  if [[ -z "$CHECKSUMS_URL" ]]; then
    die "Release ${RESOLVED_TAG} is missing SHA256SUMS.txt; refusing unverified installation."
  fi

  validate_download_url "$SELECTED_ASSET_URL" || die "Unexpected asset URL: ${SELECTED_ASSET_URL}"
  validate_download_url "$CHECKSUMS_URL" || die "Unexpected checksums URL: ${CHECKSUMS_URL}"
}

# --- SHA-256 verification ---

compute_sha256() {
  local file="$1"
  if have_cmd sha256sum; then
    sha256sum "$file" | awk '{print tolower($1)}'
  elif have_cmd shasum; then
    shasum -a 256 "$file" | awk '{print tolower($1)}'
  elif have_cmd openssl; then
    openssl dgst -sha256 "$file" | awk '{print tolower($NF)}'
  else
    die "No SHA-256 tool found (expected sha256sum, shasum, or openssl). Refusing unverified install."
  fi
}

extract_expected_checksum() {
  local sums_file="$1"
  local target_name="$2"
  local matches=()
  local line hash file

  while IFS= read -r line || [[ -n "$line" ]]; do
    line="${line%$'\r'}"
    [[ -n "$line" ]] || continue
    # sha256sum format: "<64-hex>  <filename>" (or "<64-hex> *<filename>")
    if [[ "$line" =~ ^([0-9a-fA-F]{64})[[:space:]]+\*?([^[:space:]]+)$ ]]; then
      hash="${BASH_REMATCH[1]}"
      file="${BASH_REMATCH[2]}"
      if [[ "$file" == "$target_name" ]]; then
        matches+=("$(printf '%s' "$hash" | tr '[:upper:]' '[:lower:]')")
      fi
    fi
  done < "$sums_file"

  if [[ ${#matches[@]} -eq 0 ]]; then
    die "No checksum entry found for '${target_name}' in SHA256SUMS.txt. Aborting."
  fi
  if [[ ${#matches[@]} -gt 1 ]]; then
    die "Multiple checksum entries found for '${target_name}' in SHA256SUMS.txt. Aborting."
  fi

  printf '%s' "${matches[0]}"
}

verify_checksum() {
  local file="$1"
  local sums_file="$2"
  local asset_name="$3"
  local expected actual

  expected="$(extract_expected_checksum "$sums_file" "$asset_name")"
  actual="$(compute_sha256 "$file")"

  if [[ ! "$actual" =~ ^[0-9a-f]{64}$ ]]; then
    die "Failed to compute a valid SHA-256 digest for ${asset_name}."
  fi
  if [[ "$actual" != "$expected" ]]; then
    die "SHA-256 checksum mismatch for ${asset_name}!
  Expected: ${expected}
  Actual:   ${actual}
Installation aborted. Do not run the downloaded file."
  fi

  ok "SHA-256 verified for ${asset_name} (${actual:0:16}...)"
}

# --- Safe tar extraction (path traversal & special-file guard) ---

validate_tar_entries() {
  local archive="$1"
  local entry mode

  # Reject absolute paths, parent traversal, and backslashes
  while IFS= read -r entry; do
    [[ -n "$entry" ]] || continue
    case "$entry" in
      /*|*\\*|..|../*|*/..|*/../*)
        die "Refusing archive containing unsafe path entry: ${entry}"
        ;;
    esac
  done < <(tar -tzf "$archive")

  # Reject block/char devices, FIFOs, and absolute/escaping symlinks
  while IFS= read -r entry; do
    [[ -n "$entry" ]] || continue
    mode="${entry:0:1}"
    case "$mode" in
      b|c|p)
        die "Refusing archive containing disallowed special file entry: ${entry}"
        ;;
      l)
        if [[ "$entry" == *" -> /"* || "$entry" == *" -> ../"* || "$entry" == *" -> .." ]]; then
          die "Refusing archive containing unsafe symlink entry: ${entry}"
        fi
        ;;
    esac
  done < <(tar -tvzf "$archive")
}

# --- Existing installation detection ---

resolve_realpath() {
  local path="$1"
  if have_cmd realpath; then
    realpath "$path" 2>/dev/null || printf '%s' "$path"
  elif have_cmd readlink && [[ "$DETECTED_OS" == "linux" ]]; then
    readlink -f "$path" 2>/dev/null || printf '%s' "$path"
  elif have_cmd python3; then
    python3 -c 'import os,sys; print(os.path.realpath(sys.argv[1]))' "$path" 2>/dev/null || printf '%s' "$path"
  else
    printf '%s' "$path"
  fi
}

detect_install_owner() {
  local bin_path="$1"
  local real_path
  real_path="$(resolve_realpath "$bin_path")"

  # Check if owned by this installer
  if [[ -f "${INSTALL_BASE}/${M31A_RECEIPT_NAME}" ]]; then
    local receipt_bin
    receipt_bin="$(awk -F= '/^bin_path=/{print substr($0,index($0,"=")+1)}' "${INSTALL_BASE}/${M31A_RECEIPT_NAME}" 2>/dev/null || true)"
    if [[ "$real_path" == "${INSTALL_BASE}"* || "$bin_path" == "$receipt_bin" ]]; then
      printf 'installer'
      return 0
    fi
  fi

  # Check npm global installation
  case "$real_path" in
    */node_modules/m31a/*|*.js)
      printf 'npm'
      return 0
      ;;
  esac

  # Check Homebrew
  case "$real_path" in
    /opt/homebrew/*|/usr/local/Cellar/*|*/Cellar/m31a/*)
      printf 'homebrew'
      return 0
      ;;
  esac

  # Check OS package managers
  if [[ "$DETECTED_OS" == "linux" ]]; then
    if have_cmd dpkg && dpkg -S "$bin_path" >/dev/null 2>&1; then
      printf 'dpkg'
      return 0
    fi
    if have_cmd dpkg && dpkg -S "$real_path" >/dev/null 2>&1; then
      printf 'dpkg'
      return 0
    fi
    if have_cmd rpm && rpm -qf "$bin_path" >/dev/null 2>&1; then
      printf 'rpm'
      return 0
    fi
    if have_cmd rpm && rpm -qf "$real_path" >/dev/null 2>&1; then
      printf 'rpm'
      return 0
    fi
    if have_cmd pacman && pacman -Qo "$bin_path" >/dev/null 2>&1; then
      printf 'pacman'
      return 0
    fi
    if have_cmd pacman && pacman -Qo "$real_path" >/dev/null 2>&1; then
      printf 'pacman'
      return 0
    fi
  elif [[ "$DETECTED_OS" == "darwin" ]]; then
    if have_cmd pkgutil && [[ "$real_path" == /usr/local/lib/m31a/* ]]; then
      if pkgutil --pkg-info org.tonmoyinfrastructure.m31a.cli >/dev/null 2>&1; then
        printf 'macos-pkg'
        return 0
      fi
    fi
  fi

  printf 'unknown'
}

check_existing_installation() {
  local existing_bin=""
  existing_bin="$(command -v m31a 2>/dev/null || true)"

  local receipt_file="${INSTALL_BASE}/${M31A_RECEIPT_NAME}"
  local installed_ver=""

  if [[ -f "$receipt_file" ]]; then
    installed_ver="$(awk -F= '/^version=/{print $2}' "$receipt_file" 2>/dev/null || true)"
  fi

  # If user explicitly chose a custom --install-dir, allow side-by-side install
  if [[ -n "$existing_bin" && -z "$OPT_INSTALL_DIR" ]]; then
    local owner
    owner="$(detect_install_owner "$existing_bin")"
    if [[ "$owner" != "installer" ]]; then
      local existing_ver=""
      existing_ver="$("$existing_bin" --version 2>/dev/null | head -n 1 || true)"
      case "$owner" in
        npm)
          die "M31A is already installed via npm at ${existing_bin} (${existing_ver:-version unknown}).
Upgrade via npm instead:
  npm install -g m31a@latest
Or install a separate user-owned copy using --install-dir <path>."
          ;;
        dpkg)
          die "M31A is already managed by dpkg/apt at ${existing_bin} (${existing_ver:-version unknown}).
Upgrade with your package manager (download the .deb from GitHub Releases and run sudo apt install ./m31a_<ver>_<arch>.deb),
or install a separate user-owned copy using --install-dir <path>."
          ;;
        rpm)
          die "M31A is already managed by rpm/dnf at ${existing_bin} (${existing_ver:-version unknown}).
Upgrade with your package manager (download the .rpm from GitHub Releases and run sudo dnf install ./m31a-<ver>.<arch>.rpm),
or install a separate user-owned copy using --install-dir <path>."
          ;;
        pacman)
          die "M31A is already managed by pacman at ${existing_bin} (${existing_ver:-version unknown}).
Upgrade with pacman (download the .pkg.tar.zst from GitHub Releases and run sudo pacman -U ./m31a-<ver>-x86_64.pkg.tar.zst),
or install a separate user-owned copy using --install-dir <path>."
          ;;
        macos-pkg)
          die "M31A is already installed via the macOS .pkg installer at ${existing_bin} (${existing_ver:-version unknown}).
Upgrade using the latest .pkg from GitHub Releases,
or install a separate user-owned copy using --install-dir <path>."
          ;;
        homebrew)
          die "M31A is already installed via Homebrew at ${existing_bin} (${existing_ver:-version unknown}).
Upgrade via Homebrew or install a separate user-owned copy using --install-dir <path>."
          ;;
        *)
          warn "Found existing m31a at ${existing_bin} (${existing_ver:-version unknown}) not managed by this installer."
          if [[ "$OPT_FORCE" != "1" ]]; then
            die "Refusing to shadow or overwrite an unrecognized existing installation.
Use --install-dir <path> for an isolated copy, remove ${existing_bin}, or re-run with --force to install to ${BIN_DIR}/m31a alongside it."
          fi
          ;;
      esac
    fi
  fi

  # Idempotency check for installer-managed installations
  if [[ -n "$installed_ver" && "$installed_ver" == "$RESOLVED_VERSION" && -x "${BIN_DIR}/m31a" ]]; then
    if [[ "$OPT_FORCE" != "1" ]]; then
      ok "M31A v${RESOLVED_VERSION} is already installed at ${BIN_DIR}/m31a (up to date)."
      info "Use --force to reinstall."
      exit 0
    fi
    info "Reinstalling M31A v${RESOLVED_VERSION} (--force)."
  elif [[ -n "$installed_ver" ]]; then
    info "Upgrading installer-managed M31A from v${installed_ver} to v${RESOLVED_VERSION}..."
  fi
}

# --- PATH management (append-only, idempotent, never replaces PATH) ---

configure_path() {
  if [[ ":${PATH}:" == *":${BIN_DIR}:"* ]]; then
    return 0
  fi

  local export_line="export PATH=\"${BIN_DIR}:\$PATH\""
  local fish_line="fish_add_path \"${BIN_DIR}\""
  local shell_name rc_file=""
  shell_name="$(basename "${SHELL:-sh}")"

  case "$shell_name" in
    zsh)  rc_file="${HOME}/.zshrc" ;;
    bash)
      if [[ "$DETECTED_OS" == "darwin" ]]; then
        rc_file="${HOME}/.bash_profile"
      else
        rc_file="${HOME}/.bashrc"
      fi
      ;;
    fish) rc_file="${HOME}/.config/fish/config.fish" ;;
    *)    rc_file="${HOME}/.profile" ;;
  esac

  if [[ "$OPT_NO_MODIFY_PATH" == "1" ]]; then
    warn "${BIN_DIR} is not currently in PATH."
    info "Add it manually to ${rc_file}:"
    if [[ "$shell_name" == "fish" ]]; then
      printf '  %s\n' "$fish_line"
    else
      printf '  %s\n' "$export_line"
    fi
    return 0
  fi

  local marker="# M31A CLI"
  if [[ -f "$rc_file" ]] && grep -Fq "$BIN_DIR" "$rc_file"; then
    warn "${BIN_DIR} is configured in ${rc_file} but not active in this shell yet."
    info "Restart your terminal or run: source \"${rc_file}\""
    return 0
  fi

  local rc_dir
  rc_dir="$(dirname "$rc_file")"
  if mkdir -p "$rc_dir" 2>/dev/null && { [[ ! -e "$rc_file" ]] || [[ -w "$rc_file" ]]; }; then
    {
      printf '\n%s\n' "$marker"
      if [[ "$shell_name" == "fish" ]]; then
        printf '%s\n' "$fish_line"
      else
        printf '%s\n' "$export_line"
      fi
    } >> "$rc_file"
    ok "Added ${BIN_DIR} to PATH in ${rc_file}."
    info "Restart your terminal or run: source \"${rc_file}\""
  else
    warn "Could not update ${rc_file}. Add ${BIN_DIR} to your PATH manually:"
    if [[ "$shell_name" == "fish" ]]; then
      printf '  %s\n' "$fish_line"
    else
      printf '  %s\n' "$export_line"
    fi
  fi
}

# --- Native Linux package helper (explicit opt-in only) ---

handle_native_package_method() {
  local pkg_path="$1"

  if [[ "$(id -u)" -ne 0 ]]; then
    error "Native package installation (--method ${SELECTED_METHOD}) requires root privileges."
    error "This installer never invokes sudo automatically."
    local install_cmd=""
    case "$SELECTED_METHOD" in
      deb)  install_cmd="sudo apt install ./${SELECTED_ASSET}" ;;
      rpm)  install_cmd="sudo dnf install ./${SELECTED_ASSET}" ;;
      arch) install_cmd="sudo pacman -U ./${SELECTED_ASSET}" ;;
    esac
    info "Run the default user-owned installer (no root required), or download, verify, and install manually:"
    printf '  %s\n' "$install_cmd"
    exit 1
  fi

  case "$SELECTED_METHOD" in
    deb)
      if have_cmd apt-get; then
        apt-get install -y "$pkg_path"
      elif have_cmd dpkg; then
        dpkg -i "$pkg_path"
      else
        die "Neither apt-get nor dpkg is available."
      fi
      ;;
    rpm)
      if have_cmd dnf; then
        dnf install -y "$pkg_path"
      elif have_cmd rpm; then
        rpm -Uvh "$pkg_path"
      else
        die "Neither dnf nor rpm is available."
      fi
      ;;
    arch)
      if have_cmd pacman; then
        local -a pac_args=(-U)
        [[ "$OPT_YES" == "1" ]] && pac_args+=(--noconfirm)
        pacman "${pac_args[@]}" "$pkg_path"
      else
        die "pacman is not available."
      fi
      ;;
  esac
}

# --- Main installation flow ---

print_distro_hint() {
  if [[ "$DETECTED_OS" != "linux" || "$SELECTED_METHOD" != "archive" ]]; then
    return 0
  fi
  local native_asset=""
  case "$DETECTED_DISTRO_FAMILY" in
    debian) native_asset="$(resolve_artifact_name "$RESOLVED_TAG" "$RESOLVED_VERSION" "$DETECTED_TARGET" deb)" ;;
    rpm)    native_asset="$(resolve_artifact_name "$RESOLVED_TAG" "$RESOLVED_VERSION" "$DETECTED_TARGET" rpm)" ;;
    arch)
      if [[ "$DETECTED_ARCH" == "x64" ]]; then
        native_asset="$(resolve_artifact_name "$RESOLVED_TAG" "$RESOLVED_VERSION" "$DETECTED_TARGET" arch)"
      fi
      ;;
  esac
  if [[ -n "$native_asset" ]]; then
    info "Detected distro family '${DETECTED_DISTRO_FAMILY}' (native package available: ${native_asset})."
    info "Using user-owned standalone archive by default (no sudo required)."
  fi
}

install_archive_payload() {
  local archive_path="$1"
  local versions_dir="${INSTALL_BASE}/versions"
  local final_dir="${versions_dir}/${RESOLVED_VERSION}"
  local stage_dir="${versions_dir}/.${RESOLVED_VERSION}.staging.$$"
  local current_link="${INSTALL_BASE}/current"
  local bin_link="${BIN_DIR}/m31a"
  local receipt_file="${INSTALL_BASE}/${M31A_RECEIPT_NAME}"

  mkdir -p "$versions_dir" "$BIN_DIR"
  rm -rf -- "$stage_dir"
  mkdir -p "$stage_dir"

  info "Validating archive entries..."
  validate_tar_entries "$archive_path"

  info "Extracting ${SELECTED_ASSET}..."
  local tar_help=""
  tar_help="$(tar --help 2>&1 || true)"
  if [[ "$tar_help" == *"--no-same-owner"* ]]; then
    tar -xzf "$archive_path" -C "$stage_dir" --no-same-owner
  else
    tar -xzf "$archive_path" -C "$stage_dir"
  fi

  if [[ ! -f "${stage_dir}/m31a" ]]; then
    rm -rf -- "$stage_dir"
    die "Archive did not contain expected 'm31a' executable at root."
  fi
  chmod 0755 "${stage_dir}/m31a"

  local req
  for req in builtin bundled docs vendor worker; do
    if [[ ! -d "${stage_dir}/${req}" ]]; then
      rm -rf -- "$stage_dir"
      die "Archive is missing required runtime directory '${req}'."
    fi
  done

  # Ensure vendored binaries stay executable
  if [[ -d "${stage_dir}/vendor" ]]; then
    find "${stage_dir}/vendor" -type f \( -name 'rg-*' -o -name 'lightpanda-*' \) -exec chmod 0755 {} + 2>/dev/null || true
  fi

  # Backup existing version directory for rollback if swap fails
  local backup_dir=""
  if [[ -d "$final_dir" ]]; then
    backup_dir="${versions_dir}/.${RESOLVED_VERSION}.backup.$$"
    mv -- "$final_dir" "$backup_dir"
  fi

  if ! mv -- "$stage_dir" "$final_dir"; then
    if [[ -n "$backup_dir" && -d "$backup_dir" ]]; then
      mv -- "$backup_dir" "$final_dir" || true
    fi
    rm -rf -- "$stage_dir"
    die "Failed to move staged installation into ${final_dir}."
  fi

  # Update current symlink & bin symlink
  ln -sfn -- "$final_dir" "${current_link}.tmp.$$"
  mv -Tf -- "${current_link}.tmp.$$" "$current_link" 2>/dev/null || mv -f -- "${current_link}.tmp.$$" "$current_link"

  ln -sfn -- "${final_dir}/m31a" "${bin_link}.tmp.$$"
  mv -Tf -- "${bin_link}.tmp.$$" "$bin_link" 2>/dev/null || mv -f -- "${bin_link}.tmp.$$" "$bin_link"

  # Write installer ownership receipt (never touches ~/.m31a user data)
  cat > "$receipt_file" <<EOF
installer=m31a-official-install-sh
installer_version=${M31A_INSTALLER_VERSION}
version=${RESOLVED_VERSION}
tag=${RESOLVED_TAG}
target=${DETECTED_TARGET}
asset=${SELECTED_ASSET}
install_dir=${final_dir}
bin_path=${bin_link}
EOF

  if [[ -n "$backup_dir" && -d "$backup_dir" ]]; then
    rm -rf -- "$backup_dir"
  fi
}

verify_installed_binary() {
  local bin_path="$1"
  local ver_out=""

  info "Verifying installation..."
  if ! ver_out="$("$bin_path" --version 2>&1)"; then
    error "Post-install check failed: '${bin_path} --version' exited non-zero."
    error "Output: ${ver_out}"
    exit 1
  fi

  local base_ver="${RESOLVED_VERSION%%-*}"
  if [[ "$ver_out" != *"$RESOLVED_VERSION"* && "$ver_out" != *"$base_ver"* ]]; then
    error "Installed version mismatch!"
    error "  Expected: ${RESOLVED_VERSION}"
    error "  Reported: ${ver_out}"
    exit 1
  fi

  if ! "$bin_path" --help >/dev/null 2>&1; then
    error "Post-install check failed: '${bin_path} --help' exited non-zero."
    exit 1
  fi

  ok "Verified M31A ${ver_out} (${bin_path})"
}

main() {
  trap cleanup EXIT INT TERM
  parse_args "$@"

  detect_platform

  if [[ -n "$OPT_INSTALL_DIR" ]]; then
    validate_abs_or_safe_dir "$OPT_INSTALL_DIR" || die "Invalid --install-dir value."
    INSTALL_BASE="$OPT_INSTALL_DIR"
    BIN_DIR="${OPT_BIN_DIR:-${OPT_INSTALL_DIR}/bin}"
  else
    INSTALL_BASE="${XDG_DATA_HOME:-${HOME}/.local/share}/m31a"
    BIN_DIR="${OPT_BIN_DIR:-${HOME}/.local/bin}"
  fi

  if [[ "$DETECTED_OS" == "darwin" && "$OPT_METHOD" != "auto" && "$OPT_METHOD" != "archive" ]]; then
    die "Method '--method ${OPT_METHOD}' is only supported on Linux. Use '--method archive' on macOS."
  fi

  TMP_DIR="$(mktemp -d "${TMPDIR:-/tmp}/m31a-install.XXXXXXXXXX")"
  chmod 0700 "$TMP_DIR"

  resolve_release

  if [[ "$DETECTED_IS_WSL" == "1" ]]; then
    info "Detected WSL environment (${DETECTED_TARGET}, glibc ${DETECTED_GLIBC_VERSION:-detected})."
  else
    info "Detected platform: ${DETECTED_TARGET}${DETECTED_GLIBC_VERSION:+ (glibc ${DETECTED_GLIBC_VERSION})}"
  fi
  print_distro_hint

  if [[ "$OPT_DRY_RUN" == "1" ]]; then
    printf '\n%sDry run plan (no changes will be made):%s\n' "$C_BOLD" "$C_RESET"
    printf '  Release:       %s%s\n' "$RESOLVED_TAG" "$([[ "$RESOLVED_PRERELEASE" == "true" ]] && printf ' (prerelease)' || printf ' (stable)')"
    printf '  Platform:      %s\n' "$DETECTED_TARGET"
    if [[ "$DETECTED_OS" == "linux" ]]; then
      printf '  WSL:           %s\n' "$([[ "$DETECTED_IS_WSL" == "1" ]] && printf 'yes' || printf 'no')"
      printf '  Distro family: %s (id=%s, pkg_mgr=%s)\n' "$DETECTED_DISTRO_FAMILY" "$DETECTED_DISTRO_ID" "${DETECTED_PKG_MGR:-none}"
      printf '  Libc:          %s%s\n' "$DETECTED_LIBC" "${DETECTED_GLIBC_VERSION:+ ${DETECTED_GLIBC_VERSION}}"
    fi
    printf '  Method:        %s\n' "$SELECTED_METHOD"
    printf '  Asset:         %s\n' "$SELECTED_ASSET"
    printf '  Asset URL:     %s\n' "$SELECTED_ASSET_URL"
    printf '  Checksums URL: %s\n' "$CHECKSUMS_URL"
    if [[ "$SELECTED_METHOD" == "archive" ]]; then
      printf '  Install dir:   %s/versions/%s\n' "$INSTALL_BASE" "$RESOLVED_VERSION"
      printf '  Binary link:   %s/m31a\n' "$BIN_DIR"
    fi
    local existing_bin=""
    existing_bin="$(command -v m31a 2>/dev/null || true)"
    if [[ -n "$existing_bin" ]]; then
      printf '  Existing CLI:  %s (owner=%s)\n' "$existing_bin" "$(detect_install_owner "$existing_bin")"
    else
      printf '  Existing CLI:  none\n'
    fi
    exit 0
  fi

  check_existing_installation

  local archive_file="${TMP_DIR}/${SELECTED_ASSET}"
  local sums_file="${TMP_DIR}/SHA256SUMS.txt"

  info "Downloading ${SELECTED_ASSET}..."
  http_download_file "$SELECTED_ASSET_URL" "$archive_file"

  info "Downloading SHA256SUMS.txt..."
  http_download_file "$CHECKSUMS_URL" "$sums_file"

  verify_checksum "$archive_file" "$sums_file" "$SELECTED_ASSET"

  if [[ "$SELECTED_METHOD" == "archive" ]]; then
    install_archive_payload "$archive_file"
    configure_path
    verify_installed_binary "${BIN_DIR}/m31a"
  else
    handle_native_package_method "$archive_file"
    verify_installed_binary "m31a"
  fi

  printf '\n%sM31A %s installed successfully.%s\n' "$C_GREEN$C_BOLD" "$RESOLVED_TAG" "$C_RESET"
  printf '  Next: run %sm31a%s inside any repository, or see %s\n' "$C_BOLD" "$C_RESET" "$M31A_WEBSITE_INSTALL_URL"
}

if [[ "${BASH_SOURCE[0]:-}" == "${0}" || -z "${BASH_SOURCE[0]:-}" ]]; then
  main "$@"
fi
