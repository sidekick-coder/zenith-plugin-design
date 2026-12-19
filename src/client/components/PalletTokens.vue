<script setup lang="ts">
import { computed, ref } from 'vue'
import { defineColumns, defineFormFields, fetcher } from '@sidekick-coder/zenith-kit/client'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, DataTable, DialogForm, Icon, ZAlertButton as AlertButton, ZBtn } from '@sidekick-coder/zenith-kit/components'
import type { PalletSchema } from '#shared/schemas/palletSchema.ts'
import TokenValue from '#client/components/TokenValue.vue'

interface TokenRow {
    name: string
    value: string
}

type PalletDetail = PalletSchema & { source: string }

const pallet = defineModel<PalletDetail>('pallet', { required: true })
const saving = ref(false)
const deletingTokens = ref<string[]>([])

const editable = computed(() => pallet.value.source === 'user')
const tokenItems = computed<TokenRow[]>(() => Object.entries(pallet.value.tokens).map(([name, value]) => ({
    name,
    value,
})))

const tokenFields = defineFormFields({
    name: {
        component: 'text-field',
        label: $t('Name'),
    },
    value: {
        component: 'text-field',
        label: $t('Value'),
    },
})

const tokenFormSchema = validator.create(v => v.object({
    name: v.string(),
    value: v.string(),
}))

const columns = defineColumns<TokenRow>([
    {
        id: 'name',
        label: $t('Name'),
        field: 'name',
    },
    {
        id: 'value',
        label: $t('Value'),
        field: 'value',
    },
    { id: 'actions' },
])

async function saveTokens(tokens: Record<string, string>) {
    if (!editable.value) {
        return
    }

    saving.value = true

    const [error] = await fetcher.try('/api/design/pallets', {
        method: 'PUT',
        data: {
            ...pallet.value,
            tokens,
            source: undefined,
        },
    })

    saving.value = false

    if (!error) {
        pallet.value = {
            ...pallet.value,
            tokens,
        }
    }
}

async function saveToken(data: TokenRow, previousName?: string) {
    const tokens = { ...pallet.value.tokens }

    if (previousName && previousName !== data.name) {
        delete tokens[previousName]
    }

    tokens[data.name] = data.value

    await saveTokens(tokens)
}

async function destroyToken(name: string) {
    deletingTokens.value.push(name)

    const tokens = { ...pallet.value.tokens }
    delete tokens[name]

    await saveTokens(tokens)

    deletingTokens.value = deletingTokens.value.filter(item => item !== name)
}
</script>

<template>
    <Card>
        <CardHeader class="flex items-center">
            <div class="flex-1">
                <CardTitle>{{ $t('Tokens') }}</CardTitle>
                <CardDescription>{{ $t('Pallet token values') }}</CardDescription>
            </div>
            <div>
                <DialogForm
                    v-if="editable"
                    :fields="tokenFields"
                    :schema="tokenFormSchema"
                    :title="$t('Add token')"
                    :description="$t('Add a token to this pallet')"
                    :handle="(data) => saveToken(data)"
                >
                    <ZBtn :loading="saving">
                        {{ $t('Add new') }}
                    </ZBtn>
                </DialogForm>
            </div>
        </CardHeader>
        <CardContent>
            <DataTable
                :rows="tokenItems"
                :columns="columns"
                hide-pagination
            >
                <template #row-value="{ row }">
                    <TokenValue
                        :tokens="pallet.tokens"
                        :value="row.value"
                    />
                </template>
                <template #row-actions="{ row }">
                    <div
                        v-if="editable"
                        class="flex items-center justify-end gap-2"
                    >
                        <DialogForm
                            :fields="tokenFields"
                            :schema="tokenFormSchema"
                            :values="row"
                            :title="$t('Edit token')"
                            :description="$t('Update the token value')"
                            :handle="(data) => saveToken(data, row.name)"
                        >
                            <ZBtn
                                variant="ghost"
                                size="icon"
                            >
                                <Icon name="Edit" />
                            </ZBtn>
                        </DialogForm>
                        <AlertButton
                            variant="ghost"
                            size="icon"
                            :loading="deletingTokens.includes(row.name)"
                            @confirm="destroyToken(row.name)"
                        >
                            <Icon name="Trash2" />
                        </AlertButton>
                    </div>
                </template>
            </DataTable>
        </CardContent>
    </Card>
</template>
