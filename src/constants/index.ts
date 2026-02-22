import { SortField } from '@/composables/useIssues';
import type { IssuePriority, IssueStatus } from '@/types';

export const PRIORITY_OPTIONS: { value: IssuePriority; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'critical', label: 'Critical' },
];

export const PRIORITY_FILTER_OPTIONS: {
  value: IssuePriority | 'all';
  label: string;
}[] = [
  { value: 'all', label: 'all' },
  ...PRIORITY_OPTIONS.map((opt) => ({ value: opt.value, label: opt.label })),
];

export const SORT_FIELD_OPTIONS: { value: SortField; label: string }[] = [
  { value: 'createdAt', label: 'Date' },
  { value: 'priority', label: 'Priority' },
];

export const STATUS_OPTIONS: { value: IssueStatus; label: string }[] = [
  { value: 'open', label: 'Open' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'closed', label: 'Closed' },
];

export const STATUS_TABS: { value: IssueStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  ...STATUS_OPTIONS,
];

export const PRIORITY_BORDER_LEFT: Record<IssuePriority, string> = {
  critical: 'border-l-blush',
  high: 'border-l-plum',
  medium: 'border-l-thistle',
  low: 'border-l-mint',
};

export const PRIORITY_BORDER_TOP: Record<IssuePriority, string> = {
  critical: 'border-t-blush',
  high: 'border-t-plum',
  medium: 'border-t-thistle',
  low: 'border-t-mint',
};
