/**
 * Helper to inspect the page for any validation errors and log them.
 */
export function logValidationErrors() {
  cy.wait(3000);
  cy.get('body').then(($body) => {
    // Log any visible error messages on the page
    const errors = $body.find('[class*="error"], [class*="Error"], [role="alert"], .text-red, .text-error, .text-destructive');
    if (errors.length > 0) {
      errors.each((i, el) => {
        const text = el.textContent.trim();
        if (text && text !== '*') {
          cy.log(`⚠️ Validation error found: ${text}`);
        }
      });
    }
  });
}
