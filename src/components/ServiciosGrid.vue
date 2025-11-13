<template>
  <section class="servicios">
    <h2>{{ titulo }}</h2>
    <div class="grid">
      <div 
        v-for="(card, index) in servicios" 
        :key="index" 
        class="card"
        @click="$router.push(card.ruta)"
      >
        <img :src="card.imagen" :alt="card.titulo" class="card-img" />
        <div class="card-content">
          <h3>{{ card.titulo }}</h3>
          <p>{{ card.descripcion }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ServiciosGrid',
  props: {
    titulo: { type: String, default: 'Servicios Destacados' },
    servicios: { type: Array, required: true }
  }
}
</script>

<style scoped>
.servicios {
  margin: 4rem auto;
  width: 85%;
  text-align: center;
}
.servicios h2 {
  color: #0099cc;
  font-size: 2rem;
  margin-bottom: 2.5rem;
  font-weight: 800;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}
.card {
  position: relative;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 6px 12px rgba(0,0,0,0.08);
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0,0,0,0.15);
}
.card-img {
  width: 100%;
  height: 250px;
  object-fit: cover;
}
.card-content {
  padding: 1.5rem;
  background: white;
}
.card-content h3 {
  color: #006699;
  font-size: 1.3rem;
  margin-bottom: 0.7rem;
  font-weight: 700;
}
.card-content p {
  color: #555;
  font-size: 0.95rem;
  line-height: 1.5;
}
@media (max-width: 768px) {
  .servicios { width: 92%; }
  .servicios h2 { font-size: 1.6rem; }
  .grid { gap: 1rem; }
}
</style>