# Chronicle for iPhone

React Native / Expo app with per-period colour and pattern tiles, bundled Cairo artwork, Journey / Explore / Journal tabs, six-stage decision episode, budget allocation, quiz feedback, historical debrief, three city stories and local saved progress. No accounts, tracking, external API keys or signup backend are required. Only reading-source links need internet access.

## Run on a physical iPhone

1. Install dependencies with `npm install`.
2. Run `npx expo start` from this directory.
3. Follow Expo's device instructions and open the project with a compatible Expo Go version. Keep the computer and phone on the same network. Expo may require both clients to use the same Expo account.

See https://docs.expo.dev/get-started/start-developing/ for current device setup and https://expo.dev/go for SDK compatibility.

## App builds

This is an app source project, not a signed IPA or App Store submission. `npx expo export --platform ios` validates and exports the JavaScript/assets; it does not produce an installable iPhone binary. A development or distribution build requires Apple signing and either a Mac/Xcode setup or a configured Expo EAS build account. The bundle identifier is a placeholder and must be changed to one you control before signing. No developer account or paid build has been created.

## Verification

`npx tsc --noEmit` checks TypeScript. `npx expo export --platform ios` checks iOS asset bundling. Actual iPhone/simulator appearance, accessibility, persistence and gestures still require device testing.

## Episode content

All episode text, numbers and sources live in `content/`, not in `App.tsx`. `content/types.ts` describes the format, and each episode has its own file, such as `content/cairo969.ts`. On the Journey tab, players first choose a period (an empire), then one of its cases. The periods are listed in `content/index.ts` as `empires`, in historical order; each case is numbered within its own period only. To write a new case, copy an episode file, edit the text, and add it to its period's `episodes` list. A period with no episodes shows as "coming soon". Each case keeps its own saved progress. Every case uses the same seven screens: intro, perspectives, budget, recommendation, imagined outcome, history quiz and debrief.

Current periods: Umayyad (four draft cases: Dome of the Rock 691, the coinage reform 696–699, Arabic for government records c. 700, and the Great Mosque of Damascus 706), Abbasid (Baghdad 762, draft), Fatimid (Cairo 969). Seljuk, Ayyubid, Mamluk and Ottoman are listed as coming soon. Each period has a palette and a decorative geometric pattern (`palette` in `content/index.ts`). A case without its own artwork shows its period's patterned tile; only Cairo has artwork so far. Add `art` to a case file when real artwork of that place exists.

## Content limits

Uses the existing generated concept artwork with cross-fade scene transitions, rather than full character video. Cairo's dates and broad context cite Egypt's Ministry of Tourism and Antiquities, the Ashmolean Museum and The Metropolitan Museum of Art. Adviser roles, budgets and consequences are fictional. Arabic primary-source research and specialist review remain needed.

## GitHub Pages preview

Published app: https://eldar0904.github.io/chronicle-history/

Run npm run build:web to export the browser version and prepare its PWA manifest and offline cache. The GitHub Actions Pages workflow publishes main automatically. On iPhone, open the site in Safari, use Share, then Add to Home Screen. The initial visit requires internet; offline use is available once all assets finish caching. Progress is stored in this browser, separately from the native Expo app. This is a browser preview, not a signed native app.

