<template>
  <div :class="[
    'flex items-center border rounded-lg bg-white focus-within:border-primary transition-all px-2',
    {
      'border-gray-300': !error,
      'border-danger': error,
      'opacity-50 cursor-not-allowed': disabled,
      'ring-2 ring-primary': focused && !error,
      'ring-2 ring-danger': focused && error,
      'pl-3': !!props.prefixIcon || !!props.prefixIconImage,
      'pr-3': !!props.clearable && !!internalValue
    }
  ]">
    <div v-if="!!props.prefixIcon" class="mr-2 text-primary">
      <app-icon :icon="props.prefixIcon" :class="{ 'text-danger': error }" />
    </div>
    <div v-if="!!props.prefixIconImage" class="mr-2">
      <app-icon :icon="props.prefixIcon" />
    </div>
    <div class="flex-1">
      <PrimeInputText :value="internalValue" @input="onChange" :type="props.type || 'text'"
        :placeholder="props.placeholder" @focus="focused = true" @blur="focused = false" :disabled="props.disabled"
        class="w-full bg-transparent border-none outline-none px-0 py-2" />
    </div>
    <div v-if="!!props.clearable && !!internalValue" class="ml-2 text-gray-400 hover:text-danger cursor-pointer"
      @click="onClear">
      <app-icon icon="times" />
    </div>
  </div>
</template>

<script setup lang="ts">
const PrimeInputText = defineAsyncComponent(() => import("primevue/inputtext"));

const emit = defineEmits(["update:modelValue", "change"]);
const props = defineProps<{
  prefixIcon?: string;
  prefixIconImage?: string;
  type?: string;
  placeholder?: string;
  modelValue?: any;
  inputType?: string;
  clearable?: boolean;
  disabled?: boolean;
  error?: string | null;
  initialValue?: any; // Исправлено название пропса
}>();

const focused = ref<boolean>(false);
const internalValue = ref(props.initialValue || props.modelValue || null);

watch(() => props.modelValue, (newVal) => {
  internalValue.value = newVal;
});

watch(() => props.initialValue, (newVal) => {
  if (!props.modelValue) {
    internalValue.value = newVal;
  }
});

const onChange = ($event: any) => {
  const value = $event.target.value || null;
  internalValue.value = value;
  emit("update:modelValue", value);
  emit("change", value);
};

const onClear = ($event: any) => {
  internalValue.value = null;
  emit("update:modelValue", null);
  emit("change", null);
};
</script>