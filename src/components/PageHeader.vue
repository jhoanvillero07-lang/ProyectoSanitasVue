<template>
<div class="page-header">
    <h1>{{ title }}</h1>
    <p v-if="subtitle" class="lead">{{ subtitle }}</p>
</div>
</template>

<script>
export default {
name: 'PageHeader',
props: {
    title: { type: String, required: true },
    subtitle: String
}
}
</script>

<style scoped>
.page-header { text-align:center; margin-bottom:1.6rem; padding:0 1rem; }
.page-header h1 { color:#0099cc; margin:0 0 .4rem; }
.page-header .lead { color:#334e56; max-width:800px; margin:0 auto; }
</style>