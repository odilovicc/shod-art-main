<template>
  <div :class="[
    'flex items-center border rounded-lg bg-white focus-within:border-primary transition-all',
    {
      'border-gray-300': !error,
      'border-danger': error,
      'opacity-50 cursor-not-allowed': disabled,
      'ring-2 ring-primary': focused && !error,
      'ring-2 ring-danger': focused && error,
      'pl-3': !!prefixIcon || !!prefixIconImage,
      'pr-3': !!clearable && internalValue !== null
    }
  ]">
    <div v-if="prefixIcon" class="mr-2 text-primary">
      <app-icon :icon="prefixIcon" :class="{ 'text-danger': error }" />
    </div>
    <div v-if="prefixIconImage" class="mr-2">
      <app-icon :icon="prefixIcon" />
    </div>
    <div class="flex-1">
      <PrimeInputNumber
        v-model="internalValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :class="{ 'p-invalid': error }"
        :minFractionDigits="0"
        :maxFractionDigits="0"
        @focus="focused = true"
        @blur="focused = false"
        :mode="mode || 'decimal'"
        class="w-full border-none"
      />
    </div>
    <div v-if="clearable && internalValue !== null" class="ml-2 text-gray-400 hover:text-danger cursor-pointer" @click="onClear">
      <app-icon icon="times" />
    </div>
  </div>
</template>

<script setup lang="ts">
const PrimeInputNumber = defineAsyncComponent(() => import("primevue/inputnumber"));

const emit = defineEmits(["update:modelValue", "change"]);
const props = defineProps<{
  prefixIcon?: string;
  prefixIconImage?: string;
  placeholder?: string;
  modelValue?: number | null;
  clearable?: boolean;
  disabled?: boolean;
  error?: string | null;
  initialValue?: number | null;
  mode?: "decimal" | "currency";
}>();

const focused = ref(false);
const internalValue = ref<number | null>(props.initialValue ?? props.modelValue ?? null);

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