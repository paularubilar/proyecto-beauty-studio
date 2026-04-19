import { mount } from '@vue/test-utils';
import { createStore } from 'vuex';
import App from '../../src/App.vue';

describe('App.vue - Gestión de Errores', () => {
  it('muestra el mensaje de error cuando el estado de la API es fallido', async () => {
    // Creamos el store con los módulos y datos que App.vue espera
    const store = createStore({
      state: {
        // Simulamos el estado de carga y error
        cargando: false,
        error: 'Error de conexión: No se pudieron cargar los productos.',
        products: { 
          items: [], 
          loading: false,
          servicios: [] // Agregamos esto para que el v-for de servicios no falle
        },
        filters: { category: 'Todos' }
      },
      getters: {
        // El componente App usa este getter para la lista de productos
        filteredProducts: () => [] 
      },
      actions: {
        // Mock de la acción que se dispara en onMounted
        'products/fetchProductos': jest.fn() 
      }
    });

    const wrapper = mount(App, {
      global: {
        plugins: [store],
        stubs: ['Navbar', 'ProductCard', 'ServiceCard'] 
      }
    });

    // Verificamos que el texto del error aparezca
    expect(wrapper.text()).toContain('Error de conexión');
  });
});