<template>
    <v-card class="mx-auto my-8 pa-2" max-width="800" rounded="0" elevation="2" style="border-top: 3px solid #3B82F6">
        <v-card-title class="d-flex align-center ga-2 text-h6 font-weight-bold px-4 pt-4 pb-2">
            <v-icon icon="mdi-card-account-mail-outline" size="22" color="#3B82F6" />
            Get in touch
        </v-card-title>

        <v-list class="bg-transparent py-1" lines="two">
            <template v-for="(item, index) in contacts" :key="item.id">
                <v-list-item class="px-4 py-2 mx-2" rounded="0">
                    <template #prepend>
                        <v-avatar :color="item.color" variant="tonal" rounded="0" size="42" class="mr-3">
                            <v-icon :icon="item.icon" size="22" />
                        </v-avatar>
                    </template>

                    <v-list-item-title class="text-subtitle-2 font-weight-bold">
                        {{ item.title }}
                    </v-list-item-title>

                    <v-list-item-subtitle class="text-body-2">
                        {{ item.label }}
                    </v-list-item-subtitle>

                    <template #append>
                        <div class="d-flex align-center ga-2">
                            <v-tooltip v-if="item.copyValue" :text="copiedId === item.id ? 'Copied!' : 'Copy'"
                                location="top">
                                <template #activator="{ props }">
                                    <v-btn v-bind="props" size="small" rounded="0" variant="text"
                                        :icon="copiedId === item.id ? 'mdi-check' : 'mdi-content-copy'"
                                        :color="copiedId === item.id ? '#10B981' : 'medium-emphasis'"
                                        :aria-label="`Copy ${item.title}`" @click="copy(item.id, item.copyValue)" />
                                </template>
                            </v-tooltip>

                            <v-btn size="small" rounded="0" variant="tonal" :color="item.color"
                                :prepend-icon="item.actionIcon" :to="item.internal ? item.href : undefined"
                                :href="item.internal ? undefined : item.href"
                                :target="item.external ? '_blank' : undefined"
                                :rel="item.external ? 'noopener noreferrer' : undefined" min-width="92">
                                {{ item.actionText }}
                            </v-btn>
                        </div>
                    </template>
                </v-list-item>

                <v-divider v-if="index < contacts.length - 1" inset class="mx-4 my-1" />
            </template>
        </v-list>
    </v-card>
</template>

<script setup>
import { ref } from 'vue'

const copiedId = ref(null)
let resetTimer = null

const contacts = [
    {
        id: 'github',
        title: 'GitHub',
        icon: 'mdi-github',
        color: '#3B82F6',
        label: 'github.com/rayenzaafouri',
        href: 'https://github.com/rayenzaafouri',
        copyValue: 'https://github.com/rayenzaafouri',
        actionText: 'Open',
        actionIcon: 'mdi-open-in-new',
        external: true,
    },
    {
        id: 'linkedin',
        title: 'LinkedIn',
        icon: 'mdi-linkedin',
        color: '#0EA5E9',
        label: 'linkedin.com/in/rayenzaafouri',
        href: 'https://linkedin.com/in/rayenzaafouri',
        copyValue: 'https://linkedin.com/in/rayenzaafouri',
        actionText: 'Open',
        actionIcon: 'mdi-open-in-new',
        external: true,
    },
    {
        id: 'email',
        title: 'Email',
        icon: 'mdi-email-outline',
        color: '#10B981',
        label: 'mrayenzaafouri@gmail.com',
        href: 'mailto:mrayenzaafouri@gmail.com',
        copyValue: 'mrayenzaafouri@gmail.com',
        actionText: 'Send',
        actionIcon: 'mdi-send-outline',
    },
    {
        id: 'cv',
        title: 'Curriculum Vitae',
        icon: 'mdi-file-account-outline',
        color: '#8B5CF6',
        label: 'View full CV',
        href: '/cv',
        actionText: 'View',
        actionIcon: 'mdi-arrow-right',
        internal: true,
    },
]

async function copy(id, value) {
    await navigator.clipboard.writeText(value)
    copiedId.value = id
    clearTimeout(resetTimer)
    resetTimer = setTimeout(() => {
        copiedId.value = null
    }, 1800)
}
</script>