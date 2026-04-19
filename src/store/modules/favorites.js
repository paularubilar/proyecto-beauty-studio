const favorites = {
    namespaced: true,
    state: () => ({
      list: [] // Aquí se guardarán los IDs de los servicios favoritos
    }),
    mutations: {
      TOGGLE_FAVORITE(state, productId) {
        const index = state.list.indexOf(productId);
        if (index > -1) {
          state.list.splice(index, 1);
        } else {
          state.list.push(productId);
        }
      }
    },
    actions: {
      // Espacio para futuras acciones (ej: guardar favoritos en Firebase)
    }
  };
  
  export default favorites;