describe('Authentication Flow', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    cy.clearLocalStorage();
  });

  describe('Signup', () => {
    const timestamp = Date.now();
    const testUser = {
      name: `Test User Account Name ${timestamp}`,
      email: `testuser${timestamp}@example.com`,
      password: 'Test@123',
      role: 'normal_user',
      address: '123 Test Street, Test City, State 12345',
    };

    it('should sign up a new user successfully', () => {
      cy.signup(testUser);

      // Should redirect to login page with success message
      cy.url().should('include', '/login');
      cy.contains('Registration successful').should('be.visible');
    });

    it('should show validation errors for invalid input', () => {
      cy.visit('/signup');

      // Submit with empty fields
      cy.get('button[type="submit"]').click();

      // Should show validation errors
      cy.contains('Name is required').should('be.visible');
      cy.contains('Email is required').should('be.visible');
      cy.contains('Password is required').should('be.visible');
    });

    it('should show error for short name', () => {
      cy.visit('/signup');
      cy.get('input[name="name"]').type('Short');
      cy.get('input[name="email"]').type('test@example.com');
      cy.get('input[name="password"]').type('Test@123');
      cy.get('button[type="submit"]').click();

      cy.contains('Name must be at least 20 characters').should('be.visible');
    });

    it('should show error for weak password', () => {
      cy.visit('/signup');
      cy.get('input[name="name"]').type('Test User Account Name For Validation');
      cy.get('input[name="email"]').type('test@example.com');
      cy.get('input[name="password"]').type('test123'); // No uppercase or special char
      cy.get('button[type="submit"]').click();

      cy.contains('Password must contain at least one uppercase letter').should('be.visible');
    });
  });

  describe('Login', () => {
    it('should login with valid credentials', () => {
      // Use demo user credentials
      cy.login('user@example.com', 'User@123');

      // Should redirect to user dashboard
      cy.url().should('include', '/user/dashboard');
      cy.contains('Browse Stores').should('be.visible');
    });

    it('should show error for invalid credentials', () => {
      cy.visit('/login');
      cy.get('input[name="email"]').type('wrong@example.com');
      cy.get('input[name="password"]').type('WrongPassword@123');
      cy.get('button[type="submit"]').click();

      // Should show error message
      cy.contains('Invalid credentials', { matchCase: false }).should('be.visible');
    });

    it('should login as admin and redirect to admin dashboard', () => {
      cy.login('admin@example.com', 'Admin@123');
      cy.url().should('include', '/admin/dashboard');
      cy.contains('Admin Dashboard').should('be.visible');
    });

    it('should login as owner and redirect to owner dashboard', () => {
      cy.login('owner@example.com', 'Owner@123');
      cy.url().should('include', '/owner/dashboard');
      cy.contains('My Stores').should('be.visible');
    });
  });

  describe('Logout', () => {
    it('should logout successfully', () => {
      cy.login('user@example.com', 'User@123');
      cy.url().should('include', '/user/dashboard');

      cy.logout();

      // Should clear localStorage
      cy.window().then((window) => {
        expect(window.localStorage.getItem('accessToken')).to.be.null;
        expect(window.localStorage.getItem('user')).to.be.null;
      });
    });
  });

  describe('Protected Routes', () => {
    it('should redirect to login when accessing protected route without auth', () => {
      cy.visit('/user/dashboard');
      cy.url().should('include', '/login');
    });

    it('should redirect to login when accessing admin route without auth', () => {
      cy.visit('/admin/dashboard');
      cy.url().should('include', '/login');
    });
  });
});
