import { ref, computed } from 'vue';
import { apiClient } from '@/data/apiClient';
import type {
  Issue,
  IssueStatus,
  IssuePriority,
  CreateIssueData,
  UpdateIssueData,
} from '@/types';

export type SortField = 'createdAt' | 'priority';
export type SortOrder = 'asc' | 'desc';

const PRIORITY_WEIGHT: Record<IssuePriority, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
};

const issues = ref<Issue[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);

const searchQuery = ref('');
const statusFilter = ref<IssueStatus | 'all'>('all');
const priorityFilter = ref<IssuePriority | 'all'>('all');
const assigneeFilter = ref<string>('all');
const tagFilter = ref<string>('all');

const sortField = ref<SortField>('createdAt');
const sortOrder = ref<SortOrder>('desc');

const uniqueAssignees = computed(() => {
  const names = issues.value
    .map((i) => i.assignee)
    .filter((name): name is string => name !== null);
  return [...new Set(names)].sort();
});

const uniqueTags = computed(() => {
  const tags = issues.value.flatMap((i) => i.tags);
  return [...new Set(tags)].sort();
});

const statusCounts = computed(() => {
  const counts: Record<string, number> = {
    open: 0,
    'in-progress': 0,
    closed: 0,
  };
  for (const issue of issues.value) {
    counts[issue.status]++;
  }
  return counts;
});

const filteredIssues = computed(() => {
  let result = [...issues.value];

  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase().trim();
    result = result.filter(
      (issue) =>
        issue.title.toLowerCase().includes(q) ||
        issue.description.toLowerCase().includes(q)
    );
  }

  if (statusFilter.value !== 'all') {
    result = result.filter((issue) => issue.status === statusFilter.value);
  }

  if (priorityFilter.value !== 'all') {
    result = result.filter((issue) => issue.priority === priorityFilter.value);
  }

  if (assigneeFilter.value !== 'all') {
    if (assigneeFilter.value === 'unassigned') {
      result = result.filter((issue) => issue.assignee === null);
    } else {
      result = result.filter(
        (issue) => issue.assignee === assigneeFilter.value
      );
    }
  }

  if (tagFilter.value !== 'all') {
    result = result.filter((issue) => issue.tags.includes(tagFilter.value));
  }

  result.sort((a, b) => {
    const cmp =
      sortField.value === 'createdAt'
        ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        : PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority];
    return sortOrder.value === 'asc' ? cmp : -cmp;
  });

  return result;
});

const activeFilterCount = computed(() => {
  let count = 0;
  if (searchQuery.value.trim()) count++;
  if (statusFilter.value !== 'all') count++;
  if (priorityFilter.value !== 'all') count++;
  if (assigneeFilter.value !== 'all') count++;
  if (tagFilter.value !== 'all') count++;
  return count;
});

const fetchIssues = async () => {
  loading.value = true;
  error.value = null;
  try {
    issues.value = await apiClient.getIssues();
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to load issues';
  } finally {
    loading.value = false;
  }
};

const createIssue = async (data: CreateIssueData): Promise<Issue | null> => {
  error.value = null;
  try {
    const created = await apiClient.createIssue(data);
    issues.value = [...issues.value, created];
    return created;
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to create issue';
    return null;
  }
};

const updateIssue = async (
  id: number,
  data: UpdateIssueData
): Promise<Issue | null> => {
  error.value = null;
  try {
    const updated = await apiClient.updateIssue(id, data);
    if (updated) {
      const idx = issues.value.findIndex((i) => i.id === id);
      if (idx !== -1) {
        issues.value = [
          ...issues.value.slice(0, idx),
          updated,
          ...issues.value.slice(idx + 1),
        ];
      }
    }
    return updated;
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to update issue';
    return null;
  }
};

const deleteIssue = async (id: number): Promise<boolean> => {
  error.value = null;
  try {
    const success = await apiClient.deleteIssue(id);
    if (success) {
      issues.value = issues.value.filter((i) => i.id !== id);
    }
    return success;
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Failed to delete issue';
    return false;
  }
};

const toggleSortOrder = () => {
  sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc';
};

const clearFilters = () => {
  searchQuery.value = '';
  statusFilter.value = 'all';
  priorityFilter.value = 'all';
  assigneeFilter.value = 'all';
  tagFilter.value = 'all';
};

export const useIssues = () => ({
  issues,
  loading,
  error,
  searchQuery,
  statusFilter,
  priorityFilter,
  assigneeFilter,
  tagFilter,
  sortField,
  sortOrder,
  uniqueAssignees,
  uniqueTags,
  filteredIssues,
  activeFilterCount,
  statusCounts,
  fetchIssues,
  createIssue,
  updateIssue,
  deleteIssue,
  toggleSortOrder,
  clearFilters,
});
