import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import NosotrosPage from '../views/NosotrosPage.vue'
import Contactanos from '../views/Contactanos.vue';
import IniciodeSesion from '../views/IniciodeSesion.vue';
import RedAtencion from '../views/RedAtencion.vue';
import MisAfiliaciones from '../views/MisAfiliaciones.vue';
import LosAfiliados from '../views/LosAfiliados.vue';
import MisEmpleadores from '../views/MisEmpleadores.vue';
import LaRedDeAtencion from '../views/LaRedDeAtencion.vue';
import AgendarCitas from '../views/AgendarCitas.vue';
import RegistroUsuario from '../views/RegistroUsuario.vue';
import ServiceCard from '../views/ServiceCard.vue';
const routes = [
{
    path: '/',
    name: 'home',
    component: HomeView
},
{
    path: '/nosotros',
    name: 'nosotros',
    component: NosotrosPage
},
{
    path: '/login',
    name: 'login',
    component: IniciodeSesion
},
{
    path: '/contactanos',
    name: 'contactanos',
    component: Contactanos
},
{
    path: '/afiliaciones',
    name: 'afiliaciones',
    component: MisAfiliaciones ,
},
{
  path: '/red-atencion',
  name: 'redAtencion',
  component: RedAtencion,
},
{
  path: '/afiliados',
  name: 'Afiliados',
  component: LosAfiliados,
},
{
  path: '/empleadores',
  name: 'empleadores',
  component: MisEmpleadores,
},
{
  path: '/red',
  name: 'redAtencion',
  component: LaRedDeAtencion,
},
{
  path: '/Agendacion',
  name: 'agendarCitas',
  component: AgendarCitas,

},
{
  path: '/registro',
  name: 'registroUsuario',
  component: RegistroUsuario,
},
{
  path: '/servicios',
  name: 'servicios',
  component: ServiceCard,
},

  {
    path: '/about',
    name: 'about',
    
    component: () => import('../views/AboutView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
