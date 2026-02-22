<script setup lang="ts">
import { Button } from '@/components/ui/Button';
import { XMarkIcon } from '@heroicons/vue/24/outline';

defineProps<{
  resultCount: number;
  totalCount: number;
  activeFilterCount: number;
}>();

defineEmits<{
  clear: [];
}>();

const SINGULAR_COUNT = 1;
</script>

<template>
  <div class="flex items-center justify-between">
    <small class="text-gray-400">
      {{ resultCount }} of {{ totalCount }} issue{{
        totalCount !== SINGULAR_COUNT ? 's' : ''
      }}
    </small>
    <Button
      v-if="activeFilterCount > 0"
      label="Clear filters"
      color="blush"
      :icon="XMarkIcon"
      @click="$emit('clear')"
    />
  </div>
</template>
