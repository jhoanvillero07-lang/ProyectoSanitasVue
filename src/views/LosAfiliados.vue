<template>
  <div class="afiliados">
    <MiMenu />

    <PageHeader
      title="Consulta de Afiliados"
      subtitle="Visualiza todos los afiliados registrados en nuestra EPS."
    />

    <section class="contenedor">
      <div v-if="afiliados.length === 0" class="sin-afiliados">
        <p>No hay afiliados registrados aún.</p>
      </div>

      <div v-else class="tabla-container">
        <table class="tabla">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Documento</th>
              <th>Email</th>
              <th>Teléfono</th>
              <th>Fecha Afiliación</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="afiliado in afiliados" :key="afiliado.id">
              <td>{{ afiliado.nombre }}</td>
              <td>{{ afiliado.documento }}</td>
              <td>{{ afiliado.email }}</td>
              <td>{{ afiliado.telefono || '-' }}</td>
              <td>{{ afiliado.fecha }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<script>
import MiMenu from '@/components/MiMenu.vue'
import PageHeader from '@/components/PageHeader.vue'

export default {
  name: 'LosAfiliados',
  components: { MiMenu, PageHeader },
  data() {
    return {
      afiliados: []
    }
  },
  mounted() {
    this.cargarAfiliados()
  },
  methods: {
    cargarAfiliados() {
      const datos = localStorage.getItem('afiliados')
      this.afiliados = datos ? JSON.parse(datos) : []
    }
  }
}
</script>

<style scoped>
.contenedor {
  width: 85%;
  margin: 2rem auto;
}

.sin-afiliados {
  background: #fff;
  padding: 2rem;
  border-radius: 10px;
  text-align: center;
  color: #666;
  font-size: 1.1rem;
}

.tabla-container {
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0px 4px 8px rgba(0,0,0,0.1);
}

.tabla {
  width: 100%;
  border-collapse: collapse;
}

.tabla thead {
  background: #0099cc;
  color: white;
}

.tabla th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
}

.tabla td {
  padding: 0.8rem 1rem;
  border-bottom: 1px solid #eee;
}

.tabla tbody tr:hover {
  background: #f5f5f5;
}

@media (max-width: 900px) {
  .contenedor { width: 92%; }
  .tabla { font-size: 0.9rem; }
  .tabla th, .tabla td { padding: 0.6rem; }
}
</style>