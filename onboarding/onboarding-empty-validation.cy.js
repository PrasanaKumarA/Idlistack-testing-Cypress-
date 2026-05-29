// ***********************************************
// IdliStack — Onboarding Empty Form Validation Spec (Modular)
// ***********************************************

const credentials = require('../fixtures/credentials.json');

describe('IdliStack Staging — Onboarding Empty Form Validation Spec', () => {

  credentials.googleAccounts.forEach((account, accountIndex) => {

    describe(`User ${accountIndex + 1}: ${account.email}`, () => {

      beforeEach(() => {
        const { email, validPassword } = account;
        // Log in & ensure we are on the onboarding page
        cy.visit('/login');
        cy.googleLogin(email, validPassword);
        cy.visit('/onboarding');
        cy.url({ timeout: 30000 }).should('include', '/onboarding');
      });

      it('Should block submission on empty form validation', () => {
        // STEP 1: Clear all form fields
        cy.clearOnboardingForm();

        // STEP 2: Uncheck billing and POC checkboxes
        cy.uncheckOnboardingBoxes();

        // STEP 3: Submit empty form
        cy.contains('Create organisation and continue', { matchCase: false }).click();

        // STEP 4: Verify validation blocks redirect (URL remains /onboarding)
        cy.url().should('include', '/onboarding');
        cy.log('✅ Empty form correctly blocked submission');
      });

    });

  });

});
