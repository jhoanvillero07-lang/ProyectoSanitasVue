<template>
  <section class="empleadores">
    <h2>{{ title }}</h2>
    <ul>
      <li v-for="(item, i) in items" :key="i">{{ item }}</li>
    </ul>
  </section>
</template>

<script>
export default {
  name: 'EmpleadoresList',
  props: {
    title: { type: String, default: 'Servicios para Empleadores' },
    items: { type: Array, default: () => [] }
  }
}
</script>

<style scoped>
.empleadores {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 2rem;
  flex: 1 1 380px;
  max-width: 500px;
}
.empleadores h2 {
  color: #0099cc;
  margin-bottom: 1rem;
  font-size: 1.5rem;
}
.empleadores ul {
  list-style: none;
  padding-left: 0;
}
.empleadores li {
  margin-bottom: 0.8rem;
  padding-left: 1.2rem;
  position: relative;
  color: #333;
}
.empleadores li::before {
  content: "✔";
  position: absolute;
  left: 0;
  color: #0099cc;
  font-weight: bold;
}
</style>