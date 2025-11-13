<template>
  <div class="red-atencion">
    <MiMenu />
    <header class="encabezado">
      <h1>Red de Atención</h1>
      <p>Consulta nuestras sedes principales y centros de atención disponibles para ti.</p>
    </header>

    <section class="contenedor">
      <div class="sedes">
        <h2>Sedes principales</h2>
        <ul>
          <li>
            <strong>Santa Marta:</strong> Av. Libertador #15-30  
            <br /> Tel: 304 492 4832 
            <br /> Horario: Lunes a Miercoles 11am - 3pm
          </li>
          <li>
            <strong>Medellín:</strong> Carrera 45 #10-20  
            <br /> Tel: (4) 345 6789  
            <br /> Horario: Lunes a Viernes 8am - 5pm
          </li>
          <li>
            <strong>Cali:</strong> Av. 6 Norte #25-40  
            <br /> Tel: (2) 456 7890  
            <br /> Horario: Lunes a Viernes 8am - 5pm
          </li>
        </ul>
      </div>

      <div class="mapa">
        <h2>Encuéntranos en el mapa</h2>
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.999999!2d-74.08175!3d4.60971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f99a56d6a7d%3A0xabcdef123456789!2sBogot%C3%A1%2C%20Colombia!5e0!3m2!1ses!2sco!4v0000000000"
          width="100%" 
          height="300" 
          style="border:0;" 
          allowfullscreen="" 
          loading="lazy">
        </iframe>
      </div>
    </section>
  </div>
</template>

<script>
import MiMenu from '@/components/MiMenu.vue'

export default {
  name: 'RedAtencion',
  components: {
    MiMenu
  }
}
</script>

<style scoped>
.encabezado {
  text-align: center;
  padding: 2rem;
  background: #f0f9ff;
}

.encabezado h1 {
  color: #0099cc;
  font-size: 2.2rem;
}

.contenedor {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  width: 80%;
  margin: 2rem auto;
  flex-wrap: wrap;
}

.sedes, .mapa {
  flex: 1;
  min-width: 320px;
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0px 4px 8px rgba(0,0,0,0.1);
}

.sedes h2, .mapa h2 {
  color: #006699;
  margin-bottom: 1rem;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  margin-bottom: 1rem;
  line-height: 1.5;
  border-bottom: 1px solid #eee;
  padding-bottom: 1rem;
}
</style>
