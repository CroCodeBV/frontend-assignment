<script setup lang="ts">
import type { Issue } from '@/types';
import { PRIORITY_BORDER_LEFT } from '@/constants';
import IssueCardHeader from './IssueCardHeader.vue';
import IssueCardFooter from './IssueCardFooter.vue';

defineProps<{
  issue: Issue;
}>();

defineEmits<{
  select: [issue: Issue];
}>();
</script>

<template>
  <article
    :class="[
      'group cursor-pointer rounded-xl border-l-4 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-5',
      PRIORITY_BORDER_LEFT[issue.priority],
      issue.priority === 'critical' ? 'ring-blush/20 ring-1' : '',
    ]"
    tabindex="0"
    role="button"
    :aria-label="`View issue: ${issue.title}`"
    @click="$emit('select', issue)"
    @keydown.enter="$emit('select', issue)"
    @keydown.space.prevent="$emit('select', issue)"
  >
    <IssueCardHeader
      :title="issue.title"
      :description="issue.description"
      :priority="issue.priority"
      :status="issue.status"
    />

    <IssueCardFooter
      :assignee="issue.assignee"
      :created-at="issue.createdAt"
      :tags="issue.tags"
    />
  </article>
</template>
