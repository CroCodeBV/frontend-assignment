<script setup lang="ts">
import { getInitials } from '@/utils/formatters';

defineProps<{
  name: string | null;
  size?: 'sm' | 'md';
}>();

const SIZES = {
  sm: { circle: 'h-6 w-6', text: 'text-gray-600' },
  md: { circle: 'h-9 w-9', text: 'font-medium text-gray-700' },
} as const;
</script>

<template>
  <div
    v-if="name"
    class="flex items-center"
    :class="size === 'md' ? 'gap-2.5' : 'gap-1.5'"
  >
    <span
      :class="[
        'bg-plum/25 text-plum flex items-center justify-center rounded-full font-bold',
        SIZES[size ?? 'sm'].circle,
      ]"
    >
      {{ getInitials(name) }}
    </span>
    <span :class="SIZES[size ?? 'sm'].text">{{ name }}</span>
  </div>
  <p
    v-else
    :class="
      size === 'md'
        ? 'text-thistle text-sm italic'
        : 'text-thistle text-xs italic'
    "
  >
    Unassigned
  </p>
</template>
