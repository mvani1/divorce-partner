# Divorce Navigator (Expo + React Native)

This workspace hosts the **Divorce Navigator** iOS experience. It is built with Expo Router so you can ship native-feeling flows to an iPhone quickly and see live updates the moment you edit files in this repo.

## Getting started

```bash
cd client
npm install
```

### Run locally with live reload

```bash
npm start
# or, to make an instant tunnel that any iPhone can reach:
npx expo start --tunnel
```

- Install the **Expo Go** app from the iOS App Store.
- Scan the QR code that appears in your terminal (press `s` if you need to show it again).  
  Expo will open Divorce Navigator on your phone and every file save in this repo will hot reload on the device.
- Shake your phone (or press `⌘ + d` in the iOS simulator) to open the Expo developer menu with debugging tools.

## Login & roles

| Role | Access code | Notes |
| ---- | ----------- | ----- |
| Admin | `ADMIN-ACCESS` | Can add new legal or therapy contacts from the Plan tab. |
| User | `USER-ACCESS` | Read-only access to the same roadmap and contacts. |

Use any display name you like on the login screen; share the user access code with attorneys or therapists so they can view the dashboard without editing powers.

### Ship the build to a specific iPhone

When you need a standalone build outside of Expo Go you can:

1. Install Xcode and run `npx expo run:ios` to create a local development build you can deploy directly to a plugged-in iPhone.
2. Or configure [EAS Build](https://docs.expo.dev/build/introduction/) for cloud signing and installs.

## Project layout

- `app/(tabs)/index.tsx` – Plan tab with progress tracking, action items, and support contacts.
- `app/(tabs)/explore.tsx` – Resources tab packed with legal + financial guidance and live update tips.
- `app/login.tsx` – Role-based login with access codes.
- `app/modal.tsx` – Support Hub modal that documents how to share live views safely.
- `components/*` – Theme-aware building blocks that automatically respect light/dark mode.
- `app.json` – Expo configuration (name, slug, icons, deep-link scheme, etc.).

## Helpful scripts

| Script | What it does |
| ------ | ------------ |
| `npm start` | Launches the Expo dev server (with QR code for Expo Go). |
| `npm run ios` | Opens the iOS simulator and runs the app there. |
| `npm run android` | Starts the Android emulator if you have one configured. |
| `npm run reset-project` | Resets the `app` directory back to a blank template. |
| `npm run lint` | Runs Expo’s ESLint config across the project. |

## Customizing the experience

- Update the content in `app/(tabs)/index.tsx` to reflect your actual case data.  
- Drop brand assets into `assets/images` and reference them inside the Parallax headers.
- Extend `components/ui/icon-symbol.tsx` if you need more SF Symbols → Material icon mappings.

The fastest workflow is to keep `npx expo start --tunnel` running, make edits in this repo, and watch your iPhone refresh instantly. That satisfies the “deploy to my iPhone directly and see live updates” requirement without waiting on App Store approvals while you iterate on sensitive divorce flows.
