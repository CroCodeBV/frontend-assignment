# Copilot Instructions for Frontend Assignment

## Project Setup Complete ✓

This workspace contains a Vue 3 + TypeScript + Tailwind CSS take-home assignment for frontend engineer candidates.

### Setup Summary
- [x] Vue 3 project scaffolded with Vite
- [x] TypeScript configured with strict mode
- [x] Tailwind CSS (v4 latest) configured
- [x] Sample data provided (`src/data/issues.ts`)
- [x] Type definitions created (`src/types/index.ts`)
- [x] Starter code in `App.vue`
- [x] Assignment instructions in README.md
- [x] Build and dev server tested and working

### Running the Project
```bash
npm install
npm run dev        # Dev server at http://localhost:5173
npm run type-check # TypeScript type checking
npm run build      # Production build with type checking
```

### Project Structure
```
.
├── src/
│   ├── data/
│   │   ├── issues.ts           # Sample data for candidates
│   │   └── apiClient.ts        # Mock API client with types
│   ├── types/
│   │   └── index.ts            # TypeScript type definitions
│   ├── components/             # Empty (candidates build here)
│   ├── App.vue                 # Starter template
│   ├── main.ts
│   ├── env.d.ts
│   └── style.css               # Tailwind imports
├── .github/
│   └── copilot-instructions.md # This file
├── README.md                   # Assignment instructions (candidate-facing)
├── EVALUATION_CRITERIA.md      # Internal evaluation guide (gitignored)
├── tsconfig.json               # TypeScript config
└── ...
```

### For Hiring Team
- See `EVALUATION_CRITERIA.md` for complete documentation and evaluation guide (gitignored)
- Assignment is 1-4 hours, tests decision making and code scrutiny
- Candidates are allowed to use AI tools
- TypeScript strict mode is enabled

### Key Development Guidelines
- Use Vue 3 Composition API (`<script setup lang="ts">`)
- Use TypeScript with proper typing (no excessive `any` usage)
- Use Tailwind CSS for all styling
- No external component libraries
- Focus on code quality and edge cases

