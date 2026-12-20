<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { defineColumns, defineFormFields, fetcher } from '@sidekick-coder/zenith-kit/client'
import { DataTable, DialogForm, Icon, PageSubtitle, PageTitle, ZAlertButton as AlertButton, ZBtn, Switch } from '@sidekick-coder/zenith-kit/components'
import { fontSchema } from '#shared/schemas/fontSchema.ts'
import type { FontSchema } from '#shared/schemas/fontSchema.ts'

const items = ref<FontSchema[]>([])
const loading = ref(false)
const deletingItems = ref<string[]>([])
const togglingItems = ref<string[]>([])

const fields = defineFormFields({
    id: { component: 'hidden', },
    name: {
        component: 'text-field',
        label: $t('Name'),
    },
    description: {
        component: 'text-field',
        label: $t('Description'),
    },
})

const columns = defineColumns<FontSchema>([
    {
        id: 'enabled',
        label: $t('Enabled'),
        field: 'enabled',
    },
    {
        id: 'name',
        label: $t('Name'),
        field: 'name',
    },
    {
        id: 'description',
        label: $t('Description'),
        field: 'description',
    },
    {
        id: 'source',
        label: $t('Source'),
        field: 'source',
    },
    { id: 'actions' },
])

const sortedItems = computed(() => [...items.value].sort((a, b) => a.name.localeCompare(b.name)))

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try<FontSchema[]>('/api/design/fonts')

    if (error) {
        loading.value = false
        return
    }

    items.value = response
    loading.value = false
}

async function save(data: FontSchema) {
    const id = data.id || data.name.trim().toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
    const [error] = await fetcher.try('/api/design/fonts', {
        method: 'PUT',
        data: {
            ...data,
            id,
        },
    })

    if (!error) {
        await load()
    }
}

async function destroy(id: string) {
    deletingItems.value.push(id)

    const [error] = await fetcher.try(`/api/design/fonts/${encodeURIComponent(id)}`, { method: 'DELETE', })

    deletingItems.value = deletingItems.value.filter(item => item !== id)

    if (!error) {
        await load()
    }
}

async function toggle(id: string) {
    togglingItems.value.push(id)

    const [error, response] = await fetcher.try<FontSchema>(`/api/design/fonts/${encodeURIComponent(id)}/toggle`, { method: 'POST', })

    togglingItems.value = togglingItems.value.filter(item => item !== id)

    if (!error) {
        const font = items.value.find(item => item.id === id)

        if (font) {
            font.enabled = response.enabled
        }
    }
}

onMounted(load)
</script>

<template>
    <div class="mb-6 flex">
        <div class="flex-1">
            <PageTitle>{{ $t('Fonts') }}</PageTitle>
            <PageSubtitle>{{ $t('Manage design fonts') }}</PageSubtitle>
        </div>

        <DialogForm
            :fields="fields"
            :schema="fontSchema()"
            :values="{ id: '' }"
            :title="$t('Add new font')"
            :description="$t('Create a design font')"
            :handle="save"
        >
            <ZBtn>
                {{ $t('Add new') }}
            </ZBtn>
        </DialogForm>
    </div>

    <DataTable
        v-model:loading="loading"
        :rows="sortedItems"
        :columns="columns"
        hide-pagination
    >
        <template #row-enabled="{ row }">
            <Switch
                :model-value="row.enabled"
                :label="$t('Active')"
                :disabled="togglingItems.includes(row.id)"
                @update:model-value="toggle(row.id)"
            />
        </template>

        <template #row-actions="{ row }">
            <div class="flex items-center justify-end gap-2">
                <DialogForm
                    :title="$t('Edit font')"
                    :description="$t('Update the font name and description')"
                    :handle="save"
                    :schema="fontSchema()"
                    :fields="{
                        id: { component: 'hidden' },
                        name: fields.name,
                        description: fields.description,
                    }"
                    :values="row"
                >
                    <ZBtn
                        variant="ghost"
                        size="icon"
                    >
                        <Icon :name="row.source === 'user' ? 'Edit' : 'Edit2'" />
                    </ZBtn>
                </DialogForm>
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
