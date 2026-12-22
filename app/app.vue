<template>
  <v-app>
    <v-main>
      <nuxt-page />
    </v-main>
    <v-btn class="ma-2" icon="mdi-theme-light-dark" location="top right" position="absolute"
      @click="$vuetify.theme.cycle()" />

    <bottom-navigation />
  </v-app>
</template>

<script lang="ts" setup>
import BottomNavigation from './components/BottomNavigation.vue';

//
</script>
