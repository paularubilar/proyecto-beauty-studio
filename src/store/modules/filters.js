const filters = {
  namespaced: true, // Esto es lo que permite usar 'filters/SET_CATEGORIA'
  state: () => ({
    category: 'Todos'
  }),
  mutations: {
    SET_CATEGORIA(state, payload) {
      state.category = payload;
    }
  }
};

export default filters;