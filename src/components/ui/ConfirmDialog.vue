<script setup lang="ts">
import BaseModal from './BaseModal.vue';
import { Button } from '@/components/ui/Button';

defineProps<{
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
}>();

defineEmits<{
  confirm: [];
  cancel: [];
}>();
</script>

<template>
  <BaseModal label="Confirmation dialog" size="sm" @close="$emit('cancel')">
    <div class="p-6">
      <h3 class="text-gray-800">{{ title }}</h3>
      <p class="mt-2 text-gray-500">{{ message }}</p>
      <div class="mt-5 flex justify-end gap-2">
        <Button
          :label="cancelLabel ?? 'Cancel'"
          variant="outline"
          @click="$emit('cancel')"
        />
        <Button
          :label="confirmLabel ?? 'Confirm'"
          :color="destructive ? 'blush' : 'mint'"
          @click="$emit('confirm')"
        />
      </div>
    </div>
  </BaseModal>
</template>
