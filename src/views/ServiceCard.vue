<template>
  <div class="services-page">
    <MiMenu />
    <main class="services-content">
      <section class="hero-section">
        <div class="hero-text">
          <h2 class="hero-title">Todos tus Trámites de Salud, Aquí.</h2>
          <p class="hero-subtitle">Nos dedicamos a cuidar tu salud y la de los tuyos. Aquí puedes gestionar tu plan, agendar citas y acceder a toda nuestra red de servicios. </p>
        </div>
        <div class="hero-image">
          <div class="placeholder-image">Imagen de Equipo Profesional</div>
        </div>
      </section>

      <h3 class="section-title">Servicios Destacados</h3>

      <section class="featured-cards">
        <FeaturedServiceCard v-for="service in services" :key="service.id" :service="service" />
      </section>
      
      </main>
  </div>
</template>

<script>
import MiMenu from '@/components/MiMenu.vue'

export default {
  name: 'ServiceCard',
  components: {
    MiMenu
  }
}
</script>

<style scoped>

.services-content {
    padding-top: 20px;
}

.hero-section {
    max-width: 1200px;
    margin: 40px auto;
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 40px;
}

.hero-text {
    max-width: 60%;
}

.hero-title {
    font-size: 2.5em;
    color: #007bff; 
    margin-bottom: 10px;
}

.hero-subtitle {
    font-size: 1.1em;
    color: #555;
    margin-bottom: 20px;
}

.btn-primary {
    display: inline-block;
    background-color: #00bcd4; 
    color: white;
    padding: 12px 25px;
    border-radius: 5px;
    text-decoration: none;
    font-weight: bold;
    transition: background-color 0.3s;
}
.btn-primary:hover {
    background-color: #00a0b2;
}

.hero-image {
    width: 400px;
    height: 250px;
    background-color: #f0f0f0; 
    border-radius: 8px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.placeholder-image {
    font-style: italic;
    color: #888;
}


.section-title {
    text-align: center;
    color: #007bff;
    font-size: 1.8em;
    margin: 60px 0 30px 0;
    padding-bottom: 5px;
    border-bottom: 2px solid #a4cc16; 
    display: inline-block;
    width: auto;
    max-width: 90%;
    margin-left: 50%;
    transform: translateX(-50%);
}

.featured-cards {
  max-width: 1200px;
  margin: 0 auto 60px;
  display: flex;
  justify-content: space-around;
  gap: 30px;
}

@media (max-width: 900px) {
    .hero-section {
        flex-direction: column;
        text-align: center;
    }
    .hero-text {
        max-width: 100%;
    }
}
</style>