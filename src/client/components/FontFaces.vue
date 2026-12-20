<script setup lang="ts">
import { computed, ref } from 'vue'
import { defineColumns, defineFormFields, fetcher } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, DataTable, DialogForm, Icon, ZAlertButton as AlertButton, ZBtn } from '@sidekick-coder/zenith-kit/components'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import type { FontSchema } from '#shared/schemas/fontSchema.ts'

interface FontFace {
    id: string
    src: string
    weight: number
    style: string
    format: string
}

const font = defineModel<FontSchema>('font', { required: true })
const saving = ref(false)
const deleting = ref<string[]>([])
const editable = computed(() => font.value.source === 'user')
const faces = computed(() => font.value.face ?? [])

const fields = defineFormFields({
    id: {
        component: 'text-field',
        label: $t('ID') 
    },
    src: {
        component: 'text-field',
        label: $t('Source') 
    },
    weight: {
        component: 'text-field',
        label: $t('Weight'),
        type: 'number' 
    },
    style: {
        component: 'text-field',
        label: $t('Style') 
    },
    format: {
        component: 'text-field',
        label: $t('Format') 
    },
})

const schema = validator.create(v => v.object({
    id: v.string(),
    src: v.string(),
    weight: v.number(),
    style: v.string(),
    format: v.string(),
}))

const columns = defineColumns<FontFace>([
    {
        id: 'id',
        label: $t('ID'),
        field: 'id' 
    },
    {
        id: 'src',
        label: $t('Source'),
        field: 'src' 
    },
    {
        id: 'weight',
        label: $t('Weight'),
        field: 'weight' 
    },
    {
        id: 'style',
        label: $t('Style'),
        field: 'style' 
    },
    {
        id: 'format',
        label: $t('Format'),
        field: 'format' 
    },
    { id: 'actions' },
])

async function save(data: FontFace, previous?: FontFace) {
    const next = [...faces.value]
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
            face: next,
            source: undefined,
        },
    })
    saving.value = false

    if (!error) {
        font.value = {
            ...font.value,
            face: next 
        }
    }
}

async function remove(face: FontFace) {
    deleting.value.push(face.id)
    await save({ ...face }, face)
    deleting.value = deleting.value.filter(item => item !== face.id)
}
</script>

<template>
    <Card>
        <CardHeader class="flex items-center">
            <div class="flex-1">
                <CardTitle>{{ $t('Faces') }}</CardTitle>
                <CardDescription>{{ $t('Font face definitions') }}</CardDescription>
            </div>
            <DialogForm
                v-if="editable"
                :fields="fields"
                :schema="schema"
                :title="$t('Add face')"
                :description="$t('Add a font face definition')"
                :handle="(data) => save(data)"
            >
                <ZBtn :loading="saving">{{ $t('Add new') }}</ZBtn>
            </DialogForm>
        </CardHeader>
        <CardContent>
            <DataTable
                :rows="faces"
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
                            :title="$t('Edit face')"
                            :description="$t('Update the font face definition')"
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
                            :loading="deleting.includes(row.id)"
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
