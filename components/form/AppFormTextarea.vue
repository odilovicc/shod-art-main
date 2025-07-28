<template>
  <div :class="[
    'flex flex-col border rounded-lg bg-white focus-within:border-primary transition-all',
    {
      'border-gray-300': !error,
      'border-danger': error,
      'opacity-50 cursor-not-allowed': disabled,
      'ring-2 ring-primary': focused && !error,
      'ring-2 ring-danger': focused && error,
      'pl-3': !!prefixIcon || !!prefixIconImage,
      'pr-3': !!clearable && !!internalValue
    }
  ]">
    <div class="flex items-center">
      <div v-if="prefixIcon" class="mr-2 text-primary">
        <app-icon :icon="prefixIcon" :class="{ 'text-danger': error }" />
      </div>
      <div v-if="prefixIconImage" class="mr-2">
        <app-icon :icon="prefixIcon" />
      </div>
      <div v-if="clearable && internalValue" class="ml-auto text-gray-400 hover:text-danger cursor-pointer" @click="onClear">
        <app-icon icon="times" />
      </div>
    </div>
    <div class="flex-1">
      <PrimeTextarea
        v-model="internalValue"
        :placeholder="placeholder"
        @focus="focused = true"
        @blur="focused = false"
        :disabled="disabled"
        class="w-full bg-transparent border-none outline-none px-0 py-2 resize-none"
        :autoResize="true"
        :rows="rows"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const PrimeTextarea = defineAsyncComponent(() => import("primevue/textarea"));

const emit = defineEmits(["update:modelValue", "change"]);
const props = defineProps<{
  prefixIcon?: string;
  prefixIconImage?: string;
  placeholder?: string;
  modelValue?: any;
  clearable?: boolean;
  disabled?: boolean;
  error?: string | null;
  initialValue?: any;
  rows?: number;
}>();

const focused = ref(false);
const internalValue = ref(props.initialValue ?? props.modelValue ?? null);

watch(() => props.modelValue, (newVal) => {
  internalValue.value = newVal;
});

watch(() => props.initialValue, (newVal) => {
  if (props.modelValue === undefined) {
    internalValue.value = newVal;
  }
});

watch(internalValue, (newVal) => {
  emit("update:modelValue", newVal);
  emit("change", newVal);
});

const onClear = () => {
  internalValue.value = null;
};
</script>