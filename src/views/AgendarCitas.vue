<template>
  <MiMenu />
  <div class="contenedor-cita">
    <h2>Agendar Cita - EPS Sanitas</h2>

    <form @submit.prevent="agendarCita">
      <div class="campo">
        <label>Tipo de documento:</label>
        <select v-model="nuevaCita.tipoDocumento" required>
          <option value="">Seleccione</option>
          <option>Cédula de ciudadanía</option>
          <option>Tarjeta de identidad</option>
          <option>Pasaporte</option>
          <option>Cédula extranjera</option>
          <option>Otro</option>
        </select>
      </div>

      <div class="campo">
        <label>Número de documento:</label>
        <input
          type="text"
          v-model="nuevaCita.numeroDocumento"
          placeholder="Ingrese su número de documento"
          required
        />
      </div>

      <div class="campo">
        <label>Nombre del paciente:</label>
        <input v-model="nuevaCita.paciente" required />
      </div>

      <div class="campo">
        <label>Fecha:</label>
        <input
          type="date"
          v-model="nuevaCita.fecha"
          :min="fechaMinima"
          :max="fechaMaxima"
          required
        />
        <small v-if="!nuevaCita.fecha" class="help">Seleccione una fecha disponible.</small>
      </div>

      <div class="campo">
        <label>Hora:</label>
        <select v-model="nuevaCita.hora" required>
          <option value="" disabled>Seleccione una hora</option>
          <option v-for="slot in availableSlots" :key="slot" :value="slot">{{ slot }}</option>
        </select>
        <small v-if="!nuevaCita.fecha" class="help">Seleccione una fecha para ver las horas disponibles.</small>
        <small v-else-if="availableSlots.length === 0" class="help">No hay horas disponibles para la fecha seleccionada.</small>
      </div>

      <div class="campo">
        <label>Especialidad:</label>
        <select v-model="nuevaCita.especialidad" required>
          <option value="">Seleccione una especialidad</option>
          <option>Medicina General</option>
          <option>Odontología</option>
          <option>Pediatría</option>
          <option>Psicología</option>
          <option>Cardiología</option>
          <option>Dermatología</option>
          <option>Ginecología</option>
        </select>
      </div>

      <button type="submit">Agendar Cita</button>
    </form>

    <div v-if="mensaje" class="mensaje-exito">{{ mensaje }}</div>

    <h3>Citas Agendadas</h3>
    <ul>
      <li v-for="(cita, index) in citas" :key="index">
        <strong>{{ cita.paciente }}</strong>
        ({{ cita.tipoDocumento }} {{ cita.numeroDocumento }}) -
        {{ cita.fecha }} {{ cita.hora }} /
        <em>{{ cita.especialidad }}</em>
      </li>
    </ul>
  </div>
</template>

<script>
import MiMenu from '@/components/MiMenu.vue'

export default {
  name: 'AgendarCitasView',
  components: { MiMenu },
  data() {
    return {
      nuevaCita: {
        tipoDocumento: "",
        numeroDocumento: "",
        paciente: "",
        fecha: "",
        hora: "",
        especialidad: "",
      },
      citas: [],
      mensaje: "",
      allSlots: [],
      fechasDisponibles: [],
    };
  },
  computed: {
    availableSlots() {
      if (!this.nuevaCita.fecha) return [];
      const taken = this.citas
        .filter(c => c.fecha === this.nuevaCita.fecha)
        .map(c => c.hora);
      return this.allSlots.filter(s => !taken.includes(s));
    },
    fechaMinima() {
      return this.fechasDisponibles[0];
    },
    fechaMaxima() {
      return this.fechasDisponibles[this.fechasDisponibles.length - 1];
    }
  },
  created() {
    const guardadas = localStorage.getItem("citasGuardadas");
    if (guardadas) {
      this.citas = JSON.parse(guardadas);
    }
    this.allSlots = this.generateTimeSlots('08:00', '17:00', 30);
    this.fechasDisponibles = this.generateAvailableDates(10, 2);
  },
  methods: {
    generateTimeSlots(start, end, stepMinutes) {
      const pad = n => String(n).padStart(2, '0');
      const [sh, sm] = start.split(':').map(Number);
      const [eh, em] = end.split(':').map(Number);
      let startMin = sh * 60 + sm;
      const endMin = eh * 60 + em;
      const slots = [];
      for (let m = startMin; m <= endMin; m += stepMinutes) {
        const hh = Math.floor(m / 60);
        const mm = m % 60;
        slots.push(`${pad(hh)}:${pad(mm)}`);
      }
      return slots;
    },

    generateAvailableDates(totalDias, intervalo = 2) {
      const hoy = new Date();
      const fechas = [];
      let i = 0;

      while (fechas.length < totalDias) {
        const d = new Date(hoy);
        d.setDate(hoy.getDate() + i);
        const day = d.getDay();

        if (day !== 0 && day !== 6) {
          fechas.push(d.toISOString().split('T')[0]);
        }

        i += intervalo;
      }

      return fechas;
    },

    agendarCita() {
      if (!this.nuevaCita.hora) {
        this.mensaje = "Selecciona una hora disponible.";
        setTimeout(() => (this.mensaje = ""), 2500);
        return;
      }
      this.citas.push({ ...this.nuevaCita });
      localStorage.setItem("citasGuardadas", JSON.stringify(this.citas));

      this.mensaje = "✅ Cita agendada correctamente";
      this.nuevaCita = {
        tipoDocumento: "",
        numeroDocumento: "",
        paciente: "",
        fecha: "",
        hora: "",
        especialidad: "",
      };

      setTimeout(() => {
        this.mensaje = "";
      }, 3000);
    },
  },
};
</script>

<style scoped>
.contenedor-cita {
  max-width: 680px;
  margin: 48px auto;
  padding: 34px;
  background-color: #ffffff;
  border-radius: 14px;
  border: 1px solid #d9e8f5;
  box-shadow: 0 8px 28px rgba(6, 35, 67, 0.08);
  font-family: "Poppins", "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial;
  color: #103243;
}

.contenedor-cita h2 {
  color: #0077a3;
  margin-bottom: 18px;
  font-size: 1.45rem;
  text-align: left;
}
.contenedor-cita h3 {
  margin-top: 26px;
  color: #006077;
  font-size: 1.05rem;
}

.campo {
  margin-bottom: 14px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
}
.campo label {
  font-weight: 600;
  color: #065a6f;
  margin-bottom: 6px;
  font-size: 0.95rem;
}
.campo input[type="text"],
.campo input[type="date"],
.campo select,
.campo input {
  width: 100%;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #cfeaf5;
  background: #fbfeff;
  font-size: 0.95rem;
  color: #11313a;
  outline: none;
  transition: box-shadow .12s ease, border-color .12s ease;
}
.campo input:focus,
.campo select:focus {
  border-color: #4fc0e8;
  box-shadow: 0 6px 18px rgba(16, 115, 140, 0.06);
}
.help {
  display: block;
  margin-top: 6px;
  color: #6b7885;
  font-size: 13px;
}

button[type="submit"] {
  margin-top: 6px;
  background: linear-gradient(180deg,#00a6d1,#0077a3);
  color: #fff;
  border: none;
  padding: 10px 16px;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 700;
  font-size: 0.98rem;
  box-shadow: 0 6px 18px rgba(0,119,163,0.12);
  transition: transform .12s ease, box-shadow .12s ease, opacity .12s ease;
}
button[type="submit"]:hover { transform: translateY(-3px); box-shadow: 0 10px 28px rgba(0,119,163,0.14); }
button[type="submit"]:active { transform: translateY(-1px); }

.mensaje-exito {
  margin-top: 12px;
  display: inline-block;
  background: #e9fbf0;
  color: #166a3a;
  padding: 10px 14px;
  border-radius: 8px;
  font-weight: 600;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.6);
}

ul {
  list-style: none;
  padding: 0;
  margin-top: 12px;
}
ul li {
  background: #fbfeff;
  border: 1px solid #e6f3f8;
  padding: 10px 12px;
  margin-bottom: 8px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  color: #0f3a44;
  font-size: 0.95rem;
}
ul li strong { color: #034f5f; }
ul li em { color: #5b7b86; font-style: normal; opacity: 0.9; }

@media (max-width: 640px) {
  .contenedor-cita {
    margin: 20px;
    padding: 22px;
  }
  .contenedor-cita h2 { font-size: 1.25rem; text-align: center; }
  .contenedor-cita h3 { text-align: left; }
}
</style>
