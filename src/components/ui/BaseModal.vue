<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';

defineProps<{
  label: string;
  size?: 'sm' | 'md';
}>();

const emit = defineEmits<{
  close: [];
}>();

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') emit('close');
};

onMounted(() => {
  document.addEventListener('keydown', handleKeydown);
  document.body.style.overflow = 'hidden';
});

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown);
  document.body.style.overflow = '';
});
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-150"
      leave-to-class="opacity-0"
    >
      <div
        v-if="true"
        class="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 sm:items-center"
        @click.self="$emit('close')"
      >
        <div
          :class="[
            'my-8 w-full rounded-2xl bg-white shadow-xl sm:my-0',
            size === 'sm' ? 'max-w-sm' : 'max-w-lg',
          ]"
          role="dialog"
          aria-modal="true"
          :aria-label="label"
        >
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
