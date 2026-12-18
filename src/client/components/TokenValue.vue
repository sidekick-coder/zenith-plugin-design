<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
    value: string
}>()

const separator = computed(() => props.value.indexOf(':'))
const type = computed(() => separator.value === -1 ? '' : props.value.slice(0, separator.value))
const value = computed(() => separator.value === -1 ? props.value : props.value.slice(separator.value + 1))
const isColor = computed(() => type.value === 'color')
</script>

<template>
    <div class="flex items-center gap-2">
        <span
            v-if="isColor"
            class="size-4 shrink-0 rounded border"
            :style="{ backgroundColor: value }"
        />
        <span>{{ props.value }}</span>
    </div>
</template>
