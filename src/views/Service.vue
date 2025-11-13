<template>
  <div>
    <nav class="navbar">
      <ul class="menu">
        <li>Inicio</li>
        <li>Nosotros</li>
        <li>Afiliaciones</li>
        <li>Afiliados</li>
        <li>Empleadores</li>
        <li>Red de Atención</li>
        <li>Contáctanos</li>
      </ul>
    </nav>

    <section class="hero">
      <div class="hero-text">
        <h2>Tus servicios destacados</h2>
        <p>
          Eres importante para nosotros, por eso traemos una serie de servicios diseñados 
          para cubrir tus necesidades y las de tu familia. 
          Te invitamos a conocerlos para que empieces a disfrutarlos.
        </p>
      </div>
      <div class="hero-img">
        <img src="https://www.shutterstock.com/image-photo/happy-family-portrait-260nw-1272958591.jpg" alt="Familia feliz" />
      </div>
    </section>

    <section class="servicios">
      <h3>Servicios de Citas Médicas</h3>
      <div class="cards">
        <div class="card">
          <h4>Agendamiento en línea</h4>
          <p>Programa tus citas médicas de forma fácil y rápida desde tu casa.</p>
          <img src="src/assets/agendamiento_Enlinea.jpg" alt="Agendamiento En Linea">
        </div>
        <div class="card">
          <h4>Especialistas disponibles</h4>
          <p>Acceso a médicos generales y especialistas en diferentes áreas de la salud.</p>
        </div>
        <div class="card">
          <h4>Historial médico</h4>
          <p>Consulta tu historial clínico y resultados de laboratorio en línea.</p>
        </div>
        <div class="card">
          <h4>Atención a tu familia</h4>
          <p>Agrega a tus familiares y gestiona sus citas desde tu perfil.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'MiMenu'
}
</script>

<style>
.navbar {
  background-color: #0099cc;
  height: 60px;
  display: flex;
  align-items: center;
}

.menu {
  display: flex;
  justify-content: center;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2rem;
  width: 100%;
}

.menu li {
  color: white;
  font-weight: bold;
  cursor: pointer;
}

.hero {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem;
  background: #f5f5f5;
}

.hero-text {
  max-width: 50%;
}

.hero-text h2 {
  color: #006699;
}

.hero-img img {
  max-width: 350px;
  border-radius: 10px;
}

.servicios {
  padding: 2rem;
  text-align: center;
}

.servicios h3 {
  color: #006699;
  margin-bottom: 2rem;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
}

.card {
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0px 4px 8px rgba(0,0,0,0.1);
}

.card h4 {
  margin-bottom: 0.5rem;
  color: #0099cc;
}
</style>




