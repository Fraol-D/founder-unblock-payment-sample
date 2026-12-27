# Payment Sample

Sample demo for the Founder Unblock Sprint. This repository contains a deliberately planted bug. It is not client work.

## Overview

This is a small Next.js checkout demo. Payments are mocked and no real keys are used.

- The `main` branch represents the broken state.
- The fix is in an open pull request.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser and follow the link to `/checkout`, or send a `POST` request to `/api/pay`.

## Verification

```bash
npm run lint
npx tsc --noEmit
npm test
npm run build
```

On `main`, `npm test` is expected to fail until the fix in the open pull request is applied.
