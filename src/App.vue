<script setup>
import Navbar from './components/Navbar.vue';
import { onMounted, computed } from 'vue';
import { useStore } from 'vuex';
import ProductCard from './components/ProductCard.vue';
import ServiceCard from './components/ServiceCard.vue';

const store = useStore();

onMounted(() => {
    store.dispatch('products/fetchProductos');
});

// Usamos el getter para que el filtrado sea automático
const productos = computed(() => store.getters['products/filteredProducts'] || store.getters.filteredProducts);
const servicios = computed(() => store.state.products.servicios);
const categoriaActual = computed(() => store.state.filters.category);

const filtrar = (categoria) => {
    store.commit('filters/SET_CATEGORIA', categoria);
};

const abrirCalendario = (servicio) => {
    console.log("Abriendo agenda para:", servicio.nombre);
    // Aquí conectarás con tu componente booking más adelante
};
</script>

<template>
  <Navbar /> 

  <main class="container">
    <section id="servicios" class="services">
      <h2 class="title">Nuestros Servicios</h2>
      <div class="service-grid">
        <ServiceCard
          v-for="s in servicios"
          :key="s.id"
          :servicio="s"
          @reservar="abrirCalendario"
        />
      </div>
    </section>

    <section id="productos" class="store">
      <h2 class="store__title">Tienda de Productos</h2>
      
      <nav class="store__filters">
        <button v-for="cat in ['Todos', 'Pestañas', 'Maquillaje']" 
                :key="cat" @click="filtrar(cat)">
          {{ cat }}
        </button>
      </nav>

      <div v-if="store.state.products.loading" class="text-center my-5">
        <div class="spinner-border text-warning" role="status">
    <span class="sr-only">Cargando belleza...</span>
  </div>
  <p class="mt-2" style="color: #c5a059;">Preparando tu catálogo de cuidado...</p>
      </div>

      <div v-else-if="store.state.error" class="error-state">
        <p>⚠️ {{ store.state.error }}</p>
      </div>

      <div v-else class="product-grid">
          <ProductCard 
            v-for="prod in productos" 
            :key="prod.id" 
            :producto="prod" 
          />
      </div>

      <p v-if="!store.state.cargando && !store.state.error && productos.length === 0">
        No hay productos disponibles en esta categoría.
      </p>
    </section>
  </main>

  <footer class="footer">
    <p>&copy; 2026 Beauty Studio - Lifting & Alisados</p>
  </footer>
</template>