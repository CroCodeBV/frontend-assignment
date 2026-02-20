# Frontend Engineering Assignment

## 📋 Overview

Welcome! This is a take-home assignment designed to assess your frontend development skills using **Vue 3** and **Tailwind CSS**. You'll be building an issue tracker interface.

**Estimated time:** 1-4 hours (please don't spend more than 4 hours)

## 🎯 The Task

Build an **Issue Tracker** application with the following features:

### Required Features

1. **Issue List View**
   - Display all issues using the provided API client (`src/data/apiClient.ts`)
   - Show key information for each issue (title, status, priority, assignee, tags)
   - Make it visually clear which issues are critical or high priority
   - Handle loading state while data is being fetched

2. **Filtering & Search**
   - Filter issues by status (open, in-progress, closed)
   - Filter by priority level
   - Search issues by title or description
   - Multiple filters should work together

3. **Sorting**
   - Sort by creation date
   - Sort by priority
   - Toggle between ascending/descending order

4. **Issue Details**
   - Click on an issue to view full details
   - Display all available information including the full description
   - Provide a way to navigate back to the list

5. **Responsive Design**
   - Must work well on mobile, tablet, and desktop
   - Use Tailwind CSS for all styling

### Bonus (Optional)

- Create a new issue form with validation
- Edit existing issues
- Filter by assignee or tags
- Add animations/transitions
- Any other features you think would enhance the UX

## 🛠 Technical Requirements

- **Vue 3** with Composition API (script setup)
- **TypeScript** - Properly typed components and functions
- **Tailwind CSS** for styling (already configured)
- Clean, readable code with good component structure
- Proper state management (choose your approach)
- No external UI libraries (build components yourself)

## 📏 Rules & Guidelines

### What You CAN Do

✅ Use AI tools (GitHub Copilot, ChatGPT, etc.) to help you code  
✅ Search documentation and Stack Overflow  
✅ Install additional npm packages if you have good reason  
✅ Modify the provided data structure if needed  
✅ Make reasonable assumptions when requirements are unclear  
✅ Add comments to explain your decisions

### What You Should NOT Do

❌ Spend more than 4 hours on this  
❌ Use pre-built component libraries (Vuetify, PrimeVue, etc.)  
❌ Copy-paste large blocks of code without understanding them  
❌ Ignore edge cases and error handling

### Important Notes

- **Code quality matters** - We care about how you structure and organize your code
- **Decision making matters** - Document your choices when there are trade-offs
- **Attention to detail matters** - Handle edge cases and think about user experience
- **If you use AI** - Make sure you review and understand the generated code, test it properly, and refactor if needed

## 🚀 Getting Started

```bash
# Install dependencies (already done if you see this file)
npm install

# Start development server
npm run dev

# Type check (optional but recommended)
npm run type-check

# Build for production (runs type check first)
npm run build
```

The app will run at `http://localhost:5173`

## 📦 Project Structure

```PlainText
src/
├── data/
│   ├── issues.ts          # Sample data (12 issues)
│   └── apiClient.ts       # Mock API client (use this to fetch data)
├── types/
│   └── index.ts           # TypeScript type definitions
├── App.vue                # Main app component (starter code provided)
├── main.ts
├── env.d.ts               # Vite environment types
└── style.css              # Tailwind imports
```

You're free to organize your components however you see fit.

### 💡 Using the API Client

Use the mock API client to fetch data (simulates real async behavior):

```typescript
import { apiClient } from "./data/apiClient";
import type { Issue } from "./types";

// Fetch all issues
const issues: Issue[] = await apiClient.getIssues();

// Fetch single issue
const issue: Issue | null = await apiClient.getIssueById(1);

// Create new issue (bonus feature)
const newIssue = await apiClient.createIssue({
  title: "New issue",
  description: "Description here",
  priority: "medium",
});

// Update issue (bonus feature)
const updated = await apiClient.updateIssue(1, { status: "closed" });

// Delete issue (bonus feature)
const deleted = await apiClient.deleteIssue(1);
```

The API client includes:

- Simulated network delay (~800ms) - implement loading states!
- **State persistence** - Changes persist during your session (create/update/delete work like a real API)
- Error handling simulation (currently disabled)

## 📝 What to Submit

1. **Your code** - Push to the repository or zip the project folder
2. **SOLUTION.md** - A brief write-up (see below)

### SOLUTION.md Template

Create a `SOLUTION.md` file with:

```markdown
# Solution Documentation

## Time Spent

Approximately X hours

## Approach

Brief description of your approach and architecture decisions

## Trade-offs & Decisions

- Decision 1: Why you chose X over Y
- Decision 2: ...

## If I Had More Time

What would you improve or add?

## Known Issues

Any bugs or limitations?

## How to Test

Steps to test the main features
```

## ❓ Questions?

If anything is unclear:

1. Make a reasonable assumption
2. Document it in your SOLUTION.md
3. Proceed with implementation

This is intentional - we want to see how you handle ambiguity.

## 🎨 Design Requirements

You must use the **provided color palette** for your design:

- **Periwinkle** - `#C9DDFF`
- **Plum** - `#ECB0E1`
- **Blush Rose** - `#DE6C83`
- **Thistle** - `#C1AAC0`
- **Tropical Mint** - `#2CF6B3`

These colors are pre-configured in `src/style.css` using Tailwind CSS v4's `@theme` directive and can be used like:

```html
<div class="bg-periwinkle text-blush border-mint">
  <!-- Uses the custom colors -->
</div>
```

Create an **appealing, cohesive design** using these colors. There's no mockup because we want to see your design decisions. Focus on:

- Clear visual hierarchy
- Good use of spacing and typography
- Thoughtful use of the color palette
- Intuitive interactions
- Accessible, professional UI

### 💡 A Note on Design

We picked these playful colors intentionally—they're a fun departure from our usual serious medical business aesthetic! **Have fun with the design.** Get creative, experiment with the palette, and make something you'd be proud to show off.

Feel free to use your completed project as a **portfolio piece on your GitHub** or personal site. It's yours to keep!

---

**Good luck! We're excited to see what you build.** 🚀
