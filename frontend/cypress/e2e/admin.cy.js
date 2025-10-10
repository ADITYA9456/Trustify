describe('Admin Dashboard', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.loginViaAPI('admin@example.com', 'Admin@123');
  });

  describe('Dashboard Stats', () => {
    it('should display dashboard statistics', () => {
      cy.visit('/admin/dashboard');

      // Should show stats cards
      cy.contains('Total Users').should('be.visible');
      cy.contains('Total Stores').should('be.visible');
      cy.contains('Total Ratings').should('be.visible');

      // Stats should have numbers
      cy.get('[data-testid="stat-users"]').should('exist');
      cy.get('[data-testid="stat-stores"]').should('exist');
      cy.get('[data-testid="stat-ratings"]').should('exist');
    });
  });

  describe('User Management', () => {
    it('should display users list', () => {
      cy.visit('/admin/dashboard');

      // Click users tab
      cy.contains('button', 'Users').click();

      // Should show users table
      cy.get('[data-testid="users-table"]').should('be.visible');
      cy.get('table').within(() => {
        cy.contains('th', 'Name').should('be.visible');
        cy.contains('th', 'Email').should('be.visible');
        cy.contains('th', 'Role').should('be.visible');
      });
    });

    it('should open create user modal', () => {
      cy.visit('/admin/dashboard');
      cy.contains('button', 'Users').click();

      cy.contains('button', 'Add User').click();

      // Modal should open
      cy.get('[data-testid="user-modal"]').should('be.visible');
      cy.contains('Create User').should('be.visible');
    });

    it('should create a new user', () => {
      const timestamp = Date.now();
      cy.visit('/admin/dashboard');
      cy.contains('button', 'Users').click();
      cy.contains('button', 'Add User').click();

      // Fill form
      cy.get('input[name="name"]').type(`Admin Created User ${timestamp}`);
      cy.get('input[name="email"]').type(`adminuser${timestamp}@example.com`);
      cy.get('input[name="password"]').type('AdminUser@123');
      cy.get('select[name="role"]').select('normal_user');

      // Submit
      cy.contains('button', 'Create').click();

      // Should show success message
      cy.contains('User created successfully', { matchCase: false }).should('be.visible');
    });

    it('should edit a user', () => {
      cy.visit('/admin/dashboard');
      cy.contains('button', 'Users').click();

      // Click edit on first user
      cy.get('[data-testid="users-table"]')
        .find('button')
        .contains('Edit')
        .first()
        .click();

      // Modal should open with user data
      cy.get('[data-testid="user-modal"]').should('be.visible');

      // Update name
      cy.get('input[name="name"]').clear().type('Updated User Name By Admin Test');

      // Submit
      cy.contains('button', 'Update').click();

      // Should show success message
      cy.contains('User updated successfully', { matchCase: false }).should('be.visible');
    });

    it('should delete a user', () => {
      cy.visit('/admin/dashboard');
      cy.contains('button', 'Users').click();

      // Get initial user count
      cy.get('[data-testid="users-table"]')
        .find('tr')
        .its('length')
        .then(initialCount => {
          // Click delete on last user
          cy.get('[data-testid="users-table"]')
            .find('button')
            .contains('Delete')
            .last()
            .click();

          // Confirm deletion
          cy.contains('button', 'Confirm').click();

          // User count should decrease (or show success message)
          cy.contains('User deleted successfully', { matchCase: false }).should('be.visible');
        });
    });
  });

  describe('Store Management', () => {
    it('should display stores list', () => {
      cy.visit('/admin/dashboard');

      // Click stores tab
      cy.contains('button', 'Stores').click();

      // Should show stores table
      cy.get('[data-testid="stores-table"]').should('be.visible');
    });

    it('should edit a store', () => {
      cy.visit('/admin/dashboard');
      cy.contains('button', 'Stores').click();

      // Click edit on first store
      cy.get('[data-testid="stores-table"]')
        .find('button')
        .contains('Edit')
        .first()
        .click();

      // Modal should open
      cy.get('[data-testid="store-modal"]').should('be.visible');

      // Update store name
      cy.get('input[name="name"]').clear().type('Admin Updated Store Name');

      // Submit
      cy.contains('button', 'Update').click();

      // Should show success message
      cy.contains('Store updated successfully', { matchCase: false }).should('be.visible');
    });

    it('should delete a store', () => {
      cy.visit('/admin/dashboard');
      cy.contains('button', 'Stores').click();

      // Click delete on last store
      cy.get('[data-testid="stores-table"]')
        .find('button')
        .contains('Delete')
        .last()
        .click();

      // Confirm deletion
      cy.contains('button', 'Confirm').click();

      // Should show success message
      cy.contains('Store deleted successfully', { matchCase: false }).should('be.visible');
    });
  });

  describe('Pagination', () => {
    it('should paginate users list', () => {
      cy.visit('/admin/dashboard');
      cy.contains('button', 'Users').click();

      // Check if pagination exists
      cy.get('[data-testid="pagination"]').should('exist');

      // Check page info
      cy.contains('Page').should('be.visible');
    });
  });
});
