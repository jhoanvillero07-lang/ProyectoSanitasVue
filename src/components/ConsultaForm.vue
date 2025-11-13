<template>
  <section class="formulario">
    <h2>{{ title }}</h2>
    <form @submit.prevent="handleSubmit" novalidate>
      <label for="nit">Número de NIT:</label>
      <input id="nit" type="text" v-model.trim="nit" placeholder="Ej: 123456789" required />

      <label for="razon">Razón Social:</label>
      <input id="razon" type="text" v-model.trim="razon" placeholder="Ej: Mi Empresa S.A.S" required />

      <button type="submit" class="btn">Consultar</button>
    </form>
  </section>
</template>

<script>
export default {
  name: 'ConsultaForm',
  props: { title: { type: String, default: 'Formulario de Consulta' } },
  data() {
    return { nit: '', razon: '' }
  },
  methods: {
    handleSubmit() {
      if (!this.nit || !this.razon) {
        alert('Por favor completa todos los campos')
        return
      }
      this.$emit('consultar', { nit: this.nit, razon: this.razon })
      this.nit = ''
      this.razon = ''
    }
  }
}
</script>

<style scoped>
.formulario {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 2rem;
  flex: 1 1 380px;
  max-width: 500px;
  box-shadow: 0 6px 12px rgba(0,0,0,0.08);
}
.formulario h2 {
  color: #0099cc;
  margin-bottom: 1rem;
  font-size: 1.5rem;
}
form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
label {
  font-weight: 600;
  color: #333;
}
input {
  padding: 0.7rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  outline: none;
  transition: border 0.3s ease;
}
input:focus {
  border-color: #0099cc;
  box-shadow: 0 0 5px rgba(0, 153, 204, 0.3);
}
.btn {
  background-color: #0099cc;
  color: white;
  padding: 0.8rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s ease;
}
.btn:hover {
  background-color: #0077aa;
}
</style>