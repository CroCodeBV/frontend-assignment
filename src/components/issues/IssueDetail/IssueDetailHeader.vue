<script setup lang="ts">
import type { Issue } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

defineProps<{
  issue: Issue;
}>();

defineEmits<{
  edit: [issue: Issue];
  delete: [];
}>();
</script>

<template>
  <div class="border-b border-gray-100 px-5 py-5 sm:px-7 sm:py-6">
    <div
      class="flex flex-col flex-wrap items-start justify-between gap-3 md:flex-row"
    >
      <div class="min-w-0 flex-1">
        <h2 class="text-gray-800">
          {{ issue.title }}
        </h2>
        <p class="mt-1 text-gray-400">Issue #{{ issue.id }}</p>
      </div>
      <div class="flex gap-2">
        <Button label="Edit" variant="outline" @click="$emit('edit', issue)" />
        <Button
          label="Delete"
          variant="solid"
          color="blush"
          @click="$emit('delete')"
        />
      </div>
    </div>
    <div class="mt-4 flex flex-wrap items-center gap-2">
      <Badge variant="status" :value="issue.status" />
      <Badge variant="priority" :value="issue.priority" />
    </div>
  </div>
</template>
