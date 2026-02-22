<script setup lang="ts">
import { ref } from 'vue';
import type { Issue, IssueStatus } from '@/types';
import { PRIORITY_BORDER_TOP } from '@/constants';
import { formatLongDate, formatTime } from '@/utils/formatters';
import IssueDetailHeader from './IssueDetailHeader.vue';
import DetailField from './DetailField.vue';
import AssigneeAvatar from '@/components/ui/AssigneeAvatar.vue';
import StatusSwitcher from './StatusSwitcher.vue';
import TagList from '@/components/ui/TagList.vue';
import ConfirmDialog from '@/components/ui/ConfirmDialog.vue';
import { Button } from '@/components/ui/Button';
import { ArrowLeftIcon } from '@heroicons/vue/24/outline';

const props = defineProps<{
  issue: Issue;
  saving?: boolean;
}>();

const emit = defineEmits<{
  back: [];
  edit: [issue: Issue];
  delete: [id: number];
  'update-status': [id: number, status: IssueStatus];
}>();

const showDeleteConfirm = ref(false);

const handleConfirmDelete = () => {
  emit('delete', props.issue.id);
  showDeleteConfirm.value = false;
};
</script>

<template>
  <div>
    <Button
      label="Back to Issues"
      variant="outline"
      color="mint"
      :icon="ArrowLeftIcon"
      @click="$emit('back')"
    />

    <div
      :class="[
        'mt-5 overflow-hidden rounded-2xl border-t-4 bg-white shadow-sm',
        PRIORITY_BORDER_TOP[issue.priority],
      ]"
    >
      <IssueDetailHeader
        :issue="issue"
        @edit="$emit('edit', $event)"
        @delete="showDeleteConfirm = true"
      />

      <div class="px-5 py-5 sm:px-7 sm:py-6">
        <div class="grid gap-8 lg:grid-cols-3">
          <DetailField label="Description" class="lg:col-span-2">
            <p class="leading-relaxed whitespace-pre-line text-gray-700">
              {{ issue.description }}
            </p>
          </DetailField>

          <div class="space-y-6">
            <DetailField label="Assignee">
              <AssigneeAvatar :name="issue.assignee" size="md" />
            </DetailField>

            <DetailField label="Created">
              <div class="flex flex-col gap-1">
                <small class="text-gray-700">
                  {{ formatLongDate(issue.createdAt) }}
                </small>
                <span class="mt-0.5 text-gray-400">
                  {{ formatTime(issue.createdAt) }}
                </span>
              </div>
            </DetailField>

            <DetailField label="Update Status">
              <StatusSwitcher
                :status="issue.status"
                :disabled="saving"
                @change="$emit('update-status', issue.id, $event)"
              />
            </DetailField>

            <DetailField v-if="issue.tags.length" label="Tags">
              <TagList :tags="issue.tags" />
            </DetailField>
          </div>
        </div>
      </div>
    </div>

    <ConfirmDialog
      v-if="showDeleteConfirm"
      title="Delete Issue?"
      :message="`Are you sure you want to delete &quot;${issue.title}&quot;? This action cannot be undone.`"
      confirm-label="Delete"
      :destructive="true"
      @confirm="handleConfirmDelete"
      @cancel="showDeleteConfirm = false"
    />
  </div>
</template>
