import DiretorDetalhes from '@/views/DiretorDetalhes.vue'
import DiretoresLista from '@/views/DiretoresLista.vue'
import FilmeDetalhes from '@/views/FilmeDetalhes.vue'
import FilmesLista from '@/views/FilmesLista.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'Filmes',
      path:'/filmes',
      component: FilmesLista
    },
    {
      name: 'DetalhesFilmes',
      path:'/filmesdetalhes/:id',
      component: FilmeDetalhes
    },
    {
      name:'Diretores',
      path:'/diretores',
      component: DiretoresLista
    },
    {
      name:'DetalhesDiretores',
      path:'/diretordetalhe/:id',
      component: DiretorDetalhes
    }
    
  ],
})

export default router
