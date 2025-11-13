<template>
  <div class="layout">
    <router-view />
    <AppFooter />
  </div>
</template>

<script>
import AppFooter from '@/components/Footer.vue'

export default {
  name: 'App',
  components: { AppFooter }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}

.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.layout > *:first-child {
  flex: 1;
}
</style>
