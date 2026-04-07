<template>
  <ion-header>
  <ion-toolbar>
    <ion-buttons slot="start">
      <ion-back-button default-href="/home"></ion-back-button>
    </ion-buttons>
    <ion-title>Eventos</ion-title>
  </ion-toolbar>
</ion-header>
  <ion-page>
    <ion-content>

      <ion-list>
        <ion-item
  v-for="e in eventos"
  :key="e.id"
  :router-link="`/eventos/${e.id}`"
>
  {{ e.titulo }}
</ion-item>
      </ion-list>

    </ion-content>
  </ion-page>
</template>

<script setup>
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton
} from '@ionic/vue'

import { events } from '../data/events'
import { computed } from 'vue'

// 🔥 ESSA LINHA RESOLVE O PROBLEMA
const eventos = computed(() => events.value)
</script>

<style scoped>
</style>