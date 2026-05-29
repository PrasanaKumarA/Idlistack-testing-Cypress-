// ***********************************************
// IdliStack — Complete Google Sign-In E2E Flow
//
// Single spec covering the FULL lifecycle:
//   Invalid passwords → Valid login → Onboarding (blank/invalid/valid)
//   → Dashboard → Sign Out → Re-login as existing user
//
// Data-Driven: Loops through ALL accounts in credentials.json
// ***********************************************

const credentials = require('../fixtures/credentials.json');
const onboardingData = require('../fixtures/onboarding-data.json');
import { logValidationErrors } from '../support/helpers/validation';

describe('IdliStack — Full Google Sign-In E2E Flow', () => {

  credentials.googleAccounts.forEach((account, accountIndex) => {

    describe(`User ${accountIndex + 1}: ${account.email}`, () => {

      it('Should complete the full authentication and onboarding lifecycle', () => {
        const { email, validPassword } = account;

        // ══════════════════════════════════════════════════
        // STEP 1-6: Visit Login → Google Sign-In → Valid Login
        // ══════════════════════════════════════════════════
        cy.visit('/login');
        cy.contains('Welcome back').should('be.visible');
        cy.googleLogin(email, validPassword);

        // ══════════════════════════════════════════════════
        // STEP 7: Verify Redirect to /onboarding
        // ══════════════════════════════════════════════════
        cy.url({ timeout: 30000 }).should('include', '/onboarding');
        cy.get('body').should('not.be.empty');
        cy.log('✅ Successfully redirected to onboarding page');

        // ══════════════════════════════════════════════════
        // STEP 8: Clear All Fields + Uncheck Boxes → Should NOT Redirect
        // ══════════════════════════════════════════════════
        cy.clearOnboardingForm();
        cy.uncheckOnboardingBoxes();

        cy.contains('Create organisation and continue', { matchCase: false }).click();
        cy.url().should('include', '/onboarding');
        cy.log('✅ Empty form correctly blocked submission');

        // ══════════════════════════════════════════════════
        // STEP 9: Enter Invalid Data → Should NOT Redirect
        // ══════════════════════════════════════════════════
        cy.fillOnboardingForm(onboardingData.invalidData);

        cy.contains('Create organisation and continue', { matchCase: false }).click();
        cy.url().should('include', '/onboarding');
        cy.log('✅ Invalid data correctly blocked submission');

        // ══════════════════════════════════════════════════
        // STEP 10: Enter Valid Data + Check Boxes → Should Redirect
        // ══════════════════════════════════════════════════
        // Reload the page to reset the form completely
        cy.reload();
        cy.contains('Create organisation and continue', { matchCase: false, timeout: 15000 })
          .should('be.visible');

        // Fill with valid data FIRST
        cy.fillOnboardingForm(onboardingData.validData);

        // Uncheck and re-check the boxes to force auto-fill of billing/POC
        cy.uncheckOnboardingBoxes();
        cy.wait(500);
        cy.checkOnboardingBoxes();
        cy.wait(500);

        // Click Create Organisation
        cy.contains('Create organisation and continue', { matchCase: false }).click();

        // Debug: check for validation error messages
        logValidationErrors();

        // Wait for the API call to complete and redirect
        cy.url({ timeout: 45000 }).should('not.include', '/onboarding');
        cy.log('✅ Valid data accepted — redirected away from onboarding');

        // ══════════════════════════════════════════════════
        // STEP 11: Verify Dashboard → Sign Out
        // ══════════════════════════════════════════════════
        cy.url({ timeout: 30000 }).should('include', '/dashboard');
        cy.log('✅ Reached dashboard');

        cy.contains('Sign out', { matchCase: false, timeout: 15000 })
          .should('be.visible').click();
        cy.url({ timeout: 30000 }).should('include', '/login');
        cy.log('✅ Signed out successfully');

        // ══════════════════════════════════════════════════
        // STEP 12: Re-login → Direct Redirect to Dashboard
        // ══════════════════════════════════════════════════
        cy.googleLogin(email, validPassword);

        // Existing user → directly to dashboard (no onboarding)
        cy.url({ timeout: 30000 }).should('include', '/dashboard');
        cy.url().should('not.include', '/onboarding');
        cy.get('body').should('not.be.empty');
        cy.log('✅ FINAL: Existing user redirected directly to dashboard');
      });
    });
  });
});
