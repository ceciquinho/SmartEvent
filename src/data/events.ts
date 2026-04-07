import { ref } from 'vue'

export const events = ref([
  {
    id: 1,
    titulo: "Show de Rock",
    descricao: "Bandas locais agitando a noite.",
    data: "10/05",
    local: "Arena Joinville",
    favorito: false
  },
  {
    id: 2,
    titulo: "Workshop de Vue.js",
    descricao: "Aprenda Vue.js na prática.",
    data: "15/05",
    local: "Senai",
    favorito: false
  },
  {
    id: 3,
    titulo: "Feira de Tecnologia",
    descricao: "Novidades do mundo tech.",
    data: "20/05",
    local: "Centro de Convenções",
    favorito: false
  },
  {
    id: 4,
    titulo: "Campeonato de Futebol",
    descricao: "Times locais disputando o título.",
    data: "22/05",
    local: "Estádio Municipal",
    favorito: false
  },
  {
    id: 5,
    titulo: "Palestra de Empreendedorismo",
    descricao: "Como crescer no digital.",
    data: "25/05",
    local: "Auditório Central",
    favorito: false
  },
  {
    id: 6,
    titulo: "Festival de Comida",
    descricao: "Comidas de várias culturas.",
    data: "28/05",
    local: "Praça Central",
    favorito: false
  }
])