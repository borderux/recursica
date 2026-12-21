---
"@recursica/adapter-common": patch
"@recursica/storybook-template": patch
---

Library builds no longer inline `import.meta.env` or any `VITE_*` value into `dist/`. Dev-only warnings are now gated by an inline `process.env.NODE_ENV !== "production"` check, so app bundlers remove them from production builds. Before, they could stay on in production when `NODE_ENV` wasn't defined.
