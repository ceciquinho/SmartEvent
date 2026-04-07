<template>
  <ion-page>

    <ion-header>
  <ion-toolbar>
    <ion-buttons slot="start">
      <ion-back-button default-href="/eventos"></ion-back-button>
    </ion-buttons>
    <ion-title>Detalhes</ion-title>
  </ion-toolbar>
</ion-header>

    <ion-content class="ion-padding">

      <div v-if="evento">
        <h2>{{ evento.titulo }}</h2>
        <p>{{ evento.descricao }}</p>
        <p>{{ evento.data }}</p>
        <p>{{ evento.local }}</p>

        <ion-button @click="toggle">
          {{ evento.favorito ? 'Desfavoritar' : 'Favoritar' }}
        </ion-button>
      </div>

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

import { useRoute } from 'vue-router'
import { computed } from 'vue'
import { events } from '../data/events'

const route = useRoute()

const evento = computed(() =>
  events.value.find(e => e.id == route.params.id)
)

const toggle = () => {
  evento.value.favorito = !evento.value.favorito
}
</script>