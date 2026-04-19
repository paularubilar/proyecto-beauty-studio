import { createStore } from 'vuex';
import products from './modules/products';
import filters from './modules/filters';
import favorites from './modules/favorites'; // Puedes dejarlo vacío por ahora

export default createStore({
  modules: {
    products,
    filters,
    favorites
  },
  // El getter de productos filtrados se usa aquí para combinar datos de dos módulos
  getters: {
    filteredProducts: (state) => {
      const items = state.products.items;
      const cat = state.filters.category;
      return cat === 'Todos' ? items : items.filter(p => p.category === cat);
    }
  }
});