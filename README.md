# Divorce Navigator Workspace

This repo contains everything you need to run the Divorce Navigator prototype on iOS (or Android) using Expo.

## Structure

- `client/` – Expo Router app (TypeScript). Run all npm/expo commands from here.
- `client/app/` – Screens (including `login`, `(tabs)/index`, `(tabs)/contacts`, and `modal`).
- `client/context/` – Global context for auth + contact management.

## Setup

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt      # currently pip only, placeholder for future python deps
cd client
npm install            # first time
npx expo start --tunnel
```

1. Install Expo Go on your phone.
2. Scan the QR code printed in the terminal. Every file save hot-reloads instantly.
3. Log in with one of the access codes:
   - Admin: `ADMIN-ACCESS` (can add/edit contacts)
   - Participant: `USER-ACCESS` (read only)

## Deploying to a device

- **Development build**: `cd client && npx expo run:ios` (requires Xcode) to install directly on a connected iPhone.
- **Expo Go (remote)**: Keep `npx expo start --tunnel` running and share the QR/URL with anyone worldwide.
- **Production**: Use [EAS Build](https://docs.expo.dev/build/introduction/) and optional [EAS Update](https://docs.expo.dev/eas-update/introduction/) for OTA bundles.

## Helpful scripts

All commands run from `client/`.

| Script | Description |
| ------ | ----------- |
| `npm start` | Launch Expo dev server (QR for Expo Go). |
| `npm run ios` / `npm run android` | Shortcut to open simulator/emulator. |
| `npm run lint` | Expo lint. |
| `npm run reset-project` | Replace `app/` with a blank template (keep backups). |

## Support

Need help tweaking the flows, adding persistence, or wiring to a backend? Capture your request in an issue or ping your teammate—this workspace is already wired for fast live updates via Expo.
