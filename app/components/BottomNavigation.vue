<template>
    <div>
        <v-layout style="height: 64px">
            <v-bottom-navigation :mode="mode === 'vertical' ? undefined : mode" height="64">
                <v-navigation-btn v-for="item in items" :key="item.to" :to="item.to" :active-icon="item.activeIcon"
                    :icon="item.icon" :text="item.text" />
            </v-bottom-navigation>
        </v-layout>
    </div>
</template>

<script setup>
import { shallowRef } from 'vue'

const mode = shallowRef('horizontal')
const items = [
    { to: '/', text: 'Main', icon: 'mdi-account-details-outline', activeIcon: 'mdi-account-details' },
    { to: '/projects', text: 'Projects', icon: 'mdi-code-block-braces', activeIcon: 'mdi-code-block-braces' },
    { to: '/lab', text: 'Engineering Lab', icon: 'mdi-test-tube', activeIcon: 'mdi-test-tube' },
    { to: '/cv', text: 'Curriculum Vitae', icon: 'mdi-file-account-outline', activeIcon: 'mdi-file-account' },
]
</script>