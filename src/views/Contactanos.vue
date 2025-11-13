<template>
  <div class="contacto">
    
    <MiMenu />

    <header class="encabezado">
      <h1>Contáctanos</h1>
      <p>Estamos aquí para ayudarte. Escríbenos o comunícate por nuestros canales oficiales.</p>
    </header>

    <section class="contenedor">
      <div class="formulario">
        <h2>Envíanos un mensaje</h2>
        <form @submit.prevent="enviarFormulario">
          <label>Nombre completo</label>
          <input type="text" v-model="form.nombre" required />

          <label>Correo electrónico</label>
          <input type="email" v-model="form.email" required />

          <label>Teléfono</label>
          <input type="tel" v-model="form.telefono" />

          <label>Mensaje</label>
          <textarea v-model="form.mensaje" rows="5" required></textarea>

          <button type="submit" class="btn">Enviar</button>
        </form>
      </div>

      <div class="info">
        <h2>Información de contacto</h2>
        <p><strong>Teléfono:</strong> 304 492 4832</p>
        <p><strong>Correo:</strong> jhoanvillero37@gmail.com</p>
        <p><strong>Teléfono:</strong> 3046366932</p>
        <p><strong>Correo:</strong> jeanortegasaavedra@gmail.com</p>
        <p><strong>Dirección:</strong> Av Libertador, Santa Marta, Colombia</p>
        
      </div>
    </section>
  </div>
</template>

<script>
import MiMenu from '@/components/MiMenu.vue'

export default {
  name: 'ContactanosView',
  components: {
    MiMenu
  },
  data() {
    return {
      form: {
        nombre: '',
        email: '',
        telefono: '',
        mensaje: ''
      }
    }
  },
  methods: {
    enviarFormulario() {
      alert(`Gracias ${this.form.nombre}, hemos recibido tu mensaje y te contactaremos pronto.`);

      this.form = { nombre: '', email: '', telefono: '', mensaje: '' }
    }
  }
}
</script>

<style scoped>
.encabezado {
  text-align: center;
  padding: 2rem;
  background: transparent;
}

.encabezado h1 {
  color: #0099cc;
  font-size: 2.2rem;
}

.contenedor {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  width: 80%;
  margin: 2rem auto;
  flex-wrap: wrap;
}

.formulario, .info {
  flex: 1;
  min-width: 320px;
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0px 4px 8px rgba(0,0,0,0.1);
}

.formulario h2, .info h2 {
  color: #006699;
  margin-bottom: 1rem;
}

label {
  display: block;
  margin: 0.5rem 0 0.2rem;
}

input, textarea {
  width: 100%;
  padding: 0.7rem;
  margin-bottom: 1rem;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.btn {
  width: 100%;
  padding: 0.8rem;
  background: #0099cc;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
}

.btn:hover {
  background: #0077aa;
}
</style>
