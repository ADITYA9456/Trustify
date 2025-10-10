describe('Store Browsing and Rating', () => {
  beforeEach(() => {
    // Login as normal user before each test
    cy.clearLocalStorage();
    cy.loginViaAPI('user@example.com', 'User@123');
  });

  describe('Browse Stores', () => {
    it('should display list of stores', () => {
      cy.visit('/user/dashboard');

      // Should show stores
      cy.contains('Browse Stores').should('be.visible');
      cy.get('[data-testid="store-card"]', { timeout: 10000 }).should('have.length.greaterThan', 0);
    });

    it('should search stores by name', () => {
      cy.visit('/user/dashboard');

      // Wait for stores to load
      cy.get('[data-testid="store-card"]', { timeout: 10000 }).should('exist');

      // Search for a store
      cy.get('input[placeholder*="Search"]').type('Store');

      // Results should be filtered
      cy.get('[data-testid="store-card"]').each(($el) => {
        cy.wrap($el).should('contain.text', 'Store');
      });
    });

    it('should sort stores by name', () => {
      cy.visit('/user/dashboard');

      cy.get('[data-testid="store-card"]', { timeout: 10000 }).should('exist');

      // Select sort option
      cy.get('select').contains('Sort').parent().select('name');

      // Stores should be sorted
      cy.get('[data-testid="store-card"]').should('exist');
    });

    it('should paginate stores', () => {
      cy.visit('/user/dashboard');

      cy.get('[data-testid="store-card"]', { timeout: 10000 }).should('exist');

      // Check if pagination exists
      cy.get('[data-testid="pagination"]').should('exist');

      // Click next page if available
      cy.get('button').contains('Next').then(($btn) => {
        if (!$btn.is(':disabled')) {
          cy.wrap($btn).click();
          cy.get('[data-testid="store-card"]').should('exist');
        }
      });
    });
  });

  describe('Rate Store', () => {
    it('should open rating modal when clicking rate button', () => {
      cy.visit('/user/dashboard');

      cy.get('[data-testid="store-card"]', { timeout: 10000 }).first().within(() => {
        cy.contains('button', 'Rate').click();
      });

      // Modal should open
      cy.get('[data-testid="rating-modal"]').should('be.visible');
      cy.contains('Rate Store').should('be.visible');
    });

    it('should submit a 5-star rating with comment', () => {
      cy.visit('/user/dashboard');

      cy.get('[data-testid="store-card"]', { timeout: 10000 }).first().within(() => {
        cy.contains('button', 'Rate').click();
      });

      // Select 5 stars
      cy.get('[data-testid="star-5"]').click();

      // Enter comment
      cy.get('textarea[name="comment"]').type('Excellent service and quality!');

      // Submit rating
      cy.contains('button', 'Submit Rating').click();

      // Should show success message
      cy.contains('Rating submitted successfully', { matchCase: false }).should('be.visible');
    });

    it('should update existing rating (upsert)', () => {
      cy.visit('/user/dashboard');

      cy.get('[data-testid="store-card"]', { timeout: 10000 }).first().within(() => {
        cy.contains('button', 'Rate').click();
      });

      // Select 3 stars
      cy.get('[data-testid="star-3"]').click();

      // Enter comment
      cy.get('textarea[name="comment"]').type('Updated rating - average experience');

      // Submit rating
      cy.contains('button', 'Submit Rating').click();

      // Should show success message
      cy.contains('Rating', { matchCase: false }).should('be.visible');
    });

    it('should validate minimum rating of 1 star', () => {
      cy.visit('/user/dashboard');

      cy.get('[data-testid="store-card"]', { timeout: 10000 }).first().within(() => {
        cy.contains('button', 'Rate').click();
      });

      // Try to submit without selecting stars
      cy.contains('button', 'Submit Rating').click();

      // Should show validation error or prevent submission
      cy.get('[data-testid="rating-modal"]').should('be.visible');
    });

    it('should close modal when clicking cancel', () => {
      cy.visit('/user/dashboard');

      cy.get('[data-testid="store-card"]', { timeout: 10000 }).first().within(() => {
        cy.contains('button', 'Rate').click();
      });

      cy.get('[data-testid="rating-modal"]').should('be.visible');

      // Click cancel
      cy.contains('button', 'Cancel').click();

      // Modal should close
      cy.get('[data-testid="rating-modal"]').should('not.exist');
    });
  });

  describe('View Store Details', () => {
    it('should display store ratings', () => {
      cy.visit('/user/dashboard');

      cy.get('[data-testid="store-card"]', { timeout: 10000 }).first().within(() => {
        // Should show average rating
        cy.get('[data-testid="average-rating"]').should('exist');
      });
    });

    it('should show empty state when no stores found', () => {
      cy.visit('/user/dashboard');

      // Search for non-existent store
      cy.get('input[placeholder*="Search"]').type('NonExistentStore12345XYZ');

      // Should show empty state
      cy.contains('No stores found', { matchCase: false }).should('be.visible');
    });
  });
});
