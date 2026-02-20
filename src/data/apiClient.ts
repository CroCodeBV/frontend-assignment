import type { Issue, CreateIssueData, UpdateIssueData } from "../types";
import { issues } from "./issues";

/**
 * Mock API Client
 *
 * Simulates API calls with realistic delays.
 * Use this instead of importing issues.ts directly to simulate real-world async data fetching.
 *
 * This tests:
 * - Async/await or Promise handling
 * - Loading states
 * - Error handling
 */

const API_DELAY = 800; // milliseconds - simulates network latency
const ERROR_RATE = 0; // 0 = no errors, 0.1 = 10% error rate (set to 0 for assignment)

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
   * Create a new issue (mock - doesn't actually persist)
   * In a real app, this would POST to an API
   *
   * @param {CreateIssueData} issueData - New issue data
   * @returns {Promise<Issue>} Created issue with generated ID
   */
  async createIssue(issueData: CreateIssueData): Promise<Issue> {
    await delay(API_DELAY);
    maybeThrowError();

    const newIssue: Issue = {
      id: Math.max(...issues.map((i) => i.id)) + 1,
      createdAt: new Date().toISOString(),
      status: "open",
      assignee: null,
      tags: [],
      ...issueData,
    };

    return structuredClone(newIssue);
  },

  /**
   * Update an existing issue (mock - doesn't actually persist)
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

    const issue = issues.find((issue) => issue.id === id);
    if (!issue) return null;

    const updated: Issue = {
      ...issue,
      ...updates,
      id, // Ensure ID can't be changed
    };

    return structuredClone(updated);
  },
};

/**
 * Configuration (optional - candidates can adjust if they want to test error states)
 */
export const apiConfig = {
  /**
   * Set the simulated API delay
   * @param {number} ms - Delay in milliseconds
   */
  setDelay(ms: number): void {
    // This is just for demonstration - doesn't actually change API_DELAY
    console.log(`API delay would be set to ${ms}ms (not implemented in mock)`);
  },
};
