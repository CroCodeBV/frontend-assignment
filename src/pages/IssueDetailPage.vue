<script setup lang="ts">
import { ref, computed, inject } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import type { Issue, IssueStatus } from '@/types';
import { useIssues } from '@/composables/useIssues';
import { IssueDetail } from '@/components/issues/IssueDetail';
import ErrorBanner from '@/components/ui/ErrorBanner.vue';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Button } from '@/components/ui/Button';
import { ArrowLeftIcon } from '@heroicons/vue/24/outline';

const route = useRoute();
const router = useRouter();

const { issues, loading, error, updateIssue, deleteIssue, fetchIssues } =
  useIssues();

const openEditForm = inject<(issue: Issue) => void>('openEditForm')!;

const issue = computed(() => {
  const id = Number(route.params.id);
  return issues.value.find((i) => i.id === id) ?? null;
});

const savingStatus = ref(false);

const handleBack = () => {
  router.push({ name: 'issues' });
};

const handleEdit = (issueToEdit: Issue) => {
  openEditForm(issueToEdit);
};

const handleDelete = async (id: number) => {
  const success = await deleteIssue(id);
  if (success) router.push({ name: 'issues' });
};

const handleUpdateStatus = async (id: number, status: IssueStatus) => {
  savingStatus.value = true;
  await updateIssue(id, { status });
  savingStatus.value = false;
};
</script>

<template>
  <ErrorBanner
    v-if="error"
    :error="error ?? 'Something went wrong'"
    @retry="fetchIssues"
  />

  <LoadingSpinner
    v-if="loading && !issues.length"
    message="Loading issue..."
    size="lg"
  />

  <IssueDetail
    v-else-if="issue"
    :issue="issue"
    :saving="savingStatus"
    @back="handleBack"
    @edit="handleEdit"
    @delete="handleDelete"
    @update-status="handleUpdateStatus"
  />

  <div
    v-else
    class="flex flex-col items-center justify-center rounded-2xl bg-white py-16 shadow-sm"
  >
    <p class="text-lg font-semibold text-gray-600">Issue not found</p>
    <p class="mt-1 text-gray-400">
      The issue you're looking for doesn't exist or has been deleted.
    </p>
    <Button
      label="Back to Issues"
      variant="outline"
      color="mint"
      :icon="ArrowLeftIcon"
      class="mt-4"
      @click="handleBack"
    />
  </div>
</template>
