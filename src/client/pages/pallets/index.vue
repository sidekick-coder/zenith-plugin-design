<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { defineColumns, defineFormFields, fetcher } from '@sidekick-coder/zenith-kit/client'
import { DataTable, DialogForm, Icon, PageSubtitle, PageTitle, TextField, ZAlertButton as AlertButton, ZBtn } from '@sidekick-coder/zenith-kit/components'
import { palletSchema } from '#shared/schemas/palletSchema.ts'
import type { PalletCreateSchema, PalletSchema } from '#shared/schemas/palletSchema.ts'

type PalletListItem = PalletSchema & { source: string }

const items = ref<PalletListItem[]>([])
const search = ref('')
const loading = ref(false)
const deletingItems = ref<string[]>([])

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

const columns = defineColumns<PalletSchema>([
    {
        id: 'id',
        label: $t('ID'),
        field: 'id',
    },
    {
        id: 'name',
        label: $t('Name'),
        field: 'name',
    },
    { id: 'actions' },
])

const filteredItems = computed(() => {
    const query = search.value.trim().toLowerCase()

    if (!query) {
        return items.value
    }

    return items.value.filter(item => {
        return item.id.toLowerCase().includes(query) || item.name.toLowerCase().includes(query)
    })
})

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try<PalletListItem[]>('/api/design/pallets')

    if (!error) {
        items.value = response
    }

    loading.value = false
}

async function create(data: PalletCreateSchema) {
    const [error] = await fetcher.try('/api/design/pallets', {
        method: 'PUT',
        data,
    })

    if (error) {
        throw error
    }

    await load()
}

async function destroy(id: string) {
    deletingItems.value.push(id)

    const [error] = await fetcher.try(`/api/design/pallets/${encodeURIComponent(id)}`, { method: 'DELETE', })

    deletingItems.value = deletingItems.value.filter(item => item !== id)

    if (!error) {
        await load()
    }
}

onMounted(load)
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

    <DataTable
        v-model:loading="loading"
        :rows="filteredItems"
        :columns="columns"
        hide-pagination
    >
        <template #row-actions="{ row }">
            <div class="flex items-center justify-end gap-2">
                <ZBtn
                    variant="ghost"
                    size="icon"
                    :to="`/admin/design/pallets/${encodeURIComponent(row.id)}`"
                >
                    <Icon name="Eye" />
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
        </template>
    </DataTable>
</template>
