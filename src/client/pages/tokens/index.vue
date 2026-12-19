<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { defineColumns, defineFormFields, fetcher, toast } from '@sidekick-coder/zenith-kit/client'
import { DataTable, DialogForm, Icon, PageSubtitle, PageTitle, ZAlertButton as AlertButton, ZBtn } from '@sidekick-coder/zenith-kit/components'
import { sleep } from '@sidekick-coder/zenith-kit/shared'
import { orderBy } from 'lodash-es'
import { tokenSchema } from '#shared/schemas/tokenSchema.ts'
import type { TokenSchema } from '#shared/schemas/tokenSchema.ts'
import TokenValue from '#client/components/TokenValue.vue'

const items = ref<TokenSchema[]>([])
const loading = ref(false)
const deletingItems = ref<string[]>([])
const tokenValues = computed(() => Object.fromEntries(
    items.value.map(token => [token.name, token.value])
))

const fields = defineFormFields({
    name: {
        component: 'text-field',
        label: $t('Name'),
    },
    value: {
        component: 'text-field',
        label: $t('Value'),
    },
})

const columns = defineColumns<TokenSchema>([
    {
        id: 'name',
        label: $t('Name'),
        field: 'name',
    },
    {
        id: 'source',
        label: $t('Source'),
        field: 'source',
    },
    {
        id: 'value',
        label: $t('Value'),
        field: 'value',
    },
    { id: 'actions' },
])

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try<TokenSchema[]>('/api/design/tokens')

    if (error) {
        return
    }

    items.value = orderBy(response, ['source', 'name'], ['asc', 'asc'])

    loading.value = false
}

async function save(data: TokenSchema) {
    const [error] = await fetcher.try('/api/design/tokens', {
        method: 'PUT',
        data,
    })

    if (error) {
        throw error
    }

    toast.success($t('Saved successfully'))

    await sleep(500)

    window.location.reload()
}

async function destroy(name: string) {
    deletingItems.value.push(name)

    const [error] = await fetcher.try(`/api/design/tokens/${encodeURIComponent(name)}`, { method: 'DELETE', })

    deletingItems.value = deletingItems.value.filter(item => item !== name)

    if (!error) {
        await load()
    }
}

async function refresh() {
    loading.value = true

    const [error] = await fetcher.try('/api/design/tokens/refresh', { method: 'POST' })

    if (!error) {
        await load()
    }

    loading.value = false
}

onMounted(load)
</script>

<template>
    <div class="mb-6 flex">
        <div class="flex-1">
            <PageTitle>{{ $t('Tokens') }}</PageTitle>
            <PageSubtitle>{{ $t('Manage design tokens') }}</PageSubtitle>
        </div>

        <div class="flex items-center gap-2">
            <z-btn
                :handler="refresh"
                variant="outline"
            >
                <Icon name="RefreshCw" />
            </z-btn>

            <DialogForm
                :fields="fields"
                :schema="tokenSchema()"
                :title="$t('Add new token')"
                :description="$t('Create a design token')"
                :handle="save"
            >
                <z-btn>
                    {{ $t('Add new') }}
                </z-btn>
            </DialogForm>
        </div>
    </div>

    <DataTable
        v-model:rows="items"
        v-model:loading="loading"
        :columns="columns"
        hide-pagination
    >
        <template #row-value="{ row }">
            <TokenValue
                :tokens="tokenValues"
                :value="row.value"
            />
        </template>

        <template #row-actions="{ row }">
            <div class="flex items-center justify-end gap-2">
                <DialogForm
                    :title="$t('Edit token')"
                    :description="$t('Update the token type and value')"
                    :handle="save"
                    :schema="tokenSchema()"
                    :fields="{
                        name: { component: 'hidden' },
                        value: fields.value,
                    }"
                    :values="{
                        name: row.name,
                        value: row.value
                    }"
                >
                    <ZBtn
                        variant="ghost"
                        size="icon"
                    >
                        <Icon :name="row.source === 'config' ? 'Edit' : 'Edit2'" />
                    </ZBtn>
                </DialogForm>
                <AlertButton
                    v-if="row.source === 'config'"
                    variant="ghost"
                    size="icon"
                    :loading="deletingItems.includes(row.name)"
                    @confirm="destroy(row.name)"
                >
                    <Icon name="Trash2" />
                </AlertButton>
            </div>
        </template>
    </DataTable>
</template>
