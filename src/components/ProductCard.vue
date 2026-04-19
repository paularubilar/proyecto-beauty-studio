<template>
<div class="product-card">
  <div class="product-card__img-container">
    <img :src="producto.image" :alt="producto.title" loading="lazy">
  </div>
  <div class="product-card__content">
    <h3 class="product-card__title">{{ producto.title }}</h3>
    <p class="product-card__price">
      {{ new Intl.NumberFormat('es-CL', {style: 'currency', currency: 'CLP'}).format(producto.price) }}
    </p>
    <button class="product-card__add">Agregar al carrito</button>
  </div>
</div>
  </template>
  
  <script setup>
  // Solo recibe un objeto 'producto'
  defineProps(['producto']);
  </script>