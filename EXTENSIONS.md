# M31A Extension Catalogue Contribution Guide

The official M31A Extension Catalogue is powered by a single authoritative registry file:

- Repository path: `public/extensions/registry.json`
- Public URL: `https://m31a.tonmoyinfrastructure.org/extensions/registry.json`

Both the M31A website (`/extensions`) and the M31A CLI (`/extensions explore`) consume this file directly.

## Extension Requirements

To be eligible for listing in the official catalogue, an extension must:

1. **Include a valid `m31a-extension.json` manifest** at the repository root with required `name` (alphanumeric + dashes) and `version` (semver).
2. **Pass local M31A validation**:
   ```bash
   m31a extensions validate /path/to/your-extension
   ```
3. **Provide an OSI-approved license** in the repository and declare `licenseKey` (for example, `mit` or `apache-2.0`).
4. **Live in a public Git repository** installable via `m31a extensions install <repository-url>`.
5. **Declare accurate capabilities** (`hasMCP`, `hasContext`, `hasHooks`, `hasSkills`, `hasCustomCommands`, and optional `hasAgents`, `hasPolicies`, `hasThemes`) matching the actual repository contents.
6. **Specify compatibility** if the extension targets a specific M31A release range.

## Registry Entry Schema

`public/extensions/registry.json` is a JSON array of objects compatible with M31A's `RegistryExtension` contract:

### Required fields

| Field | Type | Description |
| --- | --- | --- |
| `id` | `string` | Unique identifier (for example `owner/repo` or slug). |
| `rank` | `number` | Non-negative ordering rank. |
| `url` | `string` | Public Git repository URL (`https://...`). |
| `fullName` | `string` | Repository `owner/name`. |
| `repoDescription` | `string` | Repository summary (can be empty string). |
| `stars` | `number` | Non-negative integer (real repository metric, never fabricated). |
| `lastUpdated` | `string` | ISO-8601 date or `YYYY-MM-DD` timestamp. |
| `extensionName` | `string` | Manifest `name`. |
| `extensionVersion` | `string` | Semver version string. |
| `extensionDescription` | `string` | Concise extension summary. |
| `avatarUrl` | `string` | Publisher avatar URL or empty string. |
| `hasMCP` | `boolean` | Declares `mcpServers` in `m31a-extension.json`. |
| `hasContext` | `boolean` | Declares `contextFileName` / `M31A.md`. |
| `hasHooks` | `boolean` | Provides `hooks/hooks.json`. |
| `hasSkills` | `boolean` | Provides `skills/*/SKILL.md`. |
| `hasCustomCommands` | `boolean` | Provides `commands/*.toml`. |
| `licenseKey` | `string` | SPDX / GitHub license key (e.g. `mit`, `apache-2.0`). |

### Optional website & extended capability fields

`slug`, `author`, `authorUrl`, `homepage`, `documentation`, `repository`, `tags`, `categories`, `featured`, `maintenance` (`"official"` or `"community"`), `compatibility`, `license`, `hasAgents`, `hasPolicies`, `hasThemes`, `configuration` (string or array), `envVars` (`[{ name, description, required, sensitive }]`).

## Submitting, Updating, or Removing an Entry

1. **Pull Request (recommended)**:
   - Fork `https://github.com/eshanized/m31a.tonmoyinfrastructure.org`.
   - Add or update your entry in `public/extensions/registry.json`.
   - Run validation and tests locally:
     ```bash
     pnpm validate:extensions
     pnpm test
     pnpm build
     ```
   - Open a pull request describing the extension, its repository URL, and its capabilities.
2. **GitHub Issue Forms**:
   - Submit a new extension using the [Submit Extension to Catalogue](https://github.com/eshanized/m31a.tonmoyinfrastructure.org/issues/new?template=extension_submission.yml) form.
   - Request a version update, metadata correction, or removal using the [Update or Remove Listed Extension](https://github.com/eshanized/m31a.tonmoyinfrastructure.org/issues/new?template=extension_update_removal.yml) form.

## Maintenance Tiers & Security Notice

- **M31A Official (`"official"`)**: Maintained directly in M31A project repositories.
- **Community (`"community"`)**: Maintained by independent third-party authors.
- **Catalogue-validated metadata**: Automated checks validate JSON structure, required fields, unique IDs/slugs, URLs, semver, and capability fields. **Catalogue listing does not constitute a security audit or endorsement.** M31A enforces workspace trust, interactive installation consent, and `security.allowedExtensions` / `security.blockGitExtensions` policies locally.
