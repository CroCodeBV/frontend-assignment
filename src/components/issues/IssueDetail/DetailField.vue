<script setup lang="ts">
defineProps<{
  label: string;
}>();
</script>

<template>
  <div>
    <h5 class="mb-2 tracking-wider text-gray-400 uppercase">
      {{ label }}
    </h5>
    <slot />
  </div>
</template>
