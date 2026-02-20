import type { Issue } from "../types";

// Sample issues data for the assignment
// You may use this directly or modify it as needed for your implementation

export const issues: Issue[] = [
  {
    id: 1,
    title: "Login page is not responsive on mobile devices",
    description:
      "The login form breaks on screen sizes below 768px. The submit button is cut off and the form fields are not properly aligned.",
    status: "open",
    priority: "high",
    assignee: "Sarah Chen",
    createdAt: "2026-02-15T10:30:00Z",
    tags: ["bug", "ui", "mobile"],
  },
  {
    id: 2,
    title: "Add dark mode support",
    description:
      "Implement a dark mode theme that users can toggle. Should persist user preference across sessions.",
    status: "in-progress",
    priority: "medium",
    assignee: "Alex Rivera",
    createdAt: "2026-02-14T14:20:00Z",
    tags: ["feature", "ui"],
  },
  {
    id: 3,
    title: "API returns 500 error when fetching user profile",
    description:
      "When accessing /api/user/profile with invalid token, server returns 500 instead of 401. This should return proper error code.",
    status: "open",
    priority: "high",
    assignee: null,
    createdAt: "2026-02-16T09:15:00Z",
    tags: ["bug", "backend", "api"],
  },
  {
    id: 4,
    title: "Implement password reset flow",
    description:
      "Users need ability to reset forgotten passwords via email. Should include email verification and secure token generation.",
    status: "open",
    priority: "medium",
    assignee: "Jordan Lee",
    createdAt: "2026-02-13T16:45:00Z",
    tags: ["feature", "security"],
  },
  {
    id: 5,
    title: "Dashboard charts not loading",
    description:
      "The analytics dashboard shows loading spinner indefinitely. Console shows CORS error when fetching data from analytics endpoint.",
    status: "in-progress",
    priority: "critical",
    assignee: "Sarah Chen",
    createdAt: "2026-02-17T11:00:00Z",
    tags: ["bug", "dashboard", "critical"],
  },
  {
    id: 6,
    title: "Add unit tests for auth module",
    description:
      "The authentication module lacks test coverage. Need to add comprehensive unit tests for login, logout, and token refresh.",
    status: "open",
    priority: "low",
    assignee: null,
    createdAt: "2026-02-12T13:30:00Z",
    tags: ["testing", "technical-debt"],
  },
  {
    id: 7,
    title: "Performance optimization for large datasets",
    description:
      "The data table component becomes slow when rendering more than 1000 rows. Need to implement virtual scrolling or pagination.",
    status: "closed",
    priority: "medium",
    assignee: "Alex Rivera",
    createdAt: "2026-02-10T08:20:00Z",
    tags: ["performance", "optimization"],
  },
  {
    id: 8,
    title: "Update dependencies to latest versions",
    description:
      "Several npm packages are outdated and have security vulnerabilities. Run audit and update to latest stable versions.",
    status: "open",
    priority: "medium",
    assignee: null,
    createdAt: "2026-02-18T15:10:00Z",
    tags: ["maintenance", "security"],
  },
  {
    id: 9,
    title: "Add export to CSV functionality",
    description:
      "Users should be able to export their data to CSV format. Include proper formatting and handle special characters.",
    status: "open",
    priority: "low",
    assignee: "Jordan Lee",
    createdAt: "2026-02-11T10:00:00Z",
    tags: ["feature", "export"],
  },
  {
    id: 10,
    title: "Form validation messages are unclear",
    description:
      "Error messages on the registration form are too generic. Users don't understand what's wrong with their input.",
    status: "in-progress",
    priority: "medium",
    assignee: "Sarah Chen",
    createdAt: "2026-02-16T12:30:00Z",
    tags: ["bug", "ux", "forms"],
  },
  {
    id: 11,
    title: "Implement search functionality",
    description:
      "Add search bar to filter items by title and description. Should support partial matching and be case-insensitive.",
    status: "closed",
    priority: "high",
    assignee: "Alex Rivera",
    createdAt: "2026-02-09T14:00:00Z",
    tags: ["feature", "search"],
  },
  {
    id: 12,
    title: "Fix memory leak in WebSocket connection",
    description:
      "Memory usage grows continuously when WebSocket connection is active. Appears to be related to event listeners not being cleaned up.",
    status: "open",
    priority: "critical",
    assignee: null,
    createdAt: "2026-02-19T08:00:00Z",
    tags: ["bug", "performance", "websocket", "critical"],
  },
];
