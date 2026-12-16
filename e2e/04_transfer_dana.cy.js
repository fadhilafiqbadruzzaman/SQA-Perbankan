describe('Fitur 4: Modul Transfer Dana Antar-Rekening - Kelompok 11', () => {
  const randomId = Math.floor(100000 + Math.random() * 900000);
  const username = `trf_sqa_${randomId}`;
  const password = 'Password123!';

  before(() => {
    // Registrasi akun baru dan buka rekening kedua (SAVINGS) sebagai rekening tujuan transfer
    cy.registerParaBankUser(username, password);

    cy.contains('Open New Account').click();
    cy.get('select[id="type"]').select('SAVINGS');
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);
    cy.wait(500);
    cy.get('input[value="Open New Account"]').click();
    cy.contains('Account Opened!').should('be.visible');

    cy.contains('Log Out').click();
  });

  beforeEach(() => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');
    cy.get('input[name="username"]').type(username);
    cy.get('input[name="password"]').type(password);
    cy.get('input[value="Log In"]').click();
    cy.contains('Accounts Overview').should('be.visible');
  });

  it('TC-TRF-01 (Positive): Transfer dana $100 antar-rekening berhasil diproses', () => {
    cy.contains('Transfer Funds').click();
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 2);
    cy.wait(500);

    cy.get('input[id="amount"]').type('100');
    cy.get('select[id="toAccountId"]').select(1);
    cy.get('input[value="Transfer"]').click();

    cy.contains('Transfer Complete!').should('be.visible');
    cy.contains('$100.00 has been transferred').should('be.visible');
  });

  it('TC-TRF-02 (Negative): Gagal transfer dana jika nominal (Amount) dikosongkan', () => {
    cy.contains('Transfer Funds').click();
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);
    cy.wait(500);

    // Kolom amount sengaja dikosongkan
    cy.get('input[value="Transfer"]').click();

    // Verifikasi transaksi gagal dan blok pesan error tampil (Transfer Complete! tetap tersembunyi)
    cy.contains('Transfer Complete!').should('not.be.visible');
    cy.get('#showError').should('be.visible');
    cy.contains('Error!').should('be.visible');
  });
});

