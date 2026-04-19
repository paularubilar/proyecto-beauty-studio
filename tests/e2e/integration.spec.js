import { mount } from '@vue/test-utils';
import { createStore } from 'vuex';
import App from '@/App.vue';

describe('App.vue - Gestión de Errores', () => {
  it('muestra el mensaje de error cuando el estado de la API es fallido', async () => {
    // Creamos un "mock" del store de Vuex con un error cargado
    const store = createStore({
      state: {
        products: { 
          error: 'Error de conexión: No se pudieron cargar los productos.', 
          items: [], 
          loading: false 
        },
        filters: { category: 'Todos' }
      }
    });

    const wrapper = mount(App, {
      global: {
        plugins: [store],
        stubs: ['Navbar', 'ProductCard'] // Ignoramos componentes hijos para enfocar el test
      }
    });

    // Verificamos que el texto del error que pusimos en el store aparezca en la pantalla
    expect(wrapper.text()).toContain('Error de conexión');
  });
});