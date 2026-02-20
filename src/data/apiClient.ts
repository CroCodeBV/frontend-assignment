import type { Issue, CreateIssueData, UpdateIssueData } from "../types";
import { issues as seedIssues } from "./issues";

/**
 * Mock API Client
 *
 * Simulates API calls with realistic delays AND persistence.
 * Use this instead of importing issues.ts directly to simulate real-world async data fetching.
 *
 * This tests:
 * - Async/await or Promise handling
 * - Loading states
 * - Error handling
 * - State management (changes persist across requests)
 */

const API_DELAY = 800; // milliseconds - simulates network latency
const ERROR_RATE = 0; // 0 = no errors, 0.1 = 10% error rate (set to 0 for assignment)

/**
 * In-memory data store (simulates a real API database)
 * Starts with seed data but changes persist during the session
 */
let issues: Issue[] = structuredClone(seedIssues);

/**
 * Simulates network delay
 */
const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Simulates random API errors (if ERROR_RATE > 0)
 */
const maybeThrowError = (): void => {
  if (ERROR_RATE > 0 && Math.random() < ERROR_RATE) {
    throw new Error("Failed to fetch data. Please try again.");
  }
};

/**
 * Mock API Client
 */
export const apiClient = {
  /**
   * Fetch all issues
   * @returns {Promise<Issue[]>} Array of issue objects
   */
  async getIssues(): Promise<Issue[]> {
    await delay(API_DELAY);
    maybeThrowError();

    // Return a copy to prevent direct mutation of source data
    return structuredClone(issues);
  },

  /**
   * Fetch a single issue by ID
   * @param {number} id - Issue ID
   * @returns {Promise<Issue | null>} Issue object or null if not found
   */
  async getIssueById(id: number): Promise<Issue | null> {
    await delay(API_DELAY);
    maybeThrowError();

    const issue = issues.find((issue) => issue.id === id);
    return issue ? structuredClone(issue) : null;
  },

  /**
   * Create a new issue
   * In a real app, this would POST to an API
   *
   * @param {CreateIssueData} issueData - New issue data
   * @returns {Promise<Issue>} Created issue with generated ID
   */
  async createIssue(issueData: CreateIssueData): Promise<Issue> {
    await delay(API_DELAY);
    maybeThrowError();

    const newIssue: Issue = {
      id: Math.max(...issues.map((i) => i.id), 0) + 1,
      createdAt: new Date().toISOString(),
      status: "open",
      assignee: null,
      tags: [],
      ...issueData,
    };

    // Add to in-memory store
    issues.push(newIssue);

    return structuredClone(newIssue);
  },

  /**
   * Update an existing issue
   * In a real app, this would PUT/PATCH to an API
   *
   * @param {number} id - Issue ID
   * @param {UpdateIssueData} updates - Fields to update
   * @returns {Promise<Issue | null>} Updated issue or null if not found
   */
  async updateIssue(
    id: number,
    updates: UpdateIssueData,
  ): Promise<Issue | null> {
    await delay(API_DELAY);
    maybeThrowError();

    const index = issues.findIndex((issue) => issue.id === id);
    if (index === -1) return null;

    const updated: Issue = {
      ...issues[index],
      ...updates,
      id, // Ensure ID can't be changed
    };

    // Update in-memory store
    issues[index] = updated;

    return structuredClone(updated);
  },

  /**
   * Delete an issue
   * In a real app, this would DELETE to an API
   *
   * @param {number} id - Issue ID
   * @returns {Promise<boolean>} True if deleted, false if not found
   */
  async deleteIssue(id: number): Promise<boolean> {
    await delay(API_DELAY);
    maybeThrowError();

    const index = issues.findIndex((issue) => issue.id === id);
    if (index === -1) return false;

    // Remove from in-memory store
    issues.splice(index, 1);

    return true;
  },
};

/**
 * Configuration and utilities (optional - candidates can use for testing)
 */
export const apiConfig = {
  /**
   * Reset the in-memory store to original seed data
   * Useful for testing or resetting state
   */
  reset(): void {
    issues = structuredClone(seedIssues);
  },

  /**
   * Get the current state (for debugging)
   * @returns Current issues in the store
   */
  debugGetState(): Issue[] {
    return structuredClone(issues);
  },
};
