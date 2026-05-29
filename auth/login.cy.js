// ***********************************************
// IdliStack — Login Spec (Modular)
// ***********************************************

const credentials = require('../fixtures/credentials.json');

describe('IdliStack Staging — Login Spec', () => {

  credentials.googleAccounts.forEach((account, accountIndex) => {

    describe(`User ${accountIndex + 1}: ${account.email}`, () => {

      it('Should visit login page, verify UI, perform Google login, and redirect', () => {
        const { email, validPassword } = account;

        // STEP 1: Visit login page & verify login UI
        cy.visit('/login');
        cy.contains('Welcome back').should('be.visible');
        cy.contains('Sign in with Google').should('be.visible');

        // STEP 2: Perform Google login
        cy.googleLogin(email, validPassword);

        // STEP 3: Verify redirect after login (to onboarding or dashboard depending on state)
        cy.url({ timeout: 30000 }).should((url) => {
          expect(url).to.match(/\/onboarding|\/dashboard/);
        });
        cy.log('✅ Successfully logged in and redirected');
      });

    });

  });

});
