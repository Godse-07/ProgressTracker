# ProgressTracker (LEVELUP)

A gamified personal dashboard to track daily prep, job applications, skills, and weekly review progress during a job-switch journey.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Status](https://img.shields.io/badge/Docs-Updated-success)

## Features

- **Dashboard overview** with streaks, readiness score, XP level, and activity heatmap
- **Daily task tracker** with status cycling, quick templates, notes, and daily scoring
- **Job pipeline board** with stages, company type filtering, and application analytics
- **Skill tracker** with self-ratings, targets, and radar visualizations
- **Motivational Questor** with daily/weekly quests, XP progression, and quote of the day
- **Weekly review journal** with mood tracking and auto-generated weekly stats
- **Analytics page** with trends for scores, applications, and skill progress
- **Local persistence** via browser `localStorage` (no backend required)

## Demo / Screenshots

Add screenshots/GIFs in this section for:
- Dashboard
- Daily Tasks
- Job Pipeline
- Skills + Analytics
- Questor + Weekly Review

Suggested path: `docs/screenshots/` (and link images here).

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS v4 + custom CSS |
| Charts | Recharts |
| Icons | lucide-react |
| State | React Context + `useReducer` |
| Persistence | Browser `localStorage` |

## Installation

### 1) Clone the repository

```bash
git clone https://github.com/Godse-07/ProgressTracker.git
cd ProgressTracker
```

### 2) Install dependencies

```bash
npm ci
```

### 3) Environment setup

No environment variables are required for the current version.

### 4) Run locally

```bash
npm run dev
```

Open the URL shown by Vite (typically `http://localhost:5173`).

## Usage

1. Start on **Dashboard** to view streak, readiness, XP, and daily momentum.
2. Go to **Daily Tasks** and log tasks for today; update task status as you progress.
3. Track applications in **Job Pipeline** and move cards through interview stages.
4. Update your skill ratings in **Skills** and monitor skill gaps.
5. Complete quests in **Questor** to earn XP and maintain motivation.
6. Reflect in **Weekly Review** and save insights for the next week.
7. Review trends in **Analytics** to measure consistency over time.

## Project Structure

```text
ProgressTracker/
├── public/                  # Static assets
├── src/
│   ├── components/
│   │   ├── layout/          # Sidebar, TopBar
│   │   └── ui/              # Confetti, Heatmap, ProgressRing
│   ├── data/
│   │   └── defaults.js      # Templates, quests, levels, default state
│   ├── hooks/
│   │   └── helpers.js       # Date/score/streak/xp helpers
│   ├── pages/               # Feature screens
│   ├── store/
│   │   └── AppContext.jsx   # Global state + reducer + localStorage sync
│   ├── App.jsx              # App shell and page routing
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── eslint.config.js
├── vite.config.js
└── package.json
```

## API / Commands

### NPM Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server |
| `npm run build` | Build production bundle |
| `npm run preview` | Preview built app locally |
| `npm run lint` | Run ESLint checks |

## Environment Variables

No `.env` variables are currently used by the app.

If needed in future, create `.env`:

```bash
cp .env.example .env
```

Example `.env.example`:

```env
# No variables required currently
```

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a branch: `git checkout -b feat/your-change`
3. Make your changes
4. Run checks:
   ```bash
   npm run build
   npm run lint
   ```
5. Commit and open a Pull Request

## Roadmap

- Add drag-and-drop movement for pipeline cards
- Add import/export for progress data
- Add user authentication + optional cloud sync
- Add reminders/notifications for daily and weekly goals
- Add test coverage (unit + UI)
- Improve accessibility and keyboard navigation

## License

No license file is currently present in this repository.  
If you plan to open-source this project broadly, add a `LICENSE` file (for example, MIT).
