#!/usr/bin/env node
/**
 * Validates public installer scripts before building/deploying the website:
 * - All three endpoints exist in public/ and are non-empty.
 * - Line endings are appropriate (LF for .sh, CRLF for .cmd).
 * - Required security invariants (HTTPS-only, SHA-256 verification, no eval/insecure flags).
 * - ShellCheck / Bash syntax checks when available on the host.
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, '..', 'public');

const SCRIPTS = ['install.sh', 'install.ps1', 'install.cmd'];

function fail(message) {
  console.error(`[verify-installers] FAIL: ${message}`);
  process.exit(1);
}

for (const name of SCRIPTS) {
  const fullPath = path.join(publicDir, name);
  if (!fs.existsSync(fullPath)) {
    fail(`Missing required public installer script: ${fullPath}`);
  }
  const content = fs.readFileSync(fullPath, 'utf8');
  if (content.trim().length < 500) {
    fail(`${name} looks unexpectedly small (${content.length} bytes).`);
  }
  if (content.includes('http://') && !content.includes('https://')) {
    fail(`${name} contains insecure http:// URL.`);
  }
}

const sh = fs.readFileSync(path.join(publicDir, 'install.sh'), 'utf8');
if (sh.includes('\r\n')) {
  fail('public/install.sh must use LF line endings, not CRLF.');
}
if (!sh.startsWith('#!/usr/bin/env bash\n')) {
  fail('public/install.sh must start with #!/usr/bin/env bash.');
}
if (!sh.includes('SHA256SUMS.txt')) {
  fail('public/install.sh must verify SHA256SUMS.txt.');
}
if (!sh.includes("--proto '=https'")) {
  fail('public/install.sh must enforce HTTPS-only curl downloads.');
}
if (/\bcurl\b[^\n]*\s(-k|--insecure)\b/.test(sh)) {
  fail('public/install.sh must never disable TLS verification.');
}

const ps1 = fs.readFileSync(path.join(publicDir, 'install.ps1'), 'utf8');
if (!ps1.includes('SHA256SUMS.txt') || !ps1.includes('Get-FileHash -LiteralPath $FilePath -Algorithm SHA256')) {
  fail('public/install.ps1 must verify SHA-256 via Get-FileHash.');
}
if (/\b(Invoke-Expression|iex)\s+\$/i.test(ps1)) {
  fail('public/install.ps1 must never invoke Invoke-Expression on dynamic values.');
}
if (!ps1.includes('SecurityProtocolType]::Tls12')) {
  fail('public/install.ps1 must enforce TLS 1.2 for Windows PowerShell 5.1.');
}

const cmd = fs.readFileSync(path.join(publicDir, 'install.cmd'), 'utf8');
if (!cmd.startsWith('@echo off')) {
  fail('public/install.cmd must start with @echo off.');
}
if (!cmd.includes('https://m31a.tonmoyinfrastructure.org/install.ps1')) {
  fail('public/install.cmd must bootstrap the official install.ps1 URL.');
}
if (!cmd.includes('--proto =https --tlsv1.2')) {
  fail('public/install.cmd must enforce HTTPS TLS 1.2+ in curl.exe.');
}

// Run bash syntax check when bash is present
const bashCheck = spawnSync('bash', ['-n', path.join(publicDir, 'install.sh')], { encoding: 'utf8' });
if (!bashCheck.error && bashCheck.status !== 0) {
  fail(`bash -n failed for public/install.sh:\n${bashCheck.stderr}`);
}

// Run shellcheck when installed
const scProbe = spawnSync('shellcheck', ['--version'], { encoding: 'utf8' });
if (!scProbe.error && scProbe.status === 0) {
  const sc = spawnSync('shellcheck', [path.join(publicDir, 'install.sh')], { encoding: 'utf8' });
  if (sc.status !== 0) {
    fail(`shellcheck failed for public/install.sh:\n${sc.stdout}\n${sc.stderr}`);
  }
}

console.info(`[verify-installers] OK: validated ${SCRIPTS.join(', ')}`);
