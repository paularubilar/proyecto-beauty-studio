<template>
    <div class="service-card">
        <div class="service-card__img-container">
            <img :src="servicio.imagen" :alt="servicio.nombre" loading="lazy">
        </div>

        <div class="service-card__badge" v-if="servicio.popular">Popular</div>
        
        <div class="service-card__content">
            <h3 class="service-card__title">{{ servicio.nombre }}</h3>
            <p class="service-card__description">{{ servicio.descripcion }}</p>

            <div class="service-card__details">
                <span class="service-card__price">
                    {{ new Intl.NumberFormat('es-CL', {style: 'currency', currency: 'CLP'}).format(servicio.precio) }}
                </span>
                <span class="service-card__duration">
                    <i class="icon-clock"></i> {{ servicio.duracion || '60' }} min
                </span>
            </div>
            
            <button class="service-card__button" @click="$emit('reservar', servicio)">
                Agendar Hora
            </button>
        </div>
    </div>
</template>

<script setup>
defineProps({
    servicio:{
        type: Object,
        required: true
    }
});
defineEmits(['reservar']);

</script>