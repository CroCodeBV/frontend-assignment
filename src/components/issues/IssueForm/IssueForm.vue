<script setup lang="ts">
import { toRef } from 'vue';
import type { Issue, CreateIssueData, UpdateIssueData } from '@/types';
import { Button } from '@/components/ui/Button';
import Select from '@/components/ui/Select.vue';
import { PRIORITY_OPTIONS } from '@/constants';
import { useIssueForm } from '@/composables/useIssueForm';
import BaseModal from '@/components/ui/BaseModal.vue';
import FormField from '@/components/issues/IssueForm/FormField.vue';
import XMarkIcon from '@heroicons/vue/24/outline/XMarkIcon';

const props = defineProps<{
  issue?: Issue | null;
}>();

const emit = defineEmits<{
  submit: [data: CreateIssueData | UpdateIssueData];
  close: [];
}>();

const {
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
} = useIssueForm(toRef(props, 'issue'));

const handleFormSubmit = () => {
  const payload = handleSubmit();
  if (payload) emit('submit', payload);
};

const inputBase =
  'w-full rounded-lg border px-3 py-2 transition-colors placeholder:text-gray-300 focus:outline-none focus:ring-2';
const inputValid = 'border-gray-200 focus:border-mint focus:ring-mint/30';
const inputError = 'border-blush focus:ring-blush/30';
</script>

<template>
  <BaseModal
    :label="isEditing ? 'Edit issue' : 'Create new issue'"
    size="md"
    @close="$emit('close')"
  >
    <div
      class="flex items-center justify-between border-b border-gray-100 px-6 py-4"
    >
      <h2 class="font-bold text-gray-800">
        {{ isEditing ? 'Edit Issue' : 'Create New Issue' }}
      </h2>
      <Button
        color="gray"
        variant="outline"
        :icon="XMarkIcon"
        @click="$emit('close')"
      />
    </div>

    <!-- Form -->
    <form class="space-y-4 px-6 py-5" @submit.prevent="handleFormSubmit">
      <FormField
        label="Title"
        field-id="issue-title"
        :required="true"
        :error="errors.title"
      >
        <input
          id="issue-title"
          v-model="title"
          type="text"
          placeholder="Brief summary of the issue"
          :class="[inputBase, errors.title ? inputError : inputValid]"
          @input="clearError('title')"
        />
      </FormField>

      <FormField
        label="Description"
        field-id="issue-desc"
        :required="true"
        :error="errors.description"
      >
        <textarea
          id="issue-desc"
          v-model="description"
          rows="4"
          placeholder="Detailed description of the issue"
          :class="[
            'resize-none',
            inputBase,
            errors.description ? inputError : inputValid,
          ]"
          @input="clearError('description')"
        />
      </FormField>

      <FormField label="Priority" field-id="issue-priority">
        <Select
          v-model="priority"
          :options="PRIORITY_OPTIONS"
          :full-width="true"
        />
      </FormField>

      <FormField label="Assignee" field-id="issue-assignee">
        <input
          id="issue-assignee"
          v-model="assignee"
          type="text"
          placeholder="Person responsible (optional)"
          :class="[inputBase, inputValid]"
        />
      </FormField>

      <FormField
        label="Tags"
        field-id="issue-tags"
        hint="Separate multiple tags with commas"
      >
        <input
          id="issue-tags"
          v-model="tagsInput"
          type="text"
          placeholder="bug, ui, mobile"
          :class="[inputBase, inputValid]"
        />
      </FormField>

      <div class="flex justify-end gap-2 border-t border-gray-100 pt-4">
        <Button
          label="Cancel"
          color="gray"
          variant="outline"
          type="button"
          @click="$emit('close')"
        />
        <Button
          label="Save Changes"
          color="mint"
          variant="solid"
          type="button"
          :disabled="submitting"
          :loading="submitting"
          @click="handleFormSubmit"
        />
      </div>
    </form>
  </BaseModal>
</template>
