<template>
    <v-app>
        <div class="d-flex pa-2 ga-3" :class="horizontal ? 'flex-column' : 'flex-row'" style="min-height: 100vh">
            <v-main class="flex-grow-1 position-relative pa-0">
                <v-btn class="ma-2" icon="mdi-theme-light-dark" variant="text" location="top right" position="absolute"
                    style="z-index: 10" @click="$vuetify.theme.cycle()" />

                <nuxt-page />
            </v-main>

            <aside class="flex-shrink-0"
                :style="horizontal ? undefined : 'position: sticky; top: 8px; height: calc(100vh - 16px)'">
                <v-sheet rounded="lg" border :class="[
                    'd-flex align-center justify-center',
                    horizontal ? 'flex-row py-2' : 'flex-column h-100 py-4',
                ]" :width="horizontal ? undefined : stacked ? 96 : 220">
                    <v-navigation-btn v-for="item in items" :key="item.to" :to="item.to" :exact="item.to === '/'"
                        :active-icon="item.activeIcon" :class="{ 'flex-1-1-0 mt-0': horizontal }" :icon="item.icon"
                        :stacked="stacked" :text="item.text" />
                </v-sheet>
            </aside>
        </div>
    </v-app>
</template>

<script setup>
import { shallowRef } from 'vue'

const stacked = shallowRef(true)
const horizontal = shallowRef(false)

const items = [
    { to: '/', text: 'Main', icon: 'mdi-account-details-outline', activeIcon: 'mdi-account-details' },
    { to: '/projects', text: 'Projects', icon: 'mdi-code-block-braces', activeIcon: 'mdi-code-block-braces' },
    { to: '/lab', text: 'Engineering Lab', icon: 'mdi-test-tube', activeIcon: 'mdi-test-tube' },
    { to: '/cv', text: 'Curriculum Vitae', icon: 'mdi-file-account-outline', activeIcon: 'mdi-file-account' },
]
</script>