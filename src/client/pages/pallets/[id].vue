<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { fetcher, useForm, useRoute, useRouteQuery, useRouter } from '@sidekick-coder/zenith-kit/client'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, FormTextField, PageSubtitle, PageTitle, Tabs, TabsContent, TabsList, TabsTrigger, TextField, ZBtn } from '@sidekick-coder/zenith-kit/components'
import { palletSchema } from '#shared/schemas/palletSchema.ts'
import type { PalletSchema, PalletUpdateSchema } from '#shared/schemas/palletSchema.ts'
import PalletOptions from '#client/components/PalletOptions.vue'
import PalletTokens from '#client/components/PalletTokens.vue'

const route = useRoute()
const router = useRouter()
const tab = useRouteQuery('tab', 'tokens')
const pallet = ref<PalletSchema>()
const loading = ref(false)
const saving = ref(false)
const { handleSubmit, setValues } = useForm(palletSchema.update())

const editable = computed(() => pallet.value?.source === 'user')

async function load() {
    loading.value = true

    const [error, response] = await fetcher.try<PalletSchema[]>('/api/design/pallets')

    if (error) {
        loading.value = false
        return
    }

    const found = response.find(item => item.id === route.params.id)

    if (!found) {
        await router.replace('/admin/design/pallets')
        return
    }

    pallet.value = found
    setValues({ name: found.name })
    loading.value = false
}

async function save(data: PalletSchema) {
    if (!pallet.value || !editable.value) {
        return
    }

    saving.value = true

    const [error] = await fetcher.try('/api/design/pallets', {
        method: 'PUT',
        data: {
            ...pallet.value,
            ...data,
            source: undefined,
        },
    })

    saving.value = false

    if (!error) {
        await load()
    }
}

const saveDetails = handleSubmit(async (data: PalletUpdateSchema) => {
    if (!pallet.value) {
        return
    }

    await save({
        ...pallet.value,
        ...data,
    })
})

onMounted(load)
</script>

<template>
    <div
        v-if="pallet"
        class="flex flex-wrap [&>*]:px-4 gap-y-4 -mx-4"
    >
        <div class="w-full flex items-center justify-between">
            <div>
                <PageTitle>{{ pallet.name || pallet.id || $t('Pallet') }}</PageTitle>
                <PageSubtitle>{{ $t('Manage pallet details and tokens') }}</PageSubtitle>
            </div>
        </div>

        <div class="w-full xl:w-4/12 2xl:w-3/12 flex flex-col space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>{{ $t('Details') }}</CardTitle>
                    <CardDescription>{{ $t('Pallet information') }}</CardDescription>
                </CardHeader>
                <form
                    class="space-y-4"
                    @submit.prevent="saveDetails"
                >
                    <CardContent class="space-y-4">
                        <TextField
                            :label="$t('ID')"
                            :model-value="pallet.id"
                            :readonly="true"
                        />
                        <TextField
                            :label="$t('Source')"
                            :model-value="pallet.source"
                            :readonly="true"
                        />
                        <FormTextField
                            name="name"
                            :label="$t('Name')"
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
                </form>
            </Card>
        </div>

        <div class="w-full xl:w-8/12 2xl:w-9/12 flex flex-col space-y-6">
            <Tabs
                v-model="tab"
                class="w-full"
            >
                <TabsList>
                    <TabsTrigger value="options">
                        {{ $t('Options') }}
                    </TabsTrigger>
                    <TabsTrigger value="tokens">
                        {{ $t('Tokens') }}
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="options">
                    <PalletOptions
                        v-if="pallet"
                        v-model:pallet="pallet"
                    />
                </TabsContent>
                <TabsContent value="tokens">
                    <PalletTokens
                        v-if="pallet"
                        v-model:pallet="pallet"
                    />
                </TabsContent>
            </Tabs>
        </div>
    </div>

    <Card
        v-else-if="loading"
        class="p-6 text-sm text-muted-foreground"
    >
        {{ $t('Loading...') }}
    </Card>
</template>
