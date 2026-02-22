<script setup lang="ts">
import { ref, provide, onMounted } from 'vue';
import type { Issue, CreateIssueData, UpdateIssueData } from '@/types';
import { useIssues } from '@/composables/useIssues';
import AppHeader from '@/components/layout/AppHeader.vue';
import { IssueForm } from '@/components/issues/IssueForm';
import { useRoute } from 'vue-router';

const route = useRoute();

const { fetchIssues, createIssue, updateIssue } = useIssues();

const showForm = ref(false);
const editingIssue = ref<Issue | null>(null);

const handleOpenCreateForm = () => {
  editingIssue.value = null;
  showForm.value = true;
};

const handleOpenEditForm = (issue: Issue) => {
  editingIssue.value = issue;
  showForm.value = true;
};

const handleCloseForm = () => {
  showForm.value = false;
  editingIssue.value = null;
};

const handleFormSubmit = async (data: CreateIssueData | UpdateIssueData) => {
  if (editingIssue.value) {
    await updateIssue(editingIssue.value.id, data as UpdateIssueData);
  } else {
    await createIssue(data as CreateIssueData);
  }
  handleCloseForm();
};

provide('openEditForm', handleOpenEditForm);

onMounted(fetchIssues);
</script>

<template>
  <div class="min-h-screen">
    <AppHeader
      title="Issue Tracker"
      :show-create="route.name === 'issues'"
      @create="handleOpenCreateForm"
    />

    <main class="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <RouterView />
    </main>

    <IssueForm
      v-if="showForm"
      :issue="editingIssue"
      @submit="handleFormSubmit"
      @close="handleCloseForm"
    />
  </div>
</template>
