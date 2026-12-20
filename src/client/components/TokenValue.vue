<script setup lang="ts">
import { computed } from 'vue'
import { parseToken } from '#shared/utils/parseToken.ts'

const props = defineProps<{
    tokens: Record<string, string>
    value: string
}>()

const parsed = computed(() => parseToken(props.tokens, props.value))
</script>

<template>
    <div class="flex items-center gap-2">
        <span
            v-if="parsed.type === 'color'"
            class="size-4 shrink-0 rounded border"
            :style="{ backgroundColor: parsed.value }"
        />
        <span>{{ props.value }}</span>
    </div>
</template>
