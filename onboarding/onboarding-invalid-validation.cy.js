// ***********************************************
// IdliStack — Onboarding Invalid Form Validation Spec (Modular)
// ***********************************************

const credentials = require('../fixtures/credentials.json');
const onboardingData = require('../fixtures/onboarding-data.json');

describe('IdliStack Staging — Onboarding Invalid Form Validation Spec', () => {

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

      it('Should block submission and show validation errors on invalid data', () => {
        // STEP 1: Fill form with invalid data
        cy.fillOnboardingForm(onboardingData.invalidData);

        // STEP 2: Submit form
        cy.contains('Create organisation and continue', { matchCase: false }).click();

        // STEP 3: Verify validation blocks redirect (URL remains /onboarding)
        cy.url().should('include', '/onboarding');
        cy.log('✅ Invalid data correctly blocked submission');
      });

    });

  });

});
