import { shallowMount } from '@vue/test-utils';
import ProductCard from '../../src/components/ProductCard.vue';

describe('ProductCard.vue', () => {
  it('renderiza el nombre y el precio del producto correctamente', () => {
    const producto = { id: 1, title: 'Serum Facial', price: 15000, image: 'https://via.placeholder.com/150' };
    const wrapper = shallowMount(ProductCard, {
      props: { producto }
    });
    
    expect(wrapper.text()).toContain('Serum Facial');
    expect(wrapper.text()).toContain('15.000');
  });
});