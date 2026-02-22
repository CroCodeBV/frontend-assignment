<script setup lang="ts">
import type { IssuePriority, IssueStatus } from '@/types';
import { Badge } from '@/components/ui/Badge';

defineProps<{
  title: string;
  description: string;
  priority: IssuePriority;
  status: IssueStatus;
}>();
</script>

<template>
  <div class="flex items-start justify-between gap-3">
    <div class="min-w-0 flex-1">
      <h4
        class="group-hover:text-blush truncate text-gray-800 transition-colors"
      >
        {{ title }}
      </h4>
      <p class="mt-1 line-clamp-2 leading-relaxed text-gray-500">
        {{ description }}
      </p>
    </div>
    <div class="flex shrink-0 flex-col items-end gap-1.5">
      <Badge variant="priority" :value="priority" />
      <Badge variant="status" :value="status" />
    </div>
  </div>
</template>
