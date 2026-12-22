<template>
  <v-app>
    <div class="d-flex" :class="isBottom ? 'flex-column' : 'flex-row pa-2 ga-3'" style="min-height: 100vh">
      <!-- Left sidebar (desktop) / Bottom pinned bar (mobile) -->
      <aside class="flex-shrink-0" :style="isBottom
        ? 'position: fixed; bottom: 0; left: 0; right: 0; z-index: 1000;'
        : 'position: sticky; top: 8px; height: calc(100vh - 16px);'">
        <v-sheet :rounded="isBottom ? 0 : 'lg'" :border="isBottom ? 't' : true" :class="[
          'd-flex align-center justify-center',
          isBottom ? 'flex-row py-1 px-2 w-100' : 'flex-column h-100 py-4',
        ]" :width="isBottom ? '100%' : stacked ? 96 : 220">
          <v-navigation-btn v-for="item in items" :key="item.to" :to="item.to" :exact="item.to === '/'"
            :active-icon="item.activeIcon" :class="{ 'flex-1-1-0 mt-0': isBottom }" :icon="item.icon" :stacked="stacked"
            :text="item.text" />
        </v-sheet>
      </aside>

      <!-- Main content -->
      <v-main class="flex-grow-1 position-relative pa-0"
        :style="isBottom ? 'padding-bottom: 84px !important;' : undefined">
        <v-btn class="ma-2" icon="mdi-theme-light-dark" variant="text" location="top right" position="absolute"
          style="z-index: 10" @click="$vuetify.theme.cycle()" />

        <nuxt-page />
      </v-main>
    </div>
  </v-app>
</template>

<script setup>
import { computed, shallowRef } from 'vue'
import { useDisplay } from 'vuetify'

const { smAndDown } = useDisplay()
const isBottom = computed(() => smAndDown.value)
const stacked = shallowRef(true)

const items = [
  { to: '/', text: 'Main', icon: 'mdi-account-details-outline', activeIcon: 'mdi-account-details' },
  { to: '/projects', text: 'Projects', icon: 'mdi-code-block-braces', activeIcon: 'mdi-code-block-braces' },
  { to: '/lab', text: 'Engineering Lab', icon: 'mdi-test-tube', activeIcon: 'mdi-test-tube' },
  { to: '/cv', text: 'Curriculum Vitae', icon: 'mdi-file-account-outline', activeIcon: 'mdi-file-account' },
]
</script>