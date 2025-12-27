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
- `app/(tabs)/questions.tsx` – Dedicated “Questions” tab with the AI copilot chat.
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

## Country-aware guidance

- The app reads your device region via `expo-localization` and, if you grant permission, refines to your nearest state/province using `expo-location`.
- Update or extend the `COUNTRY_DATA` map in `context/app-context.tsx` (and its `states` overrides) to support new countries or more granular jurisdictions.
- Every dataset can include explainer links so admins always see rules that match their jurisdiction.

## AI copilot

- The Questions tab ships with an “Ask Divorce Navigator Copilot” card powered by OpenAI’s Chat Completions API.
- Provide your API key via `EXPO_PUBLIC_OPENAI_API_KEY` (e.g., `EXPO_PUBLIC_OPENAI_API_KEY=sk-... npm start` or add it to an `.env` consumed by Expo).
- Optional: set `EXPO_PUBLIC_SUPPORT_PHONE` and/or `EXPO_PUBLIC_SUPPORT_EMAIL` so the chatbot can route unhappy users to a live agent automatically.
- The assistant tailors responses using the detected jurisdiction’s regulation summary; no key means the card shows a helpful warning instead.

## Customizing the experience

- Update the content in `app/(tabs)/index.tsx` to reflect your actual case data.  
- Drop brand assets into `assets/images` and reference them inside the Parallax headers.
- Extend `components/ui/icon-symbol.tsx` if you need more SF Symbols → Material icon mappings.

The fastest workflow is to keep `npx expo start --tunnel` running, make edits in this repo, and watch your iPhone refresh instantly. That satisfies the “deploy to my iPhone directly and see live updates” requirement without waiting on App Store approvals while you iterate on sensitive divorce flows.
