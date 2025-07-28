<template>
  <div class="flex flex-col gap-1 mb-4">
    <label :class="['text-sm font-semibold text-gray-700 mb-1', props.class]">
      {{ props.label }} <span class="text-[--invalid]" v-if="required">*</span>
    </label>
    <slot />
    <p v-if="!!error" class="text-[--invalid] text-xs mt-1">{{ error }}</p>
  </div>
</template>
<script setup lang="ts">
const props = defineProps<{
  class?: string;
  label: string;
  error?: string | null;
  required?: boolean
}>();
</script>
