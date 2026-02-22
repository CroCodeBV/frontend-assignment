# Solution Documentation

## Time Spent

Approximately 4 hours

## Approach

- **Vue 3** with Composition API (`<script setup>`) and **TypeScript** for type safety.
- **Vue Router** for navigation: list (`/`), detail (`/issues/:id`), and a catch-all 404 route.
- **Composables** for shared logic: `useIssues` (module-level singleton for list/filter/sort/CRUD) and `useIssueForm` (form state and validation).
- **Component structure**: `ui/` (Button, Select, SearchInput, badges, modal), `layout/` (AppHeader, FilterBar), `Issues/` (IssueCard, IssueDetail, IssueForm), and `pages/` for route-level views.
- **Tailwind CSS v4** for styling, with a custom theme and debounced search. Form create/edit and delete use the mock API client with loading and error handling.

## Trade-offs & Decisions

- **Singleton `useIssues`** — Refs live at module scope so list and detail pages share the same data; filters and list state persist across navigation.
- **Global IssueForm in App.vue** — Create/edit modal lives at the root and is opened via `provide('openEditForm')` from the detail page so one modal serves both list and detail.
- **No Pinia** — Shared state is small and contained in one composable; a store would be added if the app grew (e.g. user, settings).
- **Path alias `@`** — Used for cleaner imports; Vite and TypeScript are both configured for `@/`.

## If I Had More Time

- **TanStack Query (Vue Query)** — Use it for fetching and mutating issues (cache, loading/error, refetch, optimistic updates) instead of ad-hoc `fetchIssues` / `createIssue` in the composable.
- **Write more tests** — Add unit tests for composables (`useIssues`, `useIssueForm`), pages, and more UI components (SearchInput, TagList, ErrorBanner); add coverage reporting.
- **Add Storybook** — Document and develop UI components (Button, Select, SearchInput, badges, modal) in isolation with variants and states.
- **Styles** - Work more on Styles.

## How to Test

1. **Install and run:** `npm install` then `npm run dev`. Open `http://localhost:5173`.
2. **List:** See issues, use search (debounced), filter by status/priority/assignee/tag, sort by date or priority, clear filters.
3. **Detail:** Click an issue card → detail page; Back, Edit (opens form), Delete (with confirm), change status.
4. **Create/Edit:** Click “New Issue” or “Edit” → fill form (title/description required, min lengths) → Save; form closes and list/detail updates.
5. **404:** Visit e.g. `/unknown` → “Page not found” with link back to list.
6. **Lint/format:** `npm run lint`, `npm run format`, `npm run type-check`, `npm run test:run`.
