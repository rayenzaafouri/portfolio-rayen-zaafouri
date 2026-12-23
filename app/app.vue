<template>
  <v-app>
    <div class="app-shell">
      <aside class="app-nav">
        <v-sheet class="app-nav-sheet d-flex align-center justify-center" border>
          <v-navigation-btn v-for="item in items" :key="item.to" :to="item.to" :exact="item.to === '/'"
            :active-icon="item.activeIcon" class="nav-btn" :icon="item.icon" stacked :text="item.text" />
        </v-sheet>
      </aside>

      <v-main class="app-main flex-grow-1 position-relative pa-0">
        <v-btn class="ma-2" icon="mdi-theme-light-dark" variant="text" location="top right" position="absolute"
          style="z-index: 10" @click="$vuetify.theme.cycle()" />

        <div class="page-scroll-container">
          <v-pull-to-refresh :pull-down-threshold="64" @load="handleRefresh">
            <NuxtPage />
          </v-pull-to-refresh>
        </div>
      </v-main>
    </div>
  </v-app>
</template>

<script setup>
const items = [
  { to: '/', text: 'Main', icon: 'mdi-account-details-outline', activeIcon: 'mdi-account-details' },
  { to: '/projects', text: 'Projects', icon: 'mdi-code-block-braces', activeIcon: 'mdi-code-block-braces' },
  { to: '/lab', text: 'Engineering Lab', icon: 'mdi-test-tube', activeIcon: 'mdi-test-tube' },
  { to: '/cv', text: 'Curriculum Vitae', icon: 'mdi-file-account-outline', activeIcon: 'mdi-file-account' },
]

async function handleRefresh({ done }) {
  try {
    await refreshNuxtData()
    done('ok')
  } catch {
    done('error')
  }
}
</script>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: row;
  min-height: 100vh;
  padding: 8px;
  gap: 12px;
}

.app-nav {
  flex-shrink: 0;
  position: sticky;
  top: 8px;
  height: calc(100vh - 16px);
  z-index: 1000;
}

.app-nav-sheet {
  flex-direction: column;
  height: 100%;
  width: 96px;
  padding: 16px 0;
  border-radius: 8px;
}

/* v-pull-to-refresh requires a scrollable wrapper */
.page-scroll-container {
  height: calc(100vh - 16px);
  overflow-y: auto;
}

/* Mobile (Vuetify smAndDown = < 960px) */
@media (max-width: 959.98px) {
  .app-shell {
    flex-direction: column;
    padding: 0;
    gap: 0;
  }

  .app-nav {
    position: fixed;
    top: auto;
    bottom: 0;
    left: 0;
    right: 0;
    height: auto;
  }

  .app-nav-sheet {
    flex-direction: row;
    width: 100%;
    height: auto;
    padding: 4px 8px;
    border-radius: 0;
    border-left: 0;
    border-right: 0;
    border-bottom: 0;
  }

  .nav-btn {
    flex: 1 1 0;
    margin-top: 0 !important;
  }

  .app-main {
    padding-bottom: 84px !important;
  }

  .page-scroll-container {
    height: calc(100dvh - 84px);
  }
}
</style>