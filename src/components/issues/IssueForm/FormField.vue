<script setup lang="ts">
defineProps<{
  label: string;
  fieldId: string;
  required?: boolean;
  error?: string;
  hint?: string;
}>();
</script>

<template>
  <div>
    <label :for="fieldId" class="mb-1 block font-medium text-gray-700">
      {{ label }}
      <span v-if="required" class="text-blush">*</span>
    </label>
    <slot />
    <p v-if="error" class="text-blush mt-1" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="mt-1 text-gray-400">{{ hint }}</p>
  </div>
</template>
