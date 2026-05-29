// ***********************************************
// IdliStack — Logout Spec (Modular)
// ***********************************************

const credentials = require('../fixtures/credentials.json');

describe('IdliStack Staging — Logout Spec', () => {

  credentials.googleAccounts.forEach((account, accountIndex) => {

    describe(`User ${accountIndex + 1}: ${account.email}`, () => {

      beforeEach(() => {
        const { email, validPassword } = account;
        // Ensure user is logged in
        cy.visit('/login');
        cy.googleLogin(email, validPassword);
        // Visit dashboard (or the page where "Sign out" is visible)
        cy.visit('/dashboard');
      });

      it('Should perform sign out and verify redirect to login page', () => {
        // STEP 1: Perform sign out
        cy.contains('Sign out', { matchCase: false, timeout: 15000 })
          .should('be.visible')
          .click();

        // STEP 2: Verify redirect to login page
        cy.url({ timeout: 30000 }).should('include', '/login');
        cy.contains('Sign in with Google').should('be.visible');
        cy.log('✅ Signed out successfully');
      });

    });

  });

});
