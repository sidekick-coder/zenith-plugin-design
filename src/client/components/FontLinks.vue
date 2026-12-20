<script setup lang="ts">
import { computed, ref } from 'vue'
import { defineColumns, defineFormFields, fetcher } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, DataTable, DialogForm, Icon, ZAlertButton as AlertButton, ZBtn } from '@sidekick-coder/zenith-kit/components'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { FontSchema } from '#shared/schemas/fontSchema.ts'

interface FontLink {
    id?: string
    rel: string
    href: string
    crossorigin?: boolean
}

const font = defineModel<FontSchema>('font', { required: true })
const saving = ref(false)
const deleting = ref<string[]>([])
const editable = computed(() => font.value.source === 'user')
const links = computed(() => font.value.link ?? [])

const fields = defineFormFields({
    id: {
        component: 'text-field',
        label: $t('ID'),
    },
    rel: {
        component: 'text-field',
        label: $t('Relation'),
    },
    href: {
        component: 'text-field',
        label: $t('URL'),
    },
    crossorigin: {
        component: 'switch',
        label: $t('Cross-origin'),
    },
})

const schema = validator.create(v => v.object({
    id: v.optional(v.string(), ''),
    rel: v.string(),
    href: v.string(),
    crossorigin: v.optional(v.boolean()),
}))

const columns = defineColumns<FontLink>([
    {
        id: 'id',
        label: $t('ID'),
        field: 'id',
    },
    {
        id: 'rel',
        label: $t('Relation'),
        field: 'rel' 
    },
    {
        id: 'href',
        label: $t('URL'),
        field: 'href' 
    },
    { id: 'actions' },
])

async function save(data: FontLink, previous?: FontLink) {
    const next = [...links.value]
    const index = previous ? next.indexOf(previous) : -1

    if (index === -1) {
        next.push(data)
    } else {
        next[index] = data
    }

    saving.value = true
    const [error] = await fetcher.try('/api/design/fonts', {
        method: 'PUT',
        data: {
            ...font.value,
            link: next,
            source: undefined,
        },
    })
    saving.value = false

    if (!error) {
        font.value = {
            ...font.value,
            link: next 
        }
    }
}

async function remove(link: FontLink) {
    deleting.value.push(link.href)
    await save({ ...link }, link)
    deleting.value = deleting.value.filter(item => item !== link.href)
}
</script>

<template>
    <Card>
        <CardHeader class="flex items-center">
            <div class="flex-1">
                <CardTitle>{{ $t('Links') }}</CardTitle>
                <CardDescription>{{ $t('Font resource links') }}</CardDescription>
            </div>
            <DialogForm
                v-if="editable"
                :fields="fields"
                :schema="schema"
                :title="$t('Add link')"
                :description="$t('Add a font resource link')"
                :handle="(data) => save(data)"
            >
                <ZBtn :loading="saving">{{ $t('Add new') }}</ZBtn>
            </DialogForm>
        </CardHeader>
        <CardContent>
            <DataTable
                :rows="links"
                :columns="columns"
                hide-pagination
            >
                <template #row-actions="{ row }">
                    <div
                        v-if="editable"
                        class="flex items-center justify-end gap-2"
                    >
                        <DialogForm
                            :fields="fields"
                            :schema="schema"
                            :values="row"
                            :title="$t('Edit link')"
                            :description="$t('Update the font resource link')"
                            :handle="(data) => save(data, row)"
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
                            :loading="deleting.includes(row.href)"
                            @confirm="remove(row)"
                        >
                            <Icon name="Trash2" />
                        </AlertButton>
                    </div>
                </template>
            </DataTable>
        </CardContent>
    </Card>
</template>
