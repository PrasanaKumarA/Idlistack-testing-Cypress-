// ***********************************************
// IdliStack — Onboarding Success Spec (Modular)
// ***********************************************

const credentials = require('../fixtures/credentials.json');
const onboardingData = require('../fixtures/onboarding-data.json');
import { logValidationErrors } from '../support/helpers/validation';

describe('IdliStack Staging — Onboarding Success Spec', () => {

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

      it('Should submit valid onboarding details and redirect to dashboard', () => {
        // STEP 1: Reload page to clear any remnants of previous validations
        cy.reload();
        cy.contains('Create organisation and continue', { matchCase: false, timeout: 15000 })
          .should('be.visible');

        // STEP 2: Fill onboarding form with valid data
        cy.fillOnboardingForm(onboardingData.validData);

        // STEP 3: Handle checkboxes (uncheck and recheck to sync auto-fill fields)
        cy.uncheckOnboardingBoxes();
        cy.wait(500);
        cy.checkOnboardingBoxes();
        cy.wait(500);

        // STEP 4: Submit form
        cy.contains('Create organisation and continue', { matchCase: false }).click();

        // STEP 5: Run helper to inspect and log validation error messages if any
        logValidationErrors();

        // STEP 6: Verify successful redirect to dashboard
        cy.url({ timeout: 45000 }).should('include', '/dashboard');
        cy.log('✅ Valid onboarding data accepted — redirected to dashboard');
      });

    });

  });

});
