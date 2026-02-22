<script setup lang="ts">
import type { SortField, SortOrder } from '@/composables/useIssues';
import { BarsArrowUpIcon, BarsArrowDownIcon } from '@heroicons/vue/24/outline';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { SORT_FIELD_OPTIONS } from '@/constants';

const model = defineModel<SortField>({ required: true });

defineProps<{
  order: SortOrder;
}>();

defineEmits<{
  'toggle-order': [];
}>();
</script>

<template>
  <div class="flex items-center gap-1.5">
    <span class="hidden text-gray-400 sm:inline">Sort:</span>
    <Select v-model="model" label="Sort by" :options="SORT_FIELD_OPTIONS" />
    <Button
      color="gray"
      :icon="order === 'asc' ? BarsArrowUpIcon : BarsArrowDownIcon"
      :aria-label="`Sort ${order === 'asc' ? 'descending' : 'ascending'}`"
      @click="$emit('toggle-order')"
    />
  </div>
</template>
