<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { fetcher, toast, useForm } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, FormStringListInput, ZBtn } from '@sidekick-coder/zenith-kit/components'
import { sleep, validator } from '@sidekick-coder/zenith-kit/shared'
import type { FontSchema } from '#shared/schemas/fontSchema.ts'

const font = defineModel<FontSchema>('font', { required: true })
const editable = computed(() => font.value.source === 'user')
const loading = ref(false)
const saving = ref(false)
const schema = validator.create(v => v.object({ context: v.extras.array(v.string()), }))
const { handleSubmit, setValues } = useForm(schema)

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try<{ context: string[] }>(`/api/design/fonts/${font.value.id}/context`)

    if (!error) {
        setValues(response)
    }

    loading.value = false
}

const submit = handleSubmit(async data => {
    saving.value = true

    const [error] = await fetcher.try(`/api/design/fonts/${font.value.id}/context`, {
        method: 'POST',
        data,
    })

    if (error) {
        saving.value = false
        return
    }

    toast.success($t('Saved successfully'))

    await sleep(500)

    saving.value = false

    setValues(data)
})

onMounted(load)
</script>

<template>
    <form @submit.prevent="submit">
        <Card>
            <CardHeader>
                <CardTitle>{{ $t('Context') }}</CardTitle>
                <CardDescription>{{ $t('Font context values') }}</CardDescription>
            </CardHeader>
            <CardContent>
                <FormStringListInput
                    name="context"
                    :label="$t('Context')"
                    :disabled="!editable || loading"
                    :placeholder="$t('Add context')"
                />
            </CardContent>
            <CardFooter
                v-if="editable"
                class="flex justify-end"
            >
                <ZBtn
                    type="submit"
                    :loading="saving"
                    :disabled="loading"
                >
                    {{ $t('Save') }}
                </ZBtn>
            </CardFooter>
        </Card>
    </form>
</template>
