<script setup lang="ts">
import { computed } from 'vue';

type NormalizedOption = { value: string; label: string };

const props = withDefaults(
  defineProps<{
    name?: string;
    label?: string;
    options: (Record<string, unknown> | string)[];
    valueKey?: string;
    labelKey?: string;
    fullWidth?: boolean;
  }>(),
  {
    name: undefined,
    label: undefined,
    valueKey: 'value',
    labelKey: 'label',
  }
);

const model = defineModel<string>({ required: true });

const normalizedOptions = computed<NormalizedOption[]>(() =>
  props.options.map((opt) => {
    if (typeof opt === 'string') return { value: opt, label: opt };
    return {
      value: String(opt[props.valueKey] ?? ''),
      label: String(opt[props.labelKey] ?? opt[props.valueKey] ?? ''),
    };
  })
);

const handleChange = (event: Event) => {
  model.value = (event.target as HTMLSelectElement).value;
};
</script>

<template>
  <select
    :name="name"
    :value="model"
    :aria-label="label ?? 'Select'"
    class="rounded-lg border border-gray-200 bg-white px-2 py-2 text-gray-600 shadow-sm transition-colors"
    :class="{ 'w-full': fullWidth }"
    @change="handleChange"
  >
    <option
      v-for="option in normalizedOptions"
      :key="option.value"
      :value="option.value"
    >
      {{ option.label }}
    </option>
  </select>
</template>
