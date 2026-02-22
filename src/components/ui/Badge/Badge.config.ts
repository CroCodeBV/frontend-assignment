import type { IssueStatus, IssuePriority } from '@/types';

export type BadgeConfig = {
  label: string;
  pill: string;
  dot: string;
};

export const STATUS_CONFIG: Record<IssueStatus, BadgeConfig> = {
  open: {
    label: 'Open',
    pill: 'bg-mint/20 text-emerald-800 border-mint/40',
    dot: 'h-1.5 w-1.5 rounded-full bg-mint',
  },
  'in-progress': {
    label: 'In Progress',
    pill: 'bg-periwinkle/50 text-blue-800 border-periwinkle/40',
    dot: 'h-1.5 w-1.5 rounded-full bg-blue-500',
  },
  closed: {
    label: 'Closed',
    pill: 'bg-thistle/30 text-thistle border-thistle/50',
    dot: 'h-1.5 w-1.5 rounded-full bg-thistle',
  },
};

export const PRIORITY_CONFIG: Record<IssuePriority, BadgeConfig> = {
  critical: {
    label: 'Critical',
    pill: 'bg-blush/15 text-blush border-blush/30',
    dot: 'h-2 w-2 rounded-full bg-blush animate-pulse-dot',
  },
  high: {
    label: 'High',
    pill: 'bg-plum/20 text-fuchsia-900 border-plum/40',
    dot: 'h-2 w-2 rounded-full bg-plum',
  },
  medium: {
    label: 'Medium',
    pill: 'bg-amber-100/60 text-amber-800 border-amber-200',
    dot: 'h-2 w-2 rounded-full bg-amber-500',
  },
  low: {
    label: 'Low',
    pill: 'bg-gray-100 text-gray-500 border-gray-200',
    dot: 'h-2 w-2 rounded-full bg-gray-400',
  },
};
