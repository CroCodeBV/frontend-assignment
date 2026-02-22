import { ref, computed, watch, type Ref } from 'vue';
import type {
  Issue,
  IssuePriority,
  CreateIssueData,
  UpdateIssueData,
} from '@/types';

export const useIssueForm = (issueRef: Ref<Issue | null | undefined>) => {
  const title = ref('');
  const description = ref('');
  const priority = ref<IssuePriority>('medium');
  const assignee = ref('');
  const tagsInput = ref('');
  const errors = ref<Record<string, string>>({});
  const submitting = ref(false);

  const isEditing = computed(() => !!issueRef.value);

  watch(
    issueRef,
    (issue: Issue | null | undefined) => {
      if (!issue) return;
      title.value = issue.title;
      description.value = issue.description;
      priority.value = issue.priority;
      assignee.value = issue.assignee ?? '';
      tagsInput.value = issue.tags.join(', ');
    },
    { immediate: true }
  );

  const validate = (): boolean => {
    const next: Record<string, string> = {};

    if (!title.value.trim()) {
      next.title = 'Title is required';
    } else if (title.value.trim().length < 3) {
      next.title = 'Title must be at least 3 characters';
    }

    if (!description.value.trim()) {
      next.description = 'Description is required';
    } else if (description.value.trim().length < 10) {
      next.description = 'Description must be at least 10 characters';
    }

    errors.value = next;
    return Object.keys(next).length === 0;
  };

  const parseTags = (input: string): string[] =>
    input
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);

  const clearError = (field: string) => {
    errors.value[field] = '';
  };

  const buildPayload = (): CreateIssueData | UpdateIssueData => ({
    title: title.value.trim(),
    description: description.value.trim(),
    priority: priority.value,
    assignee: assignee.value.trim() || null,
    tags: parseTags(tagsInput.value),
  });

  const handleSubmit = (): (CreateIssueData | UpdateIssueData) | null => {
    if (!validate()) return null;
    submitting.value = true;
    return buildPayload();
  };

  return {
    title,
    description,
    priority,
    assignee,
    tagsInput,
    errors,
    submitting,
    isEditing,
    clearError,
    handleSubmit,
  };
};
