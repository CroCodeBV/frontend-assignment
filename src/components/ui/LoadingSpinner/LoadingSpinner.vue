<script setup lang="ts">
import { CONFIG } from './LoadingSpinner.config';

defineProps<{
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}>();
</script>

<template>
  <div
    class="flex flex-col items-center justify-center"
    role="status"
    aria-label="Loading"
  >
    <div class="relative" :class="CONFIG[size ?? 'md']">
      <div class="border-blush/40 absolute inset-0 rounded-full border-4" />
      <div
        class="border-t-blush absolute inset-0 animate-spin rounded-full border-4 border-transparent"
      />
    </div>
    <p v-if="message" class="mt-4">
      {{ message }}
    </p>
  </div>
</template>
