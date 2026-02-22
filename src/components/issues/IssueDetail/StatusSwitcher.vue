<script setup lang="ts">
import type { IssueStatus } from '@/types';
import { STATUS_OPTIONS } from '@/constants';
import { Button } from '@/components/ui/Button';

defineProps<{
  status: IssueStatus;
  disabled?: boolean;
}>();

defineEmits<{
  change: [status: IssueStatus];
}>();
</script>

<template>
  <div class="flex flex-wrap gap-1.5">
    <Button
      v-for="opt in STATUS_OPTIONS"
      :key="opt.value"
      :color="status === opt.value ? 'mint' : 'gray'"
      :label="opt.label"
      :aria-label="`Set status to ${opt.label}`"
      :disabled="status === opt.value || disabled"
      @click="$emit('change', opt.value)"
    />
  </div>
</template>
