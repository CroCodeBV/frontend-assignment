<script setup lang="ts">
import AssigneeAvatar from '@/components/ui/AssigneeAvatar.vue';
import TagList from '@/components/ui/TagList.vue';
import { formatShortDate } from '@/utils/formatters';

defineProps<{
  assignee: string | null;
  createdAt: string;
  tags: string[];
}>();
</script>

<template>
  <div
    class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-gray-100 pt-3"
  >
    <AssigneeAvatar :name="assignee" size="sm" />
    <span class="text-gray-200">&middot;</span>
    <span class="text-gray-400">{{ formatShortDate(createdAt) }}</span>
    <div class="ml-auto">
      <TagList :tags="tags" :max="3" />
    </div>
  </div>
</template>
