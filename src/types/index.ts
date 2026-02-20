/**
 * Type definitions for the Issue Tracker application
 */

export type IssueStatus = "open" | "in-progress" | "closed";

export type IssuePriority = "low" | "medium" | "high" | "critical";

export interface Issue {
  id: number;
  title: string;
  description: string;
  status: IssueStatus;
  priority: IssuePriority;
  assignee: string | null;
  createdAt: string;
  tags: string[];
}

export interface CreateIssueData {
  title: string;
  description: string;
  priority: IssuePriority;
  assignee?: string | null;
  tags?: string[];
}

export interface UpdateIssueData {
  title?: string;
  description?: string;
  status?: IssueStatus;
  priority?: IssuePriority;
  assignee?: string | null;
  tags?: string[];
}
