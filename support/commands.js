// Custom Commands untuk Pengujian Otomatisasi ParaBank - Kelompok 11

Cypress.Commands.add('registerParaBankUser', (username, password = 'Password123!') => {
  cy.visit('https://parabank.parasoft.com/parabank/index.htm');
  cy.contains('Register').click();

  cy.get('input[id="customer.firstName"]').type('Fadhil');
  cy.get('input[id="customer.lastName"]').type('Badruzzaman');
  cy.get('input[id="customer.address.street"]').type('Jl. Kebon Jeruk No. 11');
  cy.get('input[id="customer.address.city"]').type('Jakarta');
  cy.get('input[id="customer.address.state"]').type('DKI Jakarta');
  cy.get('input[id="customer.address.zipCode"]').type('11530');
  cy.get('input[id="customer.phoneNumber"]').type('081219439944');
  cy.get('input[id="customer.ssn"]').type('123-45-6789');

  cy.get('input[id="customer.username"]').type(username);
  cy.get('input[id="customer.password"]').type(password);
  cy.get('input[id="repeatedPassword"]').type(password);

  cy.get('input[value="Register"]').click();
  cy.contains(`Welcome ${username}`).should('be.visible');
});
