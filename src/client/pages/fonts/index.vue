<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { defineColumns, defineFormFields, fetcher } from '@sidekick-coder/zenith-kit/client'
import { ZDataTable as DataTable, DialogForm, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, Icon, PageSubtitle, PageTitle, ZAlertButton as AlertButton, ZBtn, Switch } from '@sidekick-coder/zenith-kit/components'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { fontSchema } from '#shared/schemas/fontSchema.ts'
import type { FontSchema } from '#shared/schemas/fontSchema.ts'

const items = ref<FontSchema[]>([])
const loading = ref(false)
const deletingItems = ref<string[]>([])
const togglingItems = ref<string[]>([])
const googleFontDialogOpen = ref(false)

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

const googleFontFields = defineFormFields({
    name: {
        component: 'text-field',
        label: $t('Font name'),
    },
})
const googleFontSchema = validator.create(v => v.object({ name: v.string(), }))

const columns = defineColumns<FontSchema>([
    {
        id: 'enabled',
        field: 'enabled',
        class: 'max-w-4',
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

async function save(data: Omit<FontSchema, 'source'>) {
    const [error] = await fetcher.try('/api/design/fonts', {
        method: 'PUT',
        data: data,
    })

    if (!error) {
        await load()
    }
}

async function addGoogleFont(data: { name: string }) {
    const name = data.name.trim()
    const id = name.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')

    const family = encodeURIComponent(name).replace(/%20/g, '+')

    await save({
        id,
        name,
        description: `${name} Google Font`,
        enabled: false,
        face: [],
        link: [
            {
                id: 'google-fonts-api',
                rel: 'preconnect',
                href: 'https://fonts.googleapis.com',
            },
            {
                id: 'google-fonts-static',
                rel: 'preconnect',
                crossorigin: true,
                href: 'https://fonts.gstatic.com',
            },
            {
                id: `font-${id}`,
                rel: 'stylesheet',
                href: `https://fonts.googleapis.com/css2?family=${family}:ital,wght@0,100..900;1,100..900&display=swap`,
            },
        ],
    })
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

        <div class="flex items-center gap-2">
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
            <DropdownMenu>
                <DropdownMenuTrigger as-child>
                    <ZBtn
                        variant="outline"
                        size="icon"
                    >
                        <Icon name="MoreVertical" />
                    </ZBtn>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem @select="googleFontDialogOpen = true">
                        {{ $t('Add Google Font') }}
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
            <DialogForm
                v-model:open="googleFontDialogOpen"
                :fields="googleFontFields"
                :schema="googleFontSchema"
                :title="$t('Add Google Font')"
                :description="$t('Create a font from Google Fonts')"
                :handle="addGoogleFont"
            />
        </div>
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
                <ZBtn
                    variant="ghost"
                    size="icon"
                    :to="`/admin/design/fonts/${row.id}`"
                >
                    <Icon :name="row.source === 'user' ? 'Edit' : 'Edit2'" />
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
