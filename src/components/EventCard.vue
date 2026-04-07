<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>{{ evento.titulo }}</ion-card-title>
    </ion-card-header>

    <ion-card-content>
      <p>{{ evento.descricao }}</p>
      <ion-button @click="$emit('favoritar', evento)">
        ⭐ Favoritar
      </ion-button>
    </ion-card-content>
  </ion-card>
</template>

<script setup>
defineProps({
  evento: Object
})

defineEmits(['favoritar'])
</script>

<style scoped>
ion-card {
  margin: 10px;
}
</style>