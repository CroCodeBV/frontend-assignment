<script setup lang="ts">
import { Button } from '@/components/ui/Button';
import { ExclamationTriangleIcon } from '@heroicons/vue/24/outline';

defineProps<{
  error?: string;
}>();

const emit = defineEmits<{
  retry: [];
}>();
</script>

<template>
  <div
    v-if="error"
    class="border-blush/30 bg-blush/10 text-blush-dark mb-4 flex items-center gap-3 rounded-xl border px-4 py-3 text-sm"
    role="alert"
  >
    <ExclamationTriangleIcon class="h-5 w-5 shrink-0" />
    <p class="flex-1">{{ error }}</p>
    <Button label="Retry" color="blush" @click="emit('retry')" />
  </div>
</template>
