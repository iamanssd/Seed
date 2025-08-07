# Seed

### Author: iamanssd

## Calendar Application.


### Electron / REACT / Vite


## Full Directory Tree:
```
my-electron-app/
├── apps/
│   ├── main/                             # Electron Main Process
│   │   ├── src/
│   │   │   ├── main.ts                   # Entry point for Electron
│   │   │   ├── preload.ts                # Preload script for secure API bridging
│   │   │   └── windows.ts                # Window creation logic
│   │   └── tsconfig.json                # TS config for main process
│   │
│   └── renderer/                         # React Frontend
│       ├── public/                      # Static assets (favicons, index.html)
│       ├── src/
│       │   ├── app/
│       │   │   ├── App.tsx
│       │   │   └── index.tsx            # React entry point
│       │   ├── components/              # Reusable UI components
│       │   ├── features/                # Feature-based structure
│       │   ├── hooks/                   # Custom hooks
│       │   ├── services/                # API or state managers
│       │   ├── types/                   # Global TypeScript types
│       │   └── utils/                   # Helper functions
│       ├── vite.config.ts               # Vite config for renderer
│       ├── tsconfig.json                # TS config for renderer
│       └── index.html                   # HTML template for Vite
│
├── dist/                                 # Production output
│   ├── main/                             # Compiled Electron code
│   └── renderer/                         # Vite build output
│
├── scripts/                              # Build/deploy helpers
│   └── build-electron.ts (optional)     # e.g., bundling or packaging script
│
├── node_modules/                         # Installed dependencies (root)
│
├── .gitignore
├── package.json                          # Root: contains scripts & deps
├── tsconfig.base.json                    # Shared TS config across all apps
├── README.md
```
