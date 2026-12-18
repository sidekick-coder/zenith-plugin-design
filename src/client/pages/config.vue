<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { fetcher, toast, toastErrorBag, useForm } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, FormSelect, PageSubtitle, PageTitle, ZBtn } from '@sidekick-coder/zenith-kit/components'
import { LoggerService } from '@sidekick-coder/zenith-kit/shared'
import { configSchema } from '#shared/schemas/configSchema.ts'
import type { PalletSchema } from '#shared/schemas/palletSchema.ts'

const loading = ref(false)
const saving = ref(false)
const pallets = ref<PalletSchema[]>([])
const logLevels = LoggerService.LEVELS.map(level => ({
    value: level,
    label: $t(level),
}))

const palletOptions = computed(() => pallets.value.map(pallet => ({
    value: pallet.id,
    label: pallet.name || pallet.id,
})))

const { handleSubmit, resetForm, values, errorBag } = useForm(configSchema())

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try('/api/design/config')
    const [palletsError, palletResponse] = await fetcher.try<PalletSchema[]>('/api/design/pallets')

    if (!error) {
        resetForm({ values: response })
    }

    if (!palletsError) {
        pallets.value = palletResponse
    }

    loading.value = false
}

async function save() {
    saving.value = true

    const [error] = await fetcher.try('/api/design/config', {
        method: 'PUT',
        data: values,
    })

    if (!error) {
        toast.success($t('Updated successfully'))
    }

    saving.value = false
}

const submit = handleSubmit(save, () => toastErrorBag(errorBag))

onMounted(load)
</script>

<template>
    <form
        class="flex flex-col gap-6"
        @submit.prevent="submit"
    >
        <div class="mb-6 flex">
            <div class="flex-1">
                <PageTitle>{{ $t('Design config') }}</PageTitle>
                <PageSubtitle>{{ $t('Configure the design plugin') }}</PageSubtitle>
            </div>
            <div class="flex justify-end gap-2">
                <ZBtn
                    variant="outline"
                    :disabled="loading"
                    @click="load"
                >
                    {{ $t('Reload') }}
                </ZBtn>
                <ZBtn
                    type="submit"
                    :loading="saving"
                    :disabled="loading"
                >
                    {{ $t('Save') }}
                </ZBtn>
            </div>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>{{ $t('General') }}</CardTitle>
                <CardDescription>{{ $t('General design plugin configuration') }}</CardDescription>
            </CardHeader>
            <CardContent class="space-y-4">
                <FormSelect
                    name="log_level"
                    label-key="label"
                    value-key="value"
                    :label="$t('Log level')"
                    :options="logLevels"
                    :disabled="loading || saving"
                />
                <FormSelect
                    name="pallet"
                    label-key="label"
                    value-key="value"
                    :label="$t('Pallet')"
                    :options="palletOptions"
                    :disabled="loading || saving"
                />
            </CardContent>
        </Card>
    </form>
</template>
