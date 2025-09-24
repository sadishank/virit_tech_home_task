describe('test', function() {
  it('signup (stub OTP verify)', function() {
    cy.visit('https://authorized-partner.netlify.app/register?step=setup');

    cy.get('[name="firstName"]').type('testing123');
    cy.get('[name="lastName"]').type('testing123');
    cy.get('[name="email"]').type('testerr@gmail.com');
    cy.get('[name="phoneNumber"]').type('3584573995090');
    cy.get('[name="password"]').type('Test123#');
    cy.get('[name="confirmPassword"]').type('Test123#');

    cy.get('.justify-end > .inline-flex').click();

    cy.intercept(
      { method: 'POST', url: /verify|otp/i },
      {
        statusCode: 200,
        body: { success: true, token: 'fake-jwt-for-tests' }
      }
    ).as('verifyOtp');

    cy.get('input[data-input-otp="true"]').clear().type('000000', { force: true });
    cy.get('.inline-flex').click();

    cy.wait('@verifyOtp').its('response.statusCode').should('eq', 200);
  });
});
