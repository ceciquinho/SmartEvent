<template>
  <ion-page>

    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>SmartEvent</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <h2>Descubra eventos incríveis </h2>

      <ion-button expand="block" router-link="/eventos">
        Ver Eventos
      </ion-button>
<ion-button expand="block" color="medium" router-link="/favoritos">
   Ver Favoritos
</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup>
import {
  IonPage,
  IonContent,
  IonButton,
  IonHeader,
  IonToolbar,
  IonTitle
} from '@ionic/vue'
</script>