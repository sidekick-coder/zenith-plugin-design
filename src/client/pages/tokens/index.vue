<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { defineColumns, defineFormFields, fetcher, toast, useRouteQuery } from '@sidekick-coder/zenith-kit/client'
import { DataTable, DialogForm, Icon, PageSubtitle, PageTitle, TextField, ZAlertButton as AlertButton, ZBtn, ZSelect } from '@sidekick-coder/zenith-kit/components'
import { sleep } from '@sidekick-coder/zenith-kit/shared'
import { orderBy } from 'lodash-es'
import { tokenSchema } from '#shared/schemas/tokenSchema.ts'
import type { TokenSchema } from '#shared/schemas/tokenSchema.ts'
import TokenValue from '#client/components/TokenValue.vue'
import { parseToken, getTokenType } from '#shared/utils/parseToken.ts'

const items = ref<TokenSchema[]>([])
const loading = ref(false)
const deletingItems = ref<string[]>([])
const search = useRouteQuery('search', '')
const sourceFilter = useRouteQuery<string, string[]>('source', '', {
    transform: {
        get: (value) => value.split(',').filter(Boolean),
        set: (value) => value.join(','),
    }
})

const typeFilter = useRouteQuery<string, string[]>('value_type', '', {
    transform: {
        get: (value) => value.split(',').filter(Boolean),
        set: (value) => value.join(','),
    }
})

const sources = ref<{ value: string, label: string }[]>([])
const types = ref<{ value: string, label: string }[]>([])
const tokenValues = computed(() => Object.fromEntries(
    items.value.map(token => [token.name, token.value])
))

const filtered = computed(() => items.value.filter(token => {
    const type = getTokenType(token.value)
    const query = search.value.trim().toLowerCase()

    let result = true

    if (query) {
        result = token.name.toLowerCase().includes(query) || token.value.toLowerCase().includes(query)
    }

    if (sourceFilter.value.length) {
        result = result && sourceFilter.value.includes(token.source || '')
    }

    if (typeFilter.value.length) {
        result = result && typeFilter.value.includes(type)
    }

    return result
}))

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

    sources.value = response
        .map(token => token.source || '')
        .filter(source => source !== '')
        .filter((source, index, self) => self.indexOf(source) === index)
        .map(source => ({
            value: source,
            label: source,
        }))

    types.value = response
        .map(token => parseToken(tokenValues.value, token.value).type)
        .filter((type, index, self) => self.indexOf(type) === index)
        .map(type => ({
            value: type,
            label: type,
        }))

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

        <div class="flex items-center gap-3">
            <TextField
                v-model="search"
                class="w-44"
                :placeholder="$t('Search')"
            />
            <ZSelect
                v-model="sourceFilter"
                class="w-40"
                :options="sources"
                :placeholder="$t('All sources')"
                multiple
                clearable
            />
            <ZSelect
                v-model="typeFilter"
                class="w-40"
                :options="types"
                :placeholder="$t('All types')"
                multiple
                clearable
            />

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
        v-model:loading="loading"
        :rows="filtered"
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
                        <Icon :name="row.source === 'custom' ? 'Edit' : 'Edit2'" />
                    </ZBtn>
                </DialogForm>
                <AlertButton
                    v-if="row.source === 'custom'"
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
