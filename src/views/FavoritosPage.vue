<template>
  <ion-page>

    <ion-header>
  <ion-toolbar>
    <ion-buttons slot="start">
      <ion-back-button default-href="/home"></ion-back-button>
    </ion-buttons>
    <ion-title>Favoritos</ion-title>
  </ion-toolbar>
</ion-header>

    <ion-content class="ion-padding">

      <p v-if="favoritos.length === 0">
        Nenhum evento favoritado 😢
      </p>

      <ion-list v-else>
        <ion-item v-for="e in favoritos" :key="e.id">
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

import { computed } from 'vue'
import { events } from '../data/events'

const favoritos = computed(() =>
  events.value.filter(e => e.favorito)
)
</script>