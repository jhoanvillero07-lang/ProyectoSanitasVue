<template>
  <article class="section-card" :aria-label="title">
    <h2>{{ title }}</h2>
    <div class="body"><slot /></div>
  </article>
</template>

<script>
export default {
  name: 'SectionCard',
  props: { title: { type: String, required: true } }
}
</script>

<style scoped>
.section-card { background:#f9f9f9; padding:1.2rem; border-radius:10px; box-shadow:0 4px 6px rgba(0,0,0,0.06); text-align:center; }
.section-card h2 { color:#006699; margin-bottom:.75rem; }
.section-card .body { color:#334e56; line-height:1.45; }
</style>