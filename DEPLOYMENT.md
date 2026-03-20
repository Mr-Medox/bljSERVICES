# Deployment Guide for Hostinger

## Changes Made

1. **Fixed ESLint version conflict**: Upgraded `eslint` from `^8` to `^9` to match `eslint-config-next@16.1.6` requirements
2. **Moved build dependencies**: Moved `tailwindcss` and `postcss` from devDependencies to dependencies (required during build on Hostinger)

## Deployment Steps

1. **Clean install locally** (optional, to verify):
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npm run build
   ```

2. **Commit and push changes**:
   ```bash
   git add package.json
   git commit -m "Fix dependency conflicts for deployment"
   git push
   ```

3. **On Hostinger**, the build should now succeed with the updated dependencies.

## If Issues Persist

If you still encounter issues, you can add this to your build script in Hostinger's deployment settings:
```bash
npm ci --legacy-peer-deps && npm run build
```

Or update the build script in package.json:
```json
"build": "next build"
```
(Remove the `--webpack` flag if not needed)
