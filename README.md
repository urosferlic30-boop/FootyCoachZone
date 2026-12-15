# FootyCoachZone
# ⚽ FootyCoachZone

**A mobile football team management application for coaches.**

FootyCoachZone is a mobile application designed to help football coaches organize their teams, manage players, create formations, plan tactics, and track match results throughout the season.

The application is built with **React Native, Expo, TypeScript, and SQLite**.

---

## 📱 Features

- **Player Management** – Add, edit, view, and delete players.
- **Team Formations** – Create football lineups using 4-4-2, 4-3-3, and 3-5-2 formations.
- **Tactics Planning** – Create, edit, and save tactical plans.
- **Match Management** – Record match dates, opponents, and results.
- **Match History** – Review previous matches and team performance.
- **Football Data API** – Retrieve competition and match information.
- **Weather API** – Check weather forecasts for match locations.
- **AI Tactical Assistant** – Generate tactical suggestions based on team information.
- **Offline Support** – Access locally stored team data without an internet connection.

## 🛠️ Technologies

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and Android builds |
| TypeScript | Type-safe programming |
| SQLite | Local database |
| Jest | Unit testing |
| React Native Testing Library | Component testing |
| ESLint | Code quality |
| Prettier | Code formatting |
| Git & GitHub | Version control |
| GitHub Actions | Continuous Integration |

## 🗄️ Database

The application uses SQLite for local data storage.

Main database tables:

- `players` – Player information.
- `lineups` – Saved team formations.
- `lineup_players` – Players assigned to lineup positions.
- `tactics` – Saved tactical plans.
- `matches` – Match information and results.
- `api_cache` – Cached football API responses.
- `weather_cache` – Cached weather information.

The database uses primary keys and foreign keys to maintain relationships between tables.

## 🌐 External APIs

### 1. football-data.org

Used to retrieve:
- Football competitions.
- Match schedules.
- Team information.
- Match results.

Website: https://www.football-data.org/

### 2. Open-Meteo

Used to retrieve:
- Weather forecasts.
- Temperature.
- Precipitation probability.
- Wind speed.

Website: https://open-meteo.com/

API responses are cached in the local SQLite database to reduce unnecessary requests and support offline access.

## 📂 Project Structure

```text
FootyCoachZone/
│
├── app/
│   ├── screens/
│   └── navigation/
│
├── src/
│   ├── components/
│   ├── features/
│   │   ├── players/
│   │   ├── lineups/
│   │   ├── tactics/
│   │   ├── matches/
│   │   ├── competitions/
│   │   ├── weather/
│   │   └── ai-assistant/
│   │
│   ├── database/
│   ├── repositories/
│   ├── services/
│   ├── types/
│   └── utils/
│
├── __tests__/
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── ARCHITECTURE.md
├── README.md
├── package.json
├── app.json
└── tsconfig.json
```

## 🚀 Installation

### Requirements

- Node.js
- npm
- Expo CLI / Expo tools
- Android phone or emulator
- Expo Go (for development)

### Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project folder:

```bash
cd FootyCoachZone
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npx expo start
```

5. Scan the QR code using Expo Go.

## 📦 Android Build

Expo Go is used only during development.

For standalone Android builds, the project uses EAS Build.

Install EAS CLI:

```bash
npm install -g eas-cli
```

Log in:

```bash
eas login
```

Create an Android APK:

```bash
eas build --platform android --profile preview
```

The generated APK can be installed and tested on a physical Android device.

## 🧪 Testing

The project uses Jest for unit testing and React Native Testing Library for component testing.

Run tests:

```bash
npm test
```

Run ESLint:

```bash
npm run lint
```

Check code formatting:

```bash
npm run format:check
```

Check TypeScript:

```bash
npm run typecheck
```

## 🔄 Git Workflow

The project uses Git and GitHub for version control.

Branches:

- `main` – Stable version.
- `develop` – Development branch.
- `feature/*` – New features.
- `fix/*` – Bug fixes.

Changes are developed in separate branches and merged through pull requests.

## ⚙️ Continuous Integration

GitHub Actions is used for Continuous Integration.

The CI workflow automatically checks:

- TypeScript errors.
- ESLint rules.
- Prettier formatting.
- Jest tests.

The workflow runs on pushes and pull requests to the main development branches.

## 🏗️ Architecture

The application follows a layered architecture:

- **UI Layer** – Screens and reusable components.
- **Feature Layer** – Application logic.
- **Repository Layer** – SQLite database operations.
- **Service Layer** – External API communication.
- **Database Layer** – Local data storage and migrations.

More information can be found in [`ARCHITECTURE.md`](ARCHITECTURE.md).

## 🔒 Security

- API credentials must not be committed to the GitHub repository.
- User-created team data is stored locally.
- External API responses are validated before being saved.
- AI-generated tactical suggestions must be reviewed by the coach.

## 🎯 Project Goals

The main goal of FootyCoachZone is to make football team management easier, faster, and more organized.

The application aims to replace paper notes with a simple digital solution that helps coaches prepare for matches and manage their teams.

## 👨‍💻 Author

**Uroš**

Project: FootyCoachZone

---

*FootyCoachZone – Plan your team. Prepare your tactics. Play your game.*
