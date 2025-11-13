<template>
  <div>
    <nav class="navbar">
      <div class="logo">
        <img src="@/assets/logos-Colsanitas.png" alt="Logo EPS" class="logo-img" />
        <div>
          <h2>EPS SANITAS</h2>
          <span class="slogan">Cuidamos tu salud</span>
        </div>
      </div>
      <ul class="menu">
        <li><router-link to="/">Inicio</router-link></li>
        <li><router-link to="/Agendacion">Agendar Cita</router-link></li>
        <li><router-link to="/nosotros">Nosotros</router-link></li>
        <li><router-link to="/afiliaciones">Afiliaciones</router-link></li>
        <li><router-link to="/afiliados">Afiliados</router-link></li>
        <li><router-link to="/empleadores">Empleadores</router-link></li>
        <li><router-link to="/red">Red de Atención</router-link></li>
        <li><router-link to="/Contactanos">Contactanos</router-link></li>
        <li v-if="!usuario">
          <router-link to="/login">Iniciar Sesión</router-link>
        </li>
        <li v-else>
          <span class="bienvenido-texto">Bienvenido, {{ usuario }}</span>
          <button class="btn-cerrar" @click="cerrarSesion">Cerrar sesión</button>
        </li>
      </ul>
    </nav>
    <div class="navbar-shadow"></div>
  </div>
</template>

<script>
export default {
  name: "MiMenu",
  data() {
    return {
      usuario: localStorage.getItem("usuario") || null
    };
  },
  mounted() {
    window.addEventListener("storage", this.actualizarUsuario);
  },
  beforeUnmount() {
    window.removeEventListener("storage", this.actualizarUsuario);
  },
  methods: {
    actualizarUsuario() {
      this.usuario = localStorage.getItem("usuario");
    },
    cerrarSesion() {
      localStorage.removeItem("usuario");
      this.usuario = null;
      this.$router.push('/'); 
    }
  }
}
</script>


<style>
.navbar {
  background: linear-gradient(90deg, #0077b6 0%, #0099cc 100%);
  color: white;
  height: 110px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2.5rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  border-bottom: 1px solid #e0e0e0;
}

.logo-img {
  width: 40px;
  height: 40px;
  margin-right: 10rem;
}

.slogan {
  color: #e0e0e0;
  font-size: 1rem;
  margin-top: 0.2rem;
  display: block;
  letter-spacing: 1px;
}

.menu {
  display: flex;
  list-style: none;
  gap: 2rem;
  margin: 0;
  padding: 0;
}

.menu li a {
  color: rgb(249, 249, 249);
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  position: relative;
  transition: color 0.3s ease;
}

.menu li a:hover {
  color: #ffdd57;
}

.menu li a.router-link-exact-active::after {
  content: '';
  position: absolute;
  bottom: -6px;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: white;
  border-radius: 2px;
}

.menu li:last-child a {
  color: #ffee00;
  font-weight: bold;
  border: 2px solid #ffee00;
  border-radius: 6px;
  padding: 0.5rem 1rem;
  background: transparent;
  transition: background 0.2s, color 0.2s;
}

.menu li:last-child a:hover {
  color: #fff;
  background: #ffd900;
  border-color: #ffd900;
}

.btn-cerrar {
  margin-left: 1rem;
  background: #ffd900;
  color: rgb(0, 0, 0);
  border: none;
  padding: 0.3rem 0.8rem;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
}

.btn-cerrar:hover {
  background: #ffd900;
}
.bienvenido-texto {
  color: #ffffff;
  font-weight: 600;
  font-size: 1rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  padding: 0.5rem 1rem;
  margin-right: 0.5rem;
}
</style>
