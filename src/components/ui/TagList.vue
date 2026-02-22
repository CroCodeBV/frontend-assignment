<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(
  defineProps<{
    tags: string[];
    max?: number;
  }>(),
  {
    max: 3,
  }
);

const visibleTags = computed(() =>
  props.max ? props.tags.slice(0, props.max) : props.tags
);

const overflowCount = computed(() =>
  props.max ? Math.max(0, props.tags.length - props.max) : 0
);
</script>

<template>
  <div v-if="tags.length" class="flex flex-wrap gap-1.5">
    <span
      v-for="tag in visibleTags"
      :key="tag"
      class="bg-periwinkle/30 rounded-full px-2 py-0.5 text-gray-600"
    >
      {{ tag }}
    </span>
    <span
      v-if="overflowCount > 0"
      class="bg-periwinkle/15 rounded-full px-2 py-0.5 text-gray-400"
    >
      +{{ overflowCount }}
    </span>
  </div>
</template>
