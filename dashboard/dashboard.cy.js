// ***********************************************
// IdliStack — Dashboard Spec (Modular)
// ***********************************************

const credentials = require('../fixtures/credentials.json');

describe('IdliStack Staging — Dashboard Spec', () => {

  credentials.googleAccounts.forEach((account, accountIndex) => {

    describe(`User ${accountIndex + 1}: ${account.email}`, () => {

      beforeEach(() => {
        const { email, validPassword } = account;
        // Ensure user is logged in
        cy.visit('/login');
        cy.googleLogin(email, validPassword);
        // Visit the dashboard page
        cy.visit('/dashboard');
      });

      it('Should verify that dashboard page loads and key elements are visible', () => {
        // STEP 1: Verify correct URL
        cy.url({ timeout: 30000 }).should('include', '/dashboard');

        // STEP 2: Verify body is loaded and not empty
        cy.get('body').should('not.be.empty');

        // STEP 3: Verify important dashboard elements are visible (e.g. Sign out button)
        cy.contains('Sign out', { matchCase: false, timeout: 15000 }).should('be.visible');

        cy.log('✅ Dashboard verification complete');
      });

    });

  });

});
