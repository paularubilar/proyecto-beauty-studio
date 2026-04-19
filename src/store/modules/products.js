import axios from 'axios';

export default {
  namespaced: true, // Importante para la modularización
  state: () => ({
    items: [], // Aquí caen los de la API
    // Añadimos estos servicios manuales para que la página no se vea vacía
    servicios: [
      { id: 101, nombre: 'Lash Lifting', precio: 25000, descripcion: 'Realce natural de pestañas con efecto rímel.', 
        duracion: 60, imagen: 'https://placehold.co/600x400/c5a059/white?text=Lash+Lifting' },
      { id: 102, nombre: 'Alisado Keratina', precio: 45000, descripcion: 'Cabello liso, sedoso y libre de frizz por meses.', 
        duracion: 240, imagen: 'https://placehold.co/600x400/c5a059/white?text=Alisado+Keratina' }
    ],
    loading: false,
    error: null
  }),
  mutations: {
    SET_ITEMS(state, payload) { state.items = payload; },
    SET_LOADING(state, payload) { state.loading = payload; },
    SET_ERROR(state, payload) { state.error = payload; }
  },
  actions: {
    async fetchProductos({ commit }) {
      commit('SET_LOADING', true);
      try {
        const response = await axios.get('https://makeup-api.herokuapp.com/api/v1/products.json?brand=maybelline');
        
        // Mapeamos los datos para que coincidan con tus componentes
        const productosLimpios = response.data.map(prod => ({
          id: prod.id,
          title: prod.name,
          price: prod.price * 900, // Convertimos aprox a CLP para que se vea real
          image: prod.image_link,
          category: prod.product_type === 'mascara' ? 'Pestañas' : 'Maquillaje'
        }));
        
        commit('SET_ITEMS', productosLimpios);
      } catch (err) {
        commit('SET_ERROR', 'No se pudo conectar con el catálogo de belleza');
      } finally {
        commit('SET_LOADING', false);
      }
    }
  },
  getters: {
    filteredProducts: (state, getters, rootState) => {
      const cat = rootState.filters.category;
      if (cat === 'Todos') return state.items;
      return state.items.filter(item => item.category === cat);
    }
  }
};