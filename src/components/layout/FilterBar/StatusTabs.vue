<script setup lang="ts">
import type { IssueStatus } from '@/types';
import { STATUS_TABS } from '@/constants';
import { Button } from '@/components/ui/Button';

const model = defineModel<IssueStatus | 'all'>({ required: true });
</script>

<template>
  <div
    class="flex flex-col gap-1 rounded-xl bg-white p-1 shadow-sm md:flex-row"
  >
    <Button
      v-for="tab in STATUS_TABS"
      :key="tab.value"
      :color="model === tab.value ? 'mint' : 'gray'"
      :label="tab.label"
      :aria-label="`Filter by status: ${tab.label}`"
      :disabled="model === tab.value"
      class="flex-1"
      @click="model = tab.value"
    />
  </div>
</template>
