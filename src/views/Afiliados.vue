<template>
    <div>
        <MiMenu />
        <section class="encabezado">
        <h1>Afiliados</h1>
        <p>Gestione y consulte la información de sus afiliados de manera fácil y rápida.</p>
        </section>
    
        <section class="contenedor">
        <div class="afiliados">
            <h2>Servicios para Afiliados</h2>
            <ul>
            <li>Consulta de saldo y movimientos</li>
            <li>Actualización de datos personales</li>
            <li>Descarga de certificados y documentos</li>
            <li>Acceso a promociones exclusivas</li>
            <li>Soporte y atención personalizada</li>
            </ul>
        </div>
    
        <div class="formulario">
            <h2>Formulario de Consulta</h2>
            <form @submit.prevent="submitForm">
            <label for="documento">Número de Documento:</label>
            <input type="text" id="documento" v-model="documento" required />
    
            <label for="fechaNacimiento">Fecha de Nacimiento:</label>
            <input type="date" id="fechaNacimiento" v-model="fechaNacimiento" required />
    
            <button type="submit" class="btn">Consultar</button>
            </form>
        </div>
        </section>
    </div>

</template>

<script>
import MiMenu from '@/components/MiMenu.vue' 
import AppFooter from '@/components/AppFooter.vue'   

    export default {
        name: 'Afiliados',
        components: {
        MiMenu,
        AppFooter
}
}
</script>