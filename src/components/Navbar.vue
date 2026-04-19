<template>
    <nav class="navbar">
      <div class="navbar__container">
        <div class="navbar__logo">
          <h1>Beauty<span>Studio</span></h1>
        </div>
        
        <button class="navbar__btn" @click="isMenuOpen = !isMenuOpen">
          <span class="bar"></span>
          <span class="bar"></span>
          <span class="bar"></span>
        </button>
  
        <ul :class="['navbar__menu', { 'navbar__menu--active': isMenuOpen }]">
          <li class="navbar__item"><a href="#" class="navbar__link">Inicio</a></li>
          <li class="navbar__item"><a href="#servicios" class="navbar__link">Servicios</a></li>
          <li class="navbar__item"><a href="#productos" class="navbar__link">Productos</a></li>
          <li class="navbar__item">
            <button class="navbar__btn">Reservar Cita</button>
          </li>
        </ul>
      </div>
    </nav>
  </template>
  
  <script setup>
  import { ref } from 'vue';
  
  const isMenuOpen = ref(false);
  </script>
  
  <style lang="scss" scoped>
  // La lógica de estilos la llevaremos al main.scss para centralizar
  </style>