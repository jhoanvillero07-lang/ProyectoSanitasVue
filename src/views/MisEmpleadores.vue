<template>
  <div class="empleadores">
    <MiMenu />
    <PageHeader
      title="Empleadores"
      subtitle="Gestione y consulte la información de sus empleadores de manera fácil y rápida."
    />
    <section class="contenedor">
      <EmpleadoresList :items="servicios" />
      <ConsultaForm @consultar="onConsultar" />
    </section>

    <section v-if="empleadorEncontrado" class="resultado">
      <div class="card-resultado">
        <h3>Información del Empleador</h3>
        <p><strong>NIT:</strong> {{ empleadorEncontrado.nit }}</p>
        <p><strong>Razón Social:</strong> {{ empleadorEncontrado.razon }}</p>
        <p><strong>Representante:</strong> {{ empleadorEncontrado.representante }}</p>
        <p><strong>Teléfono:</strong> {{ empleadorEncontrado.telefono }}</p>
        <p><strong>Email:</strong> {{ empleadorEncontrado.email }}</p>
        <p><strong>Empleados Afiliados:</strong> {{ empleadorEncontrado.empleados }}</p>
      </div>
    </section>

    <section v-if="mensajeError" class="error">
      <p>{{ mensajeError }}</p>
    </section>
  </div>
</template>

<script>
import MiMenu from '@/components/MiMenu.vue'
import PageHeader from '@/components/PageHeader.vue'
import EmpleadoresList from '@/components/EmpleadoresList.vue'
import ConsultaForm from '@/components/ConsultaForm.vue'

export default {
  name: 'MisEmpleadores',
  components: { MiMenu, PageHeader, EmpleadoresList, ConsultaForm },
  data() {
    return {
      servicios: [
        'Consulta de información de empleados',
        'Actualización de datos empresariales',
        'Descarga de reportes y documentos',
        'Acceso a promociones exclusivas',
        'Soporte y atención personalizada'
      ],
      empleadores: [
        { nit: '123456789', razon: 'Empresa A', representante: 'Juan Pérez', telefono: '3101234567', email: 'empresa@a.com', empleados: 45 },
        { nit: '987654321', razon: 'Empresa B', representante: 'María López', telefono: '3109876543', email: 'empresa@b.com', empleados: 32 },
        { nit: '555666777', razon: 'Empresa C', representante: 'Carlos García', telefono: '3105556666', email: 'empresa@c.com', empleados: 78 }
      ],
      empleadorEncontrado: null,
      mensajeError: ''
    }
  },
  methods: {
    onConsultar(payload) {
      this.empleadorEncontrado = null
      this.mensajeError = ''

      const empleador = this.empleadores.find(
        e => e.nit === payload.nit || e.razon.toLowerCase() === payload.razon.toLowerCase()
      )

      if (empleador) {
        this.empleadorEncontrado = empleador
        this.guardarConsulta(payload)
      } else {
        this.mensajeError = `No se encontró empleador con NIT "${payload.nit}" o razón social "${payload.razon}"`
      }
    },
    guardarConsulta(datos) {
      let consultas = JSON.parse(localStorage.getItem('consultasEmpleadores')) || []
      consultas.push({
        id: Date.now(),
        nit: datos.nit,
        razon: datos.razon,
        fecha: new Date().toLocaleDateString()
      })
      localStorage.setItem('consultasEmpleadores', JSON.stringify(consultas))
    }
  }
}
</script>

<style scoped>
.contenedor {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  justify-content: center;
  padding: 0 2rem 2rem;
}

.resultado {
  width: 85%;
  margin: 2rem auto;
}

.card-resultado {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0px 4px 8px rgba(0,0,0,0.1);
}

.card-resultado h3 {
  color: #0099cc;
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.card-resultado p {
  padding: 0.6rem 0;
  color: #333;
  border-bottom: 1px solid #eee;
}

.card-resultado p:last-child {
  border-bottom: none;
}

.error {
  width: 85%;
  margin: 2rem auto;
  background: #fee;
  border: 1px solid #fcc;
  color: #c33;
  padding: 1.5rem;
  border-radius: 10px;
  text-align: center;
  font-weight: 600;
}

@media (max-width: 768px) {
  .resultado, .error {
    width: 92%;
  }
}
</style>