<template>
  <div>
    <MiMenu />
    <section class="encabezado">
      <h1>La Red de Atención</h1>
      <p>Encuentre los puntos de atención más cercanos y acceda a nuestros servicios de manera rápida y sencilla.</p>
    </section>

    <div class="ubicaciones">
      <h2>Ubicaciones de Atención</h2>
      <ul>
        <li>
          Av. El Libertador
          <button class="btn" @click="mostrarMapa(1)">Ver mapa</button>
          <div v-if="mapaVisible === 1" class="mapa">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.278069378864!2d-74.19012091470304!3d11.240943221946155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8ef4f56fd1303f29%3A0x492136f6ce278438!2sAv.%20El%20Libertador%2C%20Santa%20Marta%2C%20Magdalena!5e0!3m2!1ses!2sco!4v1759300018806!5m2!1ses!2sco"
             width="300" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </li>
        <li>
            El Rodadero
          <button class="btn" @click="mostrarMapa(2)">Ver mapa</button>
          <div v-if="mapaVisible === 2" class="mapa">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15655.133353056732!2d-74.23798533787708!3d11.203660022415898!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8ef45f5b1bf42d25%3A0xe283f596a6a4c093!2sPlaya%20El%20Rodadero%20santa%20marta!5e0!3m2!1ses!2sco!4v1759299908020!5m2!1ses!2sco" 
                width="300" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </li>
        <li>
            Bonda
          <button class="btn" @click="mostrarMapa(3)">Ver mapa</button>
          <div v-if="mapaVisible === 3" class="mapa">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7826.753279638239!2d-74.13466032569394!3d11.233679415130103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8ef4f37b911cd4ab%3A0xa5164b5b7c0f375b!2sBonda%2C%20Santa%20Marta%2C%20Magdalena!5e0!3m2!1ses!2sco!4v1759300114651!5m2!1ses!2sco" 
              width="300" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import MiMenu from '@/components/MiMenu.vue';

export default {
  name: 'LaRedDeAtencion',
  components: {
    MiMenu
  },
  data() {
    return {
      mapaVisible: null
    }
  },
  methods: {
    mostrarMapa(num) {
      this.mapaVisible = this.mapaVisible === num ? null : num;
    }
  }
}
</script>

<style scoped>
.encabezado {
  background: transparent;
  padding: 2rem;
  text-align: center;
  margin-bottom: 2rem;
}

.encabezado h1 {
  color: #0099cc;
  margin-bottom: 0.5rem;
}

.encabezado p {
  color: #333;
  font-size: 1.1rem;
}

.ubicaciones {
  background: #fff;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  max-width: 400px;
  margin: 2rem auto;
}

.ubicaciones h2 {
  color: #0099cc;
  margin-bottom: 1rem;
}

.ubicaciones ul {
  list-style: none;
  color: #333;
  margin-left: 1rem;
  font-size: 1.1rem;
}

.ubicaciones li {
  margin-bottom: 1.5rem;
  position: relative;
}

.btn {
  margin-left: 1rem;
  background: #0099cc;
  color: white;
  border: none;
  padding: 0.4rem 1rem;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
}

.btn:hover {
  background: #0077aa;
}

.mapa {
  margin-top: 1rem;
  text-align: center;
}
</style>