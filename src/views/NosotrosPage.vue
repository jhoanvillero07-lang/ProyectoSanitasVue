<template>
  <MiMenu />
  <main class="nosotros-page">
    <PageHeader
      title="Sobre Nosotros"
      subtitle="En Mi EPS trabajamos para ofrecerte servicios de salud con calidad, accesibilidad y confianza. Nuestro objetivo es cuidar de ti y tu familia en cada etapa de la vida."
    />

    <section class="grid">
      <SectionCard title="Misión">
        Brindar servicios de salud oportunos y seguros, promoviendo el bienestar integral de nuestros afiliados y sus familias.
      </SectionCard>

      <SectionCard title="Visión">
        Ser la EPS líder en el país, reconocida por la innovación, la calidad en la atención y el compromiso con la salud de nuestros afiliados.
      </SectionCard>
    </section>

    <ValoresList :items="valores" />
  </main>
</template>

<script>
import MiMenu from '../components/MiMenu.vue'
import PageHeader from '../components/PageHeader.vue'
import SectionCard from '../components/SectionCard.vue'
import ValoresList from '../components/ValoresList.vue'

export default {
  name: 'NosotrosPage',
  components: { MiMenu, PageHeader, SectionCard, ValoresList },
  data() {
    return {
      valores: [
        'Compromiso con la salud',
        'Atención humanizada',
        'Transparencia',
        'Innovación',
        'Responsabilidad social'
      ]
    }
  }
}
</script>

<style scoped>
.nosotros-page { padding:2rem; }
.grid { display:flex; gap:1.2rem; justify-content:center; flex-wrap:wrap; margin-bottom:1.6rem; }
@media (max-width:720px){ .grid { flex-direction:column; align-items:center } }
</style>