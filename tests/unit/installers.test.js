import { describe, it, expect, afterEach } from 'vitest';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import {
  INSTALL_COMMANDS,
  INSTALL_ENDPOINTS,
  INSTALL_PLATFORMS,
  MIN_NODE_VERSION,
  MIN_GLIBC_VERSION,
} from '@/lib/install-config';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const INSTALL_SH = path.join(PUBLIC_DIR, 'install.sh');
const INSTALL_PS1 = path.join(PUBLIC_DIR, 'install.ps1');
const INSTALL_CMD = path.join(PUBLIC_DIR, 'install.cmd');

const tempDirs = [];
function makeTmpDir() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'm31a-installer-test-'));
  tempDirs.push(dir);
  return dir;
}

function runShFn(scriptBody, env = {}) {
  return spawnSync('bash', ['-c', `source "$1"\n${scriptBody}`, '--', INSTALL_SH], {
    encoding: 'utf8',
    env: { ...process.env, ...env },
  });
}

afterEach(() => {
  while (tempDirs.length) {
    fs.rmSync(tempDirs.pop(), { recursive: true, force: true });
  }
});

describe('Official Installer Configuration', () => {
  it('exposes official website script URLs without raw GitHub entry points', () => {
    expect(INSTALL_ENDPOINTS.sh).toBe('https://m31a.tonmoyinfrastructure.org/install.sh');
    expect(INSTALL_ENDPOINTS.ps1).toBe('https://m31a.tonmoyinfrastructure.org/install.ps1');
    expect(INSTALL_ENDPOINTS.cmd).toBe('https://m31a.tonmoyinfrastructure.org/install.cmd');
    expect(INSTALL_COMMANDS.unix).toContain(INSTALL_ENDPOINTS.sh);
    expect(INSTALL_COMMANDS.powershell).toContain(INSTALL_ENDPOINTS.ps1);
    expect(INSTALL_COMMANDS.cmd).toContain(INSTALL_ENDPOINTS.cmd);
    expect(MIN_NODE_VERSION).toBe('22.0.0');
    expect(MIN_GLIBC_VERSION).toBe('2.28');
    expect(INSTALL_PLATFORMS.map((p) => p.id)).toEqual(['linux', 'macos', 'windows', 'wsl']);
  });
});

describe('install.sh unit tests (deterministic fixtures)', () => {
  it('passes bash syntax check and uses LF endings', () => {
    const raw = fs.readFileSync(INSTALL_SH, 'utf8');
    expect(raw.includes('\r\n')).toBe(false);
    expect(raw.startsWith('#!/usr/bin/env bash\n')).toBe(true);
    const res = spawnSync('bash', ['-n', INSTALL_SH], { encoding: 'utf8' });
    expect(res.status).toBe(0);
  });

  it('validates semver strings and rejects malicious inputs', () => {
    expect(runShFn('validate_version "2.7.0"').status).toBe(0);
    expect(runShFn('validate_version "v2.7.0"').status).toBe(0);
    expect(runShFn('validate_version "1.0.0-rc.1"').status).toBe(0);
    expect(runShFn('validate_version ""').status).not.toBe(0);
    expect(runShFn('validate_version "../../evil"').status).not.toBe(0);
    expect(runShFn('validate_version "2.7.0; rm -rf /"').status).not.toBe(0);
    expect(runShFn('validate_version "latest"').status).not.toBe(0);
  });

  it('resolves artifact filenames matching M31A metadata conventions', () => {
    const cases = [
      ['v2.7.0', '2.7.0', 'linux-x64', 'archive', 'm31a-v2.7.0-linux-x64.tar.gz'],
      ['v2.7.0', '2.7.0', 'linux-arm64', 'archive', 'm31a-v2.7.0-linux-arm64.tar.gz'],
      ['v2.7.0', '2.7.0', 'darwin-arm64', 'archive', 'm31a-v2.7.0-darwin-arm64.tar.gz'],
      ['v2.7.0', '2.7.0', 'darwin-x64', 'archive', 'm31a-v2.7.0-darwin-x64.tar.gz'],
      ['v2.7.0', '2.7.0', 'linux-x64', 'deb', 'm31a_2.7.0_amd64.deb'],
      ['v2.7.0', '2.7.0', 'linux-arm64', 'deb', 'm31a_2.7.0_arm64.deb'],
      ['v2.7.0', '2.7.0', 'linux-x64', 'rpm', 'm31a-2.7.0.x86_64.rpm'],
      ['v2.7.0', '2.7.0', 'linux-arm64', 'rpm', 'm31a-2.7.0.aarch64.rpm'],
      ['v2.7.0', '2.7.0', 'linux-x64', 'arch', 'm31a-2.7.0-x86_64.pkg.tar.zst'],
      ['v0.2.3-rc.1', '0.2.3-rc.1', 'linux-x64', 'deb', 'm31a_0.2.3~rc.1_amd64.deb'],
      ['v0.2.3-rc.1', '0.2.3-rc.1', 'linux-x64', 'rpm', 'm31a-0.2.3~rc.1.x86_64.rpm'],
      ['v0.2.3-rc.1', '0.2.3-rc.1', 'linux-x64', 'arch', 'm31a-0.2.3rc1-x86_64.pkg.tar.zst'],
    ];
    for (const [tag, ver, target, method, expected] of cases) {
      const res = runShFn(`resolve_artifact_name "${tag}" "${ver}" "${target}" "${method}"`);
      expect(res.status).toBe(0);
      expect(res.stdout.trim()).toBe(expected);
    }

    const archArm = runShFn('resolve_artifact_name "v2.7.0" "2.7.0" "linux-arm64" "arch"');
    expect(archArm.status).not.toBe(0);
  });

  it('compares glibc versions properly', () => {
    expect(runShFn('version_ge "2.28" "2.28"').status).toBe(0);
    expect(runShFn('version_ge "2.39" "2.28"').status).toBe(0);
    expect(runShFn('version_ge "3.0" "2.28"').status).toBe(0);
    expect(runShFn('version_ge "2.27" "2.28"').status).not.toBe(0);
    expect(runShFn('version_ge "1.99" "2.28"').status).not.toBe(0);
  });

  it('verifies SHA-256 checksums and aborts on mismatch or missing entry', () => {
    const tmp = makeTmpDir();
    const payload = path.join(tmp, 'm31a-v2.7.0-linux-x64.tar.gz');
    const content = 'm31a-test-artifact-bytes';
    fs.writeFileSync(payload, content);
    const validHash = crypto.createHash('sha256').update(content).digest('hex');

    const sumsOk = path.join(tmp, 'SHA256SUMS.ok.txt');
    fs.writeFileSync(sumsOk, `${validHash}  m31a-v2.7.0-linux-x64.tar.gz\n`);
    const okRes = runShFn(`verify_checksum "${payload}" "${sumsOk}" "m31a-v2.7.0-linux-x64.tar.gz"`);
    expect(okRes.status).toBe(0);
    expect(okRes.stdout).toContain('SHA-256 verified');

    const sumsBad = path.join(tmp, 'SHA256SUMS.bad.txt');
    fs.writeFileSync(sumsBad, `${'0'.repeat(64)}  m31a-v2.7.0-linux-x64.tar.gz\n`);
    const badRes = runShFn(`verify_checksum "${payload}" "${sumsBad}" "m31a-v2.7.0-linux-x64.tar.gz"`);
    expect(badRes.status).not.toBe(0);
    expect(badRes.stderr).toContain('checksum mismatch');

    const sumsMissing = path.join(tmp, 'SHA256SUMS.missing.txt');
    fs.writeFileSync(sumsMissing, `${validHash}  other-file.tar.gz\n`);
    const missingRes = runShFn(`verify_checksum "${payload}" "${sumsMissing}" "m31a-v2.7.0-linux-x64.tar.gz"`);
    expect(missingRes.status).not.toBe(0);
    expect(missingRes.stderr).toContain('No checksum entry');

    const sumsDup = path.join(tmp, 'SHA256SUMS.dup.txt');
    fs.writeFileSync(
      sumsDup,
      `${validHash}  m31a-v2.7.0-linux-x64.tar.gz\n${validHash}  m31a-v2.7.0-linux-x64.tar.gz\n`,
    );
    const dupRes = runShFn(`verify_checksum "${payload}" "${sumsDup}" "m31a-v2.7.0-linux-x64.tar.gz"`);
    expect(dupRes.status).not.toBe(0);
    expect(dupRes.stderr).toContain('Multiple checksum entries');
  });

  it('rejects tar archives with path traversal or escaping symlinks', () => {
    const tmp = makeTmpDir();
    const safeSrc = path.join(tmp, 'safe');
    fs.mkdirSync(safeSrc);
    fs.writeFileSync(path.join(safeSrc, 'm31a'), 'binary');
    const safeTar = path.join(tmp, 'safe.tar.gz');
    execFileSync('tar', ['-czf', safeTar, '-C', safeSrc, 'm31a']);
    expect(runShFn(`validate_tar_entries "${safeTar}"`).status).toBe(0);

    // Create archive with an unsafe symlink target
    const linkSrc = path.join(tmp, 'linksrc');
    fs.mkdirSync(linkSrc);
    fs.symlinkSync('/etc/passwd', path.join(linkSrc, 'evil'));
    const evilTar = path.join(tmp, 'evil.tar.gz');
    execFileSync('tar', ['-czf', evilTar, '-C', linkSrc, 'evil']);
    const evilRes = runShFn(`validate_tar_entries "${evilTar}"`);
    expect(evilRes.status).not.toBe(0);
    expect(evilRes.stderr).toContain('unsafe symlink');
  });

  it('parses GitHub Releases JSON safely and rejects unexpected download origins', () => {
    const tmp = makeTmpDir();
    const fixture = path.join(tmp, 'release.json');
    fs.writeFileSync(
      fixture,
      JSON.stringify({
        tag_name: 'v2.7.0',
        draft: false,
        prerelease: false,
        assets: [
          {
            name: 'm31a-v2.7.0-linux-x64.tar.gz',
            browser_download_url:
              'https://github.com/eshanized/M31A/releases/download/v2.7.0/m31a-v2.7.0-linux-x64.tar.gz',
          },
          {
            name: 'SHA256SUMS.txt',
            browser_download_url:
              'https://github.com/eshanized/M31A/releases/download/v2.7.0/SHA256SUMS.txt',
          },
        ],
      }),
    );

    const res = runShFn(`parse_release_json "${fixture}" "m31a-v2.7.0-linux-x64.tar.gz"`);
    expect(res.status).toBe(0);
    const lines = res.stdout.trim().split('\n');
    expect(lines[0]).toBe('v2.7.0');
    expect(lines[1]).toBe('false');
    expect(lines[2]).toBe('false');
    expect(lines[3]).toContain('m31a-v2.7.0-linux-x64.tar.gz');
    expect(lines[4]).toContain('SHA256SUMS.txt');

    expect(
      runShFn('validate_download_url "https://evil.example/m31a.tar.gz"').status,
    ).not.toBe(0);
    expect(
      runShFn('validate_download_url "http://github.com/eshanized/M31A/releases/download/v2.7.0/a"').status,
    ).not.toBe(0);
  });

  it('prints help text with required flags', () => {
    const res = spawnSync('bash', [INSTALL_SH, '--help'], { encoding: 'utf8' });
    expect(res.status).toBe(0);
    expect(res.stdout).toContain('--version');
    expect(res.stdout).toContain('--install-dir');
    expect(res.stdout).toContain('--yes');
    expect(res.stdout).toContain('--dry-run');
    expect(res.stdout).toContain('--force');
    expect(res.stdout).toContain('m31a.tonmoyinfrastructure.org/install.sh');
  });
});

describe('install.ps1 and install.cmd static & security checks', () => {
  it('install.ps1 implements required parameters, TLS 1.2+, SHA-256, Zip Slip, and ARM64 rejection', () => {
    const ps1 = fs.readFileSync(INSTALL_PS1, 'utf8');
    expect(ps1).toContain('[string]$Version');
    expect(ps1).toContain('[string]$InstallDir');
    expect(ps1).toContain('[switch]$Yes');
    expect(ps1).toContain('[switch]$DryRun');
    expect(ps1).toContain('[switch]$Force');
    expect(ps1).toContain('SecurityProtocolType]::Tls12');
    expect(ps1).toContain('Get-FileHash -LiteralPath $FilePath -Algorithm SHA256');
    expect(ps1).toContain('SHA256SUMS.txt');
    expect(ps1).toContain('ZipFile]::OpenRead');
    expect(ps1).toContain('Windows ARM64 is not currently supported');
    expect(ps1).not.toMatch(/\b(Invoke-Expression|iex)\s+\$/i);
    expect(ps1).not.toContain('SkipCertificateCheck');
  });

  it('install.cmd uses CRLF, bootstraps install.ps1 securely, cleans up, and propagates exit codes', () => {
    const raw = fs.readFileSync(INSTALL_CMD, 'utf8');
    expect(raw.includes('\r\n')).toBe(true);
    expect(raw.startsWith('@echo off\r\n')).toBe(true);
    expect(raw).toContain('https://m31a.tonmoyinfrastructure.org/install.ps1');
    expect(raw).toContain('pwsh.exe');
    expect(raw).toContain('powershell.exe');
    expect(raw).toContain('--proto =https --tlsv1.2');
    expect(raw).toContain('"%M31A_TMP_PS1%"');
    expect(raw).toContain('del /f /q "%M31A_TMP_PS1%"');
    expect(raw).toContain('exit /b %M31A_EXIT_CODE%');
  });
});
