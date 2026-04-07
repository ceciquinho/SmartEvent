<template>
  <ion-page>

 <ion-header>
  <ion-toolbar>
    <ion-buttons slot="start">
      <ion-back-button default-href="/home"></ion-back-button>
    </ion-buttons>
    <ion-title>Perfil</ion-title>
  </ion-toolbar>
</ion-header>

    <ion-content class="ion-padding">

      <ion-input v-model="nome" placeholder="Seu nome"></ion-input>

      <p>Nome: {{ nome }}</p>

      <ion-button expand="block" router-link="/home">
        ⬅ Voltar para Início
      </ion-button>

    </ion-content>
  </ion-page>
</template>

<script setup>
import {
  IonPage,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButton,
  IonInput
} from '@ionic/vue'

import { ref, watch } from 'vue'

const nome = ref('')

watch(nome, (novoValor) => {
  console.log('Nome alterado:', novoValor)
})
</script>

<style scoped>
</style>