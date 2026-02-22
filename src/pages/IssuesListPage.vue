<script setup lang="ts">
import type { Issue } from '@/types';
import { useIssues } from '@/composables/useIssues';
import { useRouter } from 'vue-router';
import SearchInput from '@/components/ui/SearchInput.vue';
import { IssueCard } from '@/components/issues/IssueCard';
import ErrorBanner from '@/components/ui/ErrorBanner.vue';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { FilterBar } from '@/components/layout/FilterBar';

const router = useRouter();

const {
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
  toggleSortOrder,
  clearFilters,
} = useIssues();

const handleSelectIssue = (issue: Issue) => {
  router.push({ name: 'issue-detail', params: { id: issue.id } });
};
</script>

<template>
  <ErrorBanner
    v-if="error"
    :error="error ?? 'Failed to load issues'"
    @retry="fetchIssues"
  />

  <LoadingSpinner
    v-if="loading && !issues.length"
    message="Loading issues..."
    size="lg"
  />

  <template v-else-if="!error">
    <SearchInput
      v-model="searchQuery"
      placeholder="Search issues"
      aria-label="Search issues"
      :debounce="500"
      class="mb-4"
    />

    <FilterBar
      v-model:status-filter="statusFilter"
      v-model:priority-filter="priorityFilter"
      v-model:assignee-filter="assigneeFilter"
      v-model:tag-filter="tagFilter"
      v-model:sort-field="sortField"
      :sort-order="sortOrder"
      :assignees="uniqueAssignees"
      :tags="uniqueTags"
      :status-counts="statusCounts"
      :result-count="filteredIssues.length"
      :total-count="issues.length"
      :active-filter-count="activeFilterCount"
      @toggle-sort="toggleSortOrder"
      @clear-filters="clearFilters"
    />

    <div v-if="filteredIssues.length" class="space-y-3">
      <IssueCard
        v-for="issue in filteredIssues"
        :key="issue.id"
        :issue="issue"
        @select="handleSelectIssue"
      />
    </div>
  </template>
</template>
