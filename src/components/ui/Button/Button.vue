<script setup lang="ts">
import type { Component } from 'vue';
import { ColorConfig } from './Button.config';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

const props = withDefaults(
  defineProps<{
    label?: string;
    icon?: Component;
    color?: keyof typeof ColorConfig;
    variant?: 'outline' | 'solid';
    class?: string;
    ariaLabel?: string;
    disabled?: boolean;
    loading?: boolean;
    type?: 'button' | 'submit' | 'reset';
  }>(),
  {
    type: 'button',
    color: 'mint',
    ariaLabel: 'Button',
    variant: 'solid',
    label: undefined,
    icon: undefined,
    class: '',
  },
);

const emit = defineEmits<{
  (e: 'click'): void;
}>();
</script>

<template>
  <button
    class="focus:ring-opacity-50 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 shadow-sm transition-all focus:ring-2 focus:ring-offset-2 focus:outline-none"
    :class="[
      props.variant === 'outline'
        ? 'border border-gray-300 text-gray-500 hover:bg-gray-500/10 focus:ring-gray-500'
        : ColorConfig[props.color ?? 'mint'],
      props.class,
    ]"
    :aria-label="props.ariaLabel"
    :type="props.type"
    :disabled="props.disabled"
    @click="emit('click')"
  >
    <template v-if="props.loading">
      <LoadingSpinner size="sm" />
    </template>
    <template v-else>
      <component
        :is="props.icon"
        v-if="props.icon"
        class="h-5 w-5 shrink-0"
        aria-hidden="true"
      />
      {{ props.label }}
    </template>
  </button>
</template>
