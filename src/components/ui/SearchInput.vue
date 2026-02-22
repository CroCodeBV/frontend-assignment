<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue';
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline';

const props = withDefaults(
  defineProps<{
    placeholder?: string;
    ariaLabel?: string;
    debounce?: number;
  }>(),
  {
    placeholder: 'Search',
    ariaLabel: 'Search',
    debounce: 0,
  }
);

const model = defineModel<string>({
  required: true,
});
const localValue = ref(model.value);
let timerId: ReturnType<typeof setTimeout> | null = null;

watch(model, (next) => {
  if (next !== localValue.value) localValue.value = next;
});

const handleInput = (event: Event) => {
  const value = (event.target as HTMLInputElement).value;
  localValue.value = value;

  if (timerId) clearTimeout(timerId);

  if (props.debounce > 0) {
    timerId = setTimeout(() => {
      model.value = value;
    }, props.debounce);
  } else {
    model.value = value;
  }
};

onUnmounted(() => {
  if (timerId) clearTimeout(timerId);
});
</script>

<template>
  <div class="relative">
    <MagnifyingGlassIcon
      class="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 shrink-0 -translate-y-1/2 text-gray-400"
      aria-hidden="true"
    />
    <input
      :value="localValue"
      type="search"
      :placeholder="placeholder"
      class="focus:border-mint focus:ring-mint/30 w-full rounded-xl border border-gray-200 bg-white py-2.5 pr-4 pl-10 shadow-sm transition-all placeholder:text-gray-300 focus:shadow-md focus:ring-2 focus:outline-none"
      :aria-label="ariaLabel ?? placeholder"
      @input="handleInput"
    />
  </div>
</template>
