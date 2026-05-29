// ***********************************************
// IdliStack — Custom Cypress Commands for Staging
// Production-Ready | Data-Driven | Reusable
// ***********************************************

/**
 * googleLogin — Performs Google OAuth login flow using cy.origin
 * @param {string} email
 * @param {string} validPassword
 */
Cypress.Commands.add('googleLogin', (email, validPassword) => {
    cy.contains('Sign in with Google').should('be.visible').click();

    cy.origin(
      'https://accounts.google.com',
      { args: { email, validPassword } },
      ({ email, validPassword }) => {
        Cypress.on('uncaught:exception', () => false);

        // Enter email
        cy.get('input[type="email"]', { timeout: 20000 })
          .should('be.visible').clear().type(email, { delay: 50 });
        cy.get('#identifierNext button', { timeout: 10000 }).click();

        // Enter valid password
        cy.get('input[type="password"]', { timeout: 20000 })
          .filter(':visible').first()
          .type(validPassword, { log: false, delay: 50 });
        cy.get('#passwordNext button', { timeout: 10000 }).click();

        cy.log('✅ Valid password entered');
      }
    );
});

/**
 * clearOnboardingForm — Clears editable fields only (skips readonly fields like email)
 */
Cypress.Commands.add('clearOnboardingForm', () => {
    // Clear all visible, non-readonly text/tel inputs
    cy.get('input:not([readonly]):not([type="checkbox"]):not([type="radio"]):not([type="hidden"])').each(($el) => {
        if ($el.is(':visible') && $el.val()) {
            cy.wrap($el).clear({ force: true });
        }
    });

    // Clear all visible textareas
    cy.get('textarea').each(($el) => {
        if ($el.is(':visible') && $el.val()) {
            cy.wrap($el).clear({ force: true });
        }
    });
});

/**
 * fillOnboardingForm — Fills the onboarding form with provided data object
 * @param {Object} data — { name, phone, email, addressLine1, city }
 */
Cypress.Commands.add('fillOnboardingForm', (data) => {
    if (data.name) {
        cy.get('input[placeholder*="Company/NGO/NPO/Individual Name"]')
            .first().clear({ force: true }).type(data.name);
    }
    if (data.customerType) {
        cy.contains('label', 'Type of Customer').parent().then(($parent) => {
            const $select = $parent.find('select');
            if ($select.length > 0) {
                cy.wrap($select).select(data.customerType, { force: true });
            } else {
                cy.wrap($parent).click();
                cy.get('body').contains(new RegExp(`^${data.customerType}$`)).click({ force: true });
            }
        });
    }
    if (data.addressType) {
        cy.contains('label', 'Address Type').parent().then(($parent) => {
            const $select = $parent.find('select');
            if ($select.length > 0) {
                cy.wrap($select).select(data.addressType, { force: true });
            } else {
                cy.wrap($parent).click();
                cy.get('body').contains(new RegExp(`^${data.addressType}$`)).click({ force: true });
            }
        });
    }
    if (data.phone) {
        cy.get('input[placeholder="Mobile number"]')
            .first().clear({ force: true }).type(data.phone);
    }
    if (data.email) {
        cy.get('input[type="email"]').first()
            .clear({ force: true }).type(data.email, { force: true });
    }
    if (data.addressLine1) {
        // Use a more robust selector for Address Line 1
        cy.contains('label', 'Address Line 1').then(($label) => {
            // Try sibling input first
            const $input = $label.parent().find('input').first();
            if ($input.length) {
                cy.wrap($input).clear({ force: true }).type(data.addressLine1);
            }
        });
    }
    if (data.city) {
        cy.get('input[placeholder="Enter postal code or location"]')
            .first().clear({ force: true }).type(data.city);
    }
    if (data.state) {
        cy.contains('label', 'State').then(($label) => {
            const id = $label.attr('for');
            if (id) {
                cy.get(`#${id}`).clear({ force: true }).type(data.state);
            } else {
                let $input = $label.parent().find('input');
                if (!$input.length) $input = $label.parent().siblings().find('input');
                if ($input.length) {
                    cy.wrap($input.first()).clear({ force: true }).type(data.state);
                }
            }
        });
    }
    if (data.postalCode) {
        cy.contains('label', 'Postal Code').then(($label) => {
            const id = $label.attr('for');
            if (id) {
                cy.get(`#${id}`).clear({ force: true }).type(data.postalCode);
            } else {
                let $input = $label.parent().find('input');
                if (!$input.length) $input = $label.parent().siblings().find('input');
                if ($input.length) {
                    cy.wrap($input.first()).clear({ force: true }).type(data.postalCode);
                }
            }
        });
    }
    if (data.country) {
        cy.contains('label', 'Country').then(($label) => {
            const id = $label.attr('for');
            if (id) {
                cy.get(`#${id}`).clear({ force: true }).type(data.country);
            } else {
                let $input = $label.parent().find('input');
                if (!$input.length) $input = $label.parent().siblings().find('input');
                if ($input.length) {
                    cy.wrap($input.first()).clear({ force: true }).type(data.country);
                }
            }
        });
    }
});

/**
 * uncheckOnboardingBoxes — Unchecks Billing and POC checkboxes if checked
 */
Cypress.Commands.add('uncheckOnboardingBoxes', () => {
    cy.contains('Billing details will be same as above').then(($el) => {
        const $checkbox = $el.closest('label').find('input[type="checkbox"]');
        if ($checkbox.length && $checkbox.is(':checked')) {
            cy.wrap($el).click();
        }
    });
    cy.contains('POC details will be same as above').then(($el) => {
        const $checkbox = $el.closest('label').find('input[type="checkbox"]');
        if ($checkbox.length && $checkbox.is(':checked')) {
            cy.wrap($el).click();
        }
    });
});

/**
 * checkOnboardingBoxes — Re-checks Billing and POC checkboxes if unchecked
 */
Cypress.Commands.add('checkOnboardingBoxes', () => {
    cy.contains('Billing details will be same as above').then(($el) => {
        const $checkbox = $el.closest('label').find('input[type="checkbox"]');
        if ($checkbox.length && !$checkbox.is(':checked')) {
            cy.wrap($el).click();
        }
    });
    cy.contains('POC details will be same as above').then(($el) => {
        const $checkbox = $el.closest('label').find('input[type="checkbox"]');
        if ($checkbox.length && !$checkbox.is(':checked')) {
            cy.wrap($el).click();
        }
    });
});
