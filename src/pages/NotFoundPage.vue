<script setup lang="ts">
import { Button } from '@/components/ui/Button';
import { ArrowLeftIcon } from '@heroicons/vue/24/outline';
import { useRouter } from 'vue-router';

const router = useRouter();

const handleGoHome = () => {
  router.push({ name: 'issues' });
};
</script>

<template>
  <div class="flex flex-col items-center justify-center py-24 text-center">
    <h1 class="text-7xl font-black text-gray-800">404</h1>
    <h2 class="mt-4 text-gray-800">Page not found</h2>
    <p class="mt-2 max-w-sm text-gray-400">
      The page you're looking for doesn't exist or has been moved.
    </p>
    <Button
      label="Back to Issues"
      variant="outline"
      color="mint"
      :icon="ArrowLeftIcon"
      class="mt-6"
      @click="handleGoHome"
    />
  </div>
</template>
