<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { fetcher, useForm, useRoute, useRouteQuery, useRouter } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, FormTextField, PageSubtitle, PageTitle, Tabs, TabsContent, TabsList, TabsTrigger, TextField, ZBtn } from '@sidekick-coder/zenith-kit/components'
import { validator } from '@sidekick-coder/zenith-kit/shared'
import { fontSchema } from '#shared/schemas/fontSchema.ts'
import type { FontSchema } from '#shared/schemas/fontSchema.ts'
import FontFaces from '#client/components/FontFaces.vue'
import FontContext from '#client/components/FontContext.vue'
import FontLinks from '#client/components/FontLinks.vue'

const route = useRoute()
const router = useRouter()
const tab = useRouteQuery('tab', 'links')
const font = ref<FontSchema>()
const loading = ref(false)
const saving = ref(false)
const editable = computed(() => font.value?.source === 'user')
const { handleSubmit, setValues } = useForm(validator.create(v => v.object({
    name: v.string(),
    description: v.optional(v.string(), ''),
})))

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try<FontSchema[]>('/api/design/fonts')

    if (error) {
        loading.value = false
        return
    }

    const found = response.find(item => item.id === route.params.id)

    if (!found) {
        await router.replace('/admin/design/fonts')
        return
    }

    font.value = found
    setValues({
        name: found.name,
        description: found.description,
    })
    loading.value = false
}

const saveDetails = handleSubmit(async data => {
    if (!font.value || !editable.value) {
        return
    }

    saving.value = true
    const [error] = await fetcher.try('/api/design/fonts', {
        method: 'PUT',
        data: {
            ...font.value,
            ...data,
            source: undefined,
        },
    })
    saving.value = false

    if (!error) {
        await load()
    }
})

onMounted(load)
</script>

<template>
    <form
        v-if="font"
        class="flex flex-wrap [&>*]:px-4 gap-y-4 -mx-4"
        @submit.prevent="saveDetails"
    >
        <div class="w-full flex items-center justify-between">
            <div>
                <PageTitle>{{ font.name || font.id }}</PageTitle>
                <PageSubtitle>{{ $t('Manage font details, links, faces, and context') }}</PageSubtitle>
            </div>
        </div>

        <div class="w-full xl:w-4/12 2xl:w-3/12 flex flex-col space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>{{ $t('Details') }}</CardTitle>
                    <CardDescription>{{ $t('Font information') }}</CardDescription>
                </CardHeader>

                <CardContent class="space-y-4">
                    <TextField
                        :label="$t('ID')"
                        :model-value="font.id"
                        :readonly="true"
                    />
                    <TextField
                        :label="$t('Source')"
                        :model-value="font.source"
                        :readonly="true"
                    />
                    <FormTextField
                        name="name"
                        :label="$t('Name')"
                        :readonly="!editable"
                    />
                    <FormTextField
                        name="description"
                        :label="$t('Description')"
                        :readonly="!editable"
                    />
                </CardContent>
                <CardFooter
                    v-if="editable"
                    class="flex justify-end"
                >
                    <ZBtn
                        type="submit"
                        :loading="saving"
                    >
                        {{ $t('Save') }}
                    </ZBtn>
                </CardFooter>
            </Card>
        </div>

        <div class="w-full xl:w-8/12 2xl:w-9/12 flex flex-col space-y-6">
            <Tabs
                v-model="tab"
                class="w-full"
            >
                <TabsList>
                    <TabsTrigger value="links">
                        {{ $t('Links') }}
                    </TabsTrigger>
                    <TabsTrigger value="faces">
                        {{ $t('Faces') }}
                    </TabsTrigger>
                    <TabsTrigger value="context">
                        {{ $t('Context') }}
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="links">
                    <FontLinks v-model:font="font" />
                </TabsContent>
                <TabsContent value="faces">
                    <FontFaces v-model:font="font" />
                </TabsContent>
                <TabsContent value="context">
                    <FontContext v-model:font="font" />
                </TabsContent>
            </Tabs>
        </div>
    </form>

    <Card
        v-else-if="loading"
        class="p-6 text-sm text-muted-foreground"
    >
        {{ $t('Loading...') }}
    </Card>
</template>
