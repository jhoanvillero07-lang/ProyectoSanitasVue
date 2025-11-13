<!-- eslint-disable-next-line vue/multi-word-component-names -->
<template>
  <section class="banner">
    <div class="carrusel">
      <div 
        class="carrusel-inner" 
        :style="{ transform: `translateX(-${imagenActual * 100}%)` }"
      >
        <div 
          v-for="(img, index) in imagenes" 
          :key="index" 
          class="carrusel-item"
        >
          <img :src="img.src" :alt="img.alt" />
          <div class="overlay">
            <h1>{{ img.titulo }}</h1>
            <p>{{ img.texto }}</p>
          </div>
        </div>
      </div>
      <div class="indicadores">
        <span 
          v-for="(img, index) in imagenes" 
          :key="index" 
          :class="{ activo: index === imagenActual }"
          @click="cambiarImagen(index)"
        ></span>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'BannerCarrusel',
  props: { imagenes: { type: Array, required: true } },
  data() {
    return {
      imagenActual: 0,
      intervalo: null
    }
  },
  mounted() {
    this.iniciarCarrusel()
  },
  beforeUnmount() {
    clearInterval(this.intervalo)
  },
  methods: {
    siguienteImagen() {
      this.imagenActual = (this.imagenActual + 1) % this.imagenes.length
    },
    cambiarImagen(index) {
      this.imagenActual = index
      clearInterval(this.intervalo)
      this.iniciarCarrusel()
    },
    iniciarCarrusel() {
      this.intervalo = setInterval(this.siguienteImagen, 5000)
    }
  }
}
</script>

<style scoped>
.banner {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 10px;
  margin-bottom: 2rem;
}

.carrusel {
  position: relative;
  width: 100%;
  height: 500px;
  overflow: hidden;
  background: #f0f0f0;
}

.carrusel-inner {
  display: flex;
  transition: transform 0.7s ease-in-out;
  width: 100%;
  height: 100%;
}

.carrusel-item {
  min-width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.carrusel-item img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.overlay {
  position: absolute;
  top: 50%;
  left: 5%;
  transform: translateY(-50%);
  color: white;
  text-shadow: 0 3px 8px rgba(0,0,0,0.7);
  z-index: 10;
}

.overlay h1 {
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 0.8rem;
  letter-spacing: -0.5px;
}

.overlay p {
  font-size: 1.3rem;
  font-weight: 500;
  max-width: 600px;
  line-height: 1.4;
}

.indicadores {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
  z-index: 20;
}

.indicadores span {
  width: 14px;
  height: 14px;
  background: rgba(255,255,255,0.6);
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.indicadores span:hover {
  background: rgba(255,255,255,0.9);
}

.indicadores .activo {
  background: white;
  width: 16px;
  height: 16px;
}

@media (max-width: 768px) {
  .carrusel { height: 300px; }
  .overlay h1 { font-size: 1.8rem; }
  .overlay p { font-size: 1rem; }
}
</style>