<script setup lang="ts">
import { computed } from 'vue';
import type { IssueStatus, IssuePriority } from '@/types';
import { STATUS_CONFIG, PRIORITY_CONFIG } from './Badge.config';

type BadgeVariant = 'status' | 'priority';

const props = defineProps<{
  variant: BadgeVariant;
  value: IssueStatus | IssuePriority;
}>();

const config = computed(() =>
  props.variant === 'status'
    ? STATUS_CONFIG[props.value as IssueStatus]
    : PRIORITY_CONFIG[props.value as IssuePriority],
);
</script>

<template>
  <span
    :class="[
      'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-semibold leading-tight',
      config.pill,
    ]"
  >
    <span :class="config.dot" />
    {{ config.label }}
  </span>
</template>
