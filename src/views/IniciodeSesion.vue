<template>
  <div class="login-container">
    <h2>Iniciar Sesión</h2>
    <form @submit.prevent="login">
      <div>
        <label for="usuario">Usuario:</label>
        <input type="text" id="usuario" v-model="usuario" required />
      </div>
      <div>
        <label for="contrasena">Contraseña:</label>
        <input type="password" id="contrasena" v-model="contrasena" required />
      </div>
      <button type="submit">Ingresar</button>
    </form>
    <router-link to="/">Volver al inicio</router-link>
    <router-link to="/registro">¿No tienes cuenta? Regístrate aquí</router-link>
  </div>
</template>

<script>
export default {
  name: "LoginView",
  data() {
    return {
      usuario: "",
      contrasena: "",
    };
  },
  methods: {
    login() {
      if (this.usuario === "" && this.contrasena === "") {
        localStorage.setItem("usuario", this.usuario);
        this.$router.push("/");
        return;
      }
      let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      const usuarioEncontrado = usuarios.find(
        u => u.usuario === this.usuario && u.contrasena === this.contrasena
      );
      if (usuarioEncontrado) {
        localStorage.setItem("usuario", this.usuario);
        this.$router.push("/");
      } else {
        alert("Usuario o contraseña incorrectos ");
      }
    }
  }
}
</script>

<style scoped>
.login-container {
  max-width: 380px;
  margin: 80px auto;
  padding: 2.5rem;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0px 6px 20px rgba(0, 0, 0, 0.1);
  text-align: center;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.login-container h2 {
  margin-bottom: 1.5rem;
  color: #0099cc;
  font-size: 1.8rem;
}

form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

label {
  font-weight: 600;
  text-align: left;
  margin-bottom: 0.3rem;
  display: block;
  color: #333;
}

input {
  padding: 0.7rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  outline: none;
  transition: all 0.3s ease-in-out;
  width: 100%;
}

input:focus {
  border-color: #0099cc;
  box-shadow: 0 0 5px rgba(0, 153, 204, 0.4);
}

button {
  padding: 0.8rem;
  background: #0099cc;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s;
}

button:hover {
  background: #0077aa;
}

.router-link-active,
a {
  display: inline-block;
  margin-top: 1rem;
  color: #0099cc;
  text-decoration: none;
  font-weight: 600;
}

a:hover {
  text-decoration: underline;
}
</style>
