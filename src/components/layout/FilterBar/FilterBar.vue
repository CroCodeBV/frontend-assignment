<script setup lang="ts">
import type { IssueStatus, IssuePriority } from '@/types';
import type { SortField, SortOrder } from '@/composables/useIssues';
import { PRIORITY_FILTER_OPTIONS } from '@/constants';
import StatusTabs from './StatusTabs.vue';
import SortControl from './SortControl.vue';
import ResultsSummary from './ResultsSummary.vue';
import Select from '@/components/ui/Select.vue';

const statusFilter = defineModel<IssueStatus | 'all'>('statusFilter', {
  required: true,
});
const priorityFilter = defineModel<IssuePriority | 'all'>('priorityFilter', {
  required: true,
});
const assigneeFilter = defineModel<string>('assigneeFilter', {
  required: true,
});
const tagFilter = defineModel<string>('tagFilter', { required: true });
const sortField = defineModel<SortField>('sortField', { required: true });

defineProps<{
  sortOrder: SortOrder;
  assignees: string[];
  tags: string[];
  statusCounts: Record<string, number>;
  resultCount: number;
  totalCount: number;
  activeFilterCount: number;
}>();

defineEmits<{
  'toggle-sort': [];
  'clear-filters': [];
}>();
</script>

<template>
  <StatusTabs v-model="statusFilter" :counts="statusCounts" class="mb-4" />

  <div class="mb-4 flex flex-wrap items-center gap-2">
    <Select
      v-model="priorityFilter"
      label="Filter by priority"
      :options="PRIORITY_FILTER_OPTIONS"
    />

    <Select
      v-model="assigneeFilter"
      label="Filter by assignee"
      :options="['all', ...assignees]"
    />

    <Select
      v-model="tagFilter"
      label="Filter by tag"
      :options="['all', ...tags]"
    />

    <div class="flex-1" />

    <SortControl
      v-model="sortField"
      :order="sortOrder"
      @toggle-order="$emit('toggle-sort')"
    />
  </div>

  <ResultsSummary
    :result-count="resultCount"
    :total-count="totalCount"
    :active-filter-count="activeFilterCount"
    class="mb-3"
    @clear="$emit('clear-filters')"
  />
</template>
