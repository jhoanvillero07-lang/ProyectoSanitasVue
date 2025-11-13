<template>
  <div class="home">
    <MiMenu />
    
    <BannerCarrusel :imagenes="imagenesCarrusel" />
    
    <ServiciosGrid 
      titulo="Servicios Destacados"
      :servicios="servicios"
    />
  </div>
</template>

<script>
import MiMenu from '@/components/MiMenu.vue'
import BannerCarrusel from '@/components/BannerCarrusel.vue'
import ServiciosGrid from '@/components/ServiciosGrid.vue'

export default {
  name: 'HomeView',
  components: { MiMenu, BannerCarrusel, ServiciosGrid },
  
  data() {
    return {
      imagenesCarrusel: [
        {
          src: new URL('@/assets/AtencionAfiliado.jpg', import.meta.url).href,
          alt: 'Atención al afiliado',
          titulo: 'Atención personalizada',
          texto: 'Estamos contigo en cada paso de tu atención médica.'
        },
        {
          src: new URL('@/assets/appSanitas.jpg', import.meta.url).href,
          alt: 'App Sanitas',
          titulo: 'Tu salud en tus manos',
          texto: 'Gestiona tus citas y servicios desde nuestra app.'
        },
        {
          src: new URL('@/assets/SanitasOdontologia.jpg', import.meta.url).href,
          alt: 'Odontología Sanitas',
          titulo: 'Cuidamos tu sonrisa',
          texto: 'Los mejores especialistas en salud oral a tu servicio.'
        }
      ],
      servicios: [
        {
          titulo: 'Agendamiento en línea',
          descripcion: 'Programa tus citas médicas de forma rápida y segura.',
          imagen: new URL('@/assets/agendaCita-Colina.jpg', import.meta.url).href,
          ruta: '/Agendacion'
        },
        {
          titulo: 'Consulta de Afiliados',
          descripcion: 'Revisa la información de tus afiliados fácilmente.',
          imagen: new URL('@/assets/Historia-clinica.jpg', import.meta.url).href,
          ruta: '/afiliados'
        },
        {
          titulo: 'Red de atención',
          descripcion: 'Encuentra hospitales, clínicas y puntos de atención.',
          imagen: new URL('@/assets/medical-workers-color-vector-infographic-600nw-2476921917.png', import.meta.url).href,
          ruta: '/red'
        }
      ]
    }
  }
}
</script>

<style scoped>
.home {
  min-height: 100vh;
}
</style>