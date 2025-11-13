<template>
  <section class="valores-list">
    <h2 v-if="title">{{ title }}</h2>
    <ul>
      <li v-for="(item, i) in items" :key="i">{{ item }}</li>
    </ul>
  </section>
</template>

<script>
export default {
  name: 'ValoresList',
  props: {
    title: { type: String, default: 'Nuestros Valores' },
    items: { type: Array, default: () => [] }
  }
}
</script>

<style scoped>
.valores-list { text-align:center; padding:0 1rem; }
.valores-list h2 { color:#0099cc; margin-bottom:.6rem; }
.valores-list ul { list-style:none; padding:0; display:inline-grid; gap:.5rem; text-align:left; }
.valores-list li { font-weight:600; color:#21393f; background:#fff; padding:.45rem .75rem; border-radius:8px; border:1px solid #eef7fb; min-width:220px; }
</style>