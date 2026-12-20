<script setup lang="ts">
import { computed, ref } from 'vue'
import { config, defineFormFields, fetcher, useFetch } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, DialogForm, Icon, PageSubtitle, PageTitle, Switch, TextField, ZAlertButton as AlertButton, ZBtn } from '@sidekick-coder/zenith-kit/components'
import { palletSchema } from '#shared/schemas/palletSchema.ts'
import type { PalletCreateSchema, PalletSchema } from '#shared/schemas/palletSchema.ts'
import { parseToken } from '#shared/utils/parseToken.ts'

type PalletListItem = PalletSchema & { source: string }

const { response: items, refresh } = useFetch<PalletListItem[]>('/api/design/pallets', { default: () => [], })

const search = ref('')
const loading = ref(false)
const deletingItems = ref<string[]>([])
const activatingItem = ref<string>()

const active = config.get('design.pallet', null)

const previewTokens = ['primary', 'secondary', 'accent', 'success', 'warning', 'info', 'danger']

const fields = defineFormFields({
    id: {
        component: 'text-field',
        label: $t('ID'),
    },
    name: {
        component: 'text-field',
        label: $t('Name'),
    },
})

const filteredItems = computed(() => {
    const query = search.value.trim().toLowerCase()

    if (!query) {
        return items.value
    }

    return items.value.filter(item => {
        return item.id.toLowerCase().includes(query) || item.name?.toLowerCase().includes(query)
    })
})

async function create(data: PalletCreateSchema) {
    const [error] = await fetcher.try('/api/design/pallets', {
        method: 'PUT',
        data,
    })

    if (error) {
        throw error
    }

    await refresh()
}

async function destroy(id: string) {
    deletingItems.value.push(id)

    const [error] = await fetcher.try(`/api/design/pallets/${encodeURIComponent(id)}`, { method: 'DELETE', })

    deletingItems.value = deletingItems.value.filter(item => item !== id)

    if (!error) {
        await refresh()
    }
}

async function activate(id: string) {
    activatingItem.value = id

    const [error] = await fetcher.try(`/api/design/pallets/${encodeURIComponent(id)}/activate`, { method: 'POST', })

    if (error) {
        activatingItem.value = undefined
        return
    }

    window.location.reload()
}
</script>

<template>
    <div class="mb-6 flex">
        <div class="flex-1">
            <PageTitle>{{ $t('Pallets') }}</PageTitle>
            <PageSubtitle>{{ $t('Manage design pallets') }}</PageSubtitle>
        </div>

        <div class="flex items-center gap-2">
            <TextField
                v-model="search"
                class="max-w-48"
                :placeholder="$t('Search')"
            />
            <DialogForm
                :fields="fields"
                :schema="palletSchema.create()"
                :title="$t('Add new pallet')"
                :description="$t('Create a design pallet')"
                :handle="create"
            >
                <ZBtn>
                    {{ $t('Add new') }}
                </ZBtn>
            </DialogForm>
        </div>
    </div>

    <Card
        v-if="loading"
        class="p-6 text-sm text-muted-foreground"
    >
        {{ $t('Loading...') }}
    </Card>

    <div
        v-else
        class="flex flex-col gap-3"
    >
        <Card
            v-for="row in filteredItems"
            :key="row.id"
            class="p-0"
        >
            <CardContent class="flex items-center gap-6 py-4 px-4">
                <div class="flex flex-col flex-1 gap-2">
                    <div class="min-w-0 flex-1 font-medium text-foreground">
                        {{ row.name || row.id }}
                    </div>

                    <div
                        class="flex gap-1.5"
                    >
                        <div
                            v-for="token in previewTokens"
                            :key="token"
                            class="size-8 rounded border shadow-sm"
                            :style="{ backgroundColor: parseToken(row.tokens, row.tokens[token] || '').value }"
                            :title="token"
                        />
                    </div>
                </div>

                <div class="flex shrink-0 items-center gap-2">
                    <ZBtn
                        v-if="active !== row.id"
                        :loading="activatingItem === row.id"
                        @click="activate(row.id)"
                    >
                        {{ $t('Activate') }}
                    </ZBtn>
                    <ZBtn
                        variant="outline"
                        :to="`/admin/design/pallets/${encodeURIComponent(row.id)}`"
                    >
                        {{ $t('Edit') }}
                    </ZBtn>

                    <AlertButton
                        v-if="row.source === 'user'"
                        variant="ghost"
                        size="icon"
                        :loading="deletingItems.includes(row.id)"
                        @confirm="destroy(row.id)"
                    >
                        <Icon name="Trash2" />
                    </AlertButton>
                </div>
            </CardContent>
        </Card>
    </div>
</template>
