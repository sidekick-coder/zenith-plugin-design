<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { fetcher, useForm } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, FormAutoFieldList, ZBtn } from '@sidekick-coder/zenith-kit/components'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { PalletSchema } from '#shared/schemas/palletSchema.ts'

const pallet = defineModel<PalletSchema>('pallet', { required: true })
const saving = ref(false)
const optionsSchema = validator.create(v => v.record(v.string(), v.any()))
const { handleSubmit, setValues } = useForm(optionsSchema)

const fields = computed(() => Object.fromEntries(
    Object.entries(pallet.value.options).map(([name, definition]) => {
        return [name, {
            component: definition.type === 'select' ? 'select' : 'text-field',
            label: definition.label || name,
            hint: definition.description,
            options: definition.options || [],
        }]
    })
))

function getValues() {
    return Object.fromEntries(
        Object.entries(pallet.value.options).map(([name, definition]) => {
            return [name, pallet.value.config?.[name] ?? definition.default ?? '']
        })
    )
}

async function save(options: Record<string, unknown>) {
    saving.value = true

    const [error] = await fetcher.try('/api/design/pallets/options', {
        method: 'POST',
        data: {
            id: pallet.value.id,
            options,
        },
    })

    saving.value = false

    if (error) {
        return
    }

    pallet.value = {
        ...pallet.value,
        config: options,
    }
}

watch(() => [pallet.value.options, pallet.value.config], () => {
    setValues(getValues())
}, { immediate: true })

const submit = handleSubmit(save)
</script>

<template>
    <Card>
        <CardHeader>
            <CardTitle>{{ $t('Options') }}</CardTitle>
            <CardDescription>{{ $t('Configure pallet options') }}</CardDescription>
        </CardHeader>
        <form @submit.prevent="submit">
            <CardContent class="space-y-4">
                <FormAutoFieldList :fields="fields" />
                <p
                    v-if="Object.keys(fields).length === 0"
                    class="text-sm text-muted-foreground"
                >
                    {{ $t('This pallet has no options.') }}
                </p>
            </CardContent>
            <CardFooter
                v-if="Object.keys(fields).length > 0"
                class="flex justify-end"
            >
                <ZBtn
                    type="submit"
                    :loading="saving"
                >
                    {{ $t('Save') }}
                </ZBtn>
            </CardFooter>
        </form>
    </Card>
</template>
