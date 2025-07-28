<template>
	<div class="app-sorry">
		<img src="/images/illustrations/empty.svg" />
		<p>{{ props.sorryText || "Данные не найдены" }}</p>
	</div>
</template>
<script setup lang="ts">


const props = 
	defineProps<{
		sorryText?: string;
	}>()

</script>

<style scoped>
.app-sorry {
	display: flex;
	flex-direction: column;
    gap: 5px;
	align-items: center;
	text-align: center;

	img {
		width: 200px;
		height: 200px;
	}

	p {
		font-size: 14px;
		font-weight: 500;
	}
}
</style>
