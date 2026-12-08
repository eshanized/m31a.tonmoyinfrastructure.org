## Description

A clear and concise description of the changes in this pull request.

## Type of Change

- [ ] Bug fix (non-breaking change which fixes an issue)
- [ ] New feature or page (non-breaking change which adds functionality)
- [ ] Extension catalogue submission or update (`public/extensions/registry.json`)
- [ ] Documentation update
- [ ] UI / Styling / Accessibility update
- [ ] CI / Build configuration

## Extension Catalogue Checklist (if modifying `public/extensions/registry.json`)

- [ ] Public Git repository includes a valid root `m31a-extension.json` and OSI-approved `LICENSE` file
- [ ] `m31a extensions validate <path>` and `m31a extensions install <url>` passed locally
- [ ] Capabilities (`hasSkills`, `hasMCP`, `hasAgents`, `hasHooks`, `hasCustomCommands`, `hasContext`, `hasPolicies`, `hasThemes`) and `stars`/`lastUpdated` reflect actual repository state
- [ ] Upstream copyright and attribution are preserved in `LICENSE` / `UPSTREAM.md` where applicable
- [ ] Related submission issue (if any): `#`

## Verification Checklist

- [ ] `pnpm validate:extensions` passes with zero errors
- [ ] `pnpm lint` passes with zero errors
- [ ] `pnpm test` passes with zero failures
- [ ] `NEXT_EXPORT=true pnpm build` succeeds locally
- [ ] Tested responsive design / `pnpm test:e2e` across desktop and mobile viewports when changing UI or registry routes
