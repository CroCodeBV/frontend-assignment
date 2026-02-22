<script setup lang="ts">
import { BugAntIcon, PlusIcon } from '@heroicons/vue/24/outline';
import { Button } from '@/components/ui/Button';

defineProps<{ title: string; showCreate?: boolean }>();

defineEmits<{
  create: [];
}>();
</script>

<template>
  <header
    class="border-periwinkle/30 sticky top-0 z-30 border-b bg-white/80 backdrop-blur-lg"
  >
    <div
      class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6"
    >
      <RouterLink
        to="/"
        class="flex items-center gap-2.5"
        aria-label="Go to issues list"
      >
        <div
          class="bg-mint flex h-8 w-8 items-center justify-center rounded-lg shadow-sm"
        >
          <BugAntIcon class="h-5 w-5" />
        </div>
        <h1 class="text-gray-800">{{ title }}</h1>
      </RouterLink>

      <Button
        v-if="showCreate"
        label="New Issue"
        variant="solid"
        color="mint"
        aria-label="Create new issue"
        :icon="PlusIcon"
        @click="$emit('create')"
      />
    </div>
  </header>
</template>
