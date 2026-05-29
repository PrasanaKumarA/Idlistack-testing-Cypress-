// ***********************************************
// IdliStack — Existing User Login Spec (Modular)
// ***********************************************

const credentials = require('../fixtures/credentials.json');

describe('IdliStack Staging — Existing User Login Spec', () => {

  credentials.googleAccounts.forEach((account, accountIndex) => {

    describe(`User ${accountIndex + 1}: ${account.email}`, () => {

      it('Should login as an existing user, skip onboarding, and redirect directly to dashboard', () => {
        const { email, validPassword } = account;

        // STEP 1: Visit login and login via Google
        cy.visit('/login');
        cy.googleLogin(email, validPassword);

        // STEP 2: Verify onboarding is skipped and redirected directly to dashboard
        cy.url({ timeout: 30000 }).should('include', '/dashboard');
        cy.url().should('not.include', '/onboarding');
        cy.get('body').should('not.be.empty');
        cy.log('✅ Existing user redirected directly to dashboard');
      });

    });

  });

});
