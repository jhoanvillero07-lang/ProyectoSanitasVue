<template>
  <div class="afiliaciones">
    <MiMenu />

    <PageHeader
      title="Afiliaciones"
      subtitle="Información sobre el proceso de afiliación a nuestra EPS."
    />

    <section class="contenedor">
      <div class="proceso">
        <h2>Proceso de Afiliación</h2>
        <p>
          Afiliarse a nuestra EPS es muy sencillo. Solo debes cumplir con los
          requisitos básicos y diligenciar el formulario de afiliación. Nuestro
          equipo revisará tu solicitud y se comunicará contigo para confirmar tu
          ingreso.
        </p>
      </div>

      <div class="requisitos">
        <h2>Requisitos</h2>
        <ul>
          <li>Cédula de ciudadanía o documento de identidad.</li>
          <li>Certificado de residencia.</li>
          <li>Información de tu empleador (si aplica).</li>
          <li>Formulario de afiliación debidamente diligenciado.</li>
        </ul>
      </div>

      <div class="formulario">
        <h2>Solicita tu afiliación</h2>
        <form @submit.prevent="enviarSolicitud">
          <label>Nombre completo</label>
          <input type="text" v-model="form.nombre" required />

          <label>Correo electrónico</label>
          <input type="email" v-model="form.email" required />

          <label>Documento de identidad</label>
          <input type="text" v-model="form.documento" required />

          <label>Teléfono</label>
          <input type="tel" v-model="form.telefono" />

          <button type="submit" class="btn">Enviar solicitud</button>
          <p v-if="mensaje" class="mensaje">{{ mensaje }}</p>
        </form>
      </div>
    </section>
  </div>
</template>

<script>
import MiMenu from '@/components/MiMenu.vue'
import PageHeader from '@/components/PageHeader.vue'

export default {
  name: 'MisAfiliaciones',
  components: { MiMenu, PageHeader },
  data() {
    return {
      form: {
        nombre: '',
        email: '',
        documento: '',
        telefono: ''
      },
      mensaje: ''
    }
  },
  methods: {
    enviarSolicitud() {
      // Obtener afiliados previos del localStorage
      let afiliados = JSON.parse(localStorage.getItem('afiliados')) || []
      
      // Crear nuevo afiliado
      const nuevoAfiliado = {
        id: Date.now(),
        nombre: this.form.nombre,
        email: this.form.email,
        documento: this.form.documento,
        telefono: this.form.telefono,
        fecha: new Date().toLocaleDateString()
      }
      
      // Agregar a la lista
      afiliados.push(nuevoAfiliado)
      
      // Guardar en localStorage
      localStorage.setItem('afiliados', JSON.stringify(afiliados))
      
      // Mostrar mensaje de éxito
      this.mensaje = `¡Gracias ${this.form.nombre}! Tu solicitud ha sido registrada.`
      
      // Limpiar formulario
      this.form = { nombre: '', email: '', documento: '', telefono: '' }
      
      // Limpiar mensaje después de 3 segundos
      setTimeout(() => (this.mensaje = ''), 3000)
    }
  }
}
</script>

<style scoped>
.contenedor {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  width: 85%;
  margin: 2rem auto;
}

.proceso, .requisitos, .formulario {
  background: #fff;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0px 4px 8px rgba(0,0,0,0.1);
}

h2 {
  color: #006699;
  margin-bottom: 1rem;
}

ul {
  list-style: none;
  padding-left: 0;
}

ul li {
  margin-bottom: 0.8rem;
  padding-left: 1.2rem;
  position: relative;
}

ul li::before {
  content: "✔";
  position: absolute;
  left: 0;
  color: #0099cc;
  font-weight: bold;
}

label {
  display: block;
  margin: 0.5rem 0 0.2rem;
  font-weight: 600;
  color: #333;
}

input {
  width: 100%;
  padding: 0.7rem;
  margin-bottom: 1rem;
  border: 1px solid #ccc;
  border-radius: 6px;
}

input:focus {
  border-color: #0099cc;
  outline: none;
  box-shadow: 0 0 5px rgba(0, 153, 204, 0.3);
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
  transition: background 0.3s ease;
}

.btn:hover {
  background: #0077aa;
}

.mensaje {
  color: #166a3a;
  background: #e9fbf0;
  padding: 0.7rem;
  border-radius: 6px;
  margin-top: 0.8rem;
  font-weight: 600;
  text-align: center;
}

@media (max-width: 900px) {
  .contenedor {
    grid-template-columns: 1fr;
  }
}
</style>