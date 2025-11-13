<template>
    <div>
        <h2>Registro de Usuario</h2>
        <form @submit.prevent="registrarUsuario">
        <div>
            <label>Nombre de usuario:</label>
            <input v-model="nuevoUsuario.usuario" required />
        </div>
        <div>
            <label>Correo electrónico:</label>
            <input type="email" v-model="nuevoUsuario.correo" required />
        </div>
        <div>
            <label>Contraseña:</label>
            <input type="password" v-model="nuevoUsuario.contrasena" required />
        </div>
        <button type="submit">Registrar</button>
        </form>
        <router-link to="/login">¿Ya tienes cuenta? Inicia sesión aquí</router-link>
    </div>
</template>

<script>
export default {
  name: "RegistroUsuario",
  data() {
    return {
      nuevoUsuario: {
        usuario: "",
        correo: "",
        contrasena: ""
      }
    };
  },
  methods: {
    registrarUsuario() {
      let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
      usuarios.push({
        usuario: this.nuevoUsuario.usuario,
        correo: this.nuevoUsuario.correo,
        contrasena: this.nuevoUsuario.contrasena
      });
      localStorage.setItem("usuarios", JSON.stringify(usuarios));
      alert("Usuario registrado correctamente");
      this.$router.push("/login");
    }
  }
};
</script>


<style scoped>
div {
  max-width: 400px;
  margin: 60px auto;
  padding: 2rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.10);
  text-align: center;
}

h2 {
  color: #0099cc;
  margin-bottom: 1.5rem;
  font-size: 2rem;
}

form {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-bottom: 1rem;
}

form > div {
  background: #fff;
  padding: 0.2rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 0;
}

label {
  color: #0077b6;
  font-weight: 600;
  margin-bottom: 0.3rem;
  display: block;
  text-align: left;
}

input {
  width: 100%;
  padding: 0.6rem;
  border: 1px solid #bdbdbd;
  border-radius: 6px;
  font-size: 1rem;
  margin-top: 0.2rem;
}

input:focus {
  outline: none;
  border-color: #0099cc;
  box-shadow: 0 0 0 2px #b2ebf2;
}

button {
  background: #0099cc;
  color: #fff;
  border: none;
  padding: 0.7rem 0;
  border-radius: 6px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  margin-top: 0.5rem;
  transition: background 0.2s;
}

button:hover {
  background: #0077b6;
}

a, .router-link-active {
  color: #0099cc;
  text-decoration: none;
  font-weight: 600;
  display: inline-block;
  margin-top: 1rem;
  transition: color 0.2s;
}

a:hover {
  color: #005f8a;
  text-decoration: underline;
}

</style>