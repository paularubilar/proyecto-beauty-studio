describe('Beauty Studio - Flujo de Cliente', () => {
    it('Permite a la usuaria filtrar por categoría de Pestañas', () => {
      cy.visit('/'); // Entra a la web
      
      // Verifica que el título elegante esté presente
      cy.contains('h2', 'Tienda de Productos').should('be.visible');
      
      // Simula clic en el botón de filtro "Pestañas"
      cy.contains('button', 'Pestañas').click();
      
      // Verifica que la URL o el estado cambie y se muestren productos
      cy.get('.product-card').should('exist');
      cy.get('.filter-btn--active').should('contain', 'Pestañas');
    });
  });