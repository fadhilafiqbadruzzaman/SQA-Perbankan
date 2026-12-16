describe('Fitur 2: Modul Login & Autentikasi Pengguna - Kelompok 11', () => {
  const randomId = Math.floor(100000 + Math.random() * 900000);
  const username = `auth_sqa_${randomId}`;
  const password = 'Password123!';

  before(() => {
    // Menyiapkan akun terdaftar terlebih dahulu agar file tes ini dapat berjalan mandiri
    cy.registerParaBankUser(username, password);
    cy.contains('Log Out').click();
  });

  it('TC-AUTH-01 (Positive): Login menggunakan akun terdaftar dan Logout kembali', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');

    cy.get('input[name="username"]').type(username);
    cy.get('input[name="password"]').type(password);
    cy.get('input[value="Log In"]').click();

    // Verifikasi berhasil masuk ke dashboard utama
    cy.contains('Accounts Overview').should('be.visible');

    // Verifikasi fungsi Log Out
    cy.contains('Log Out').click();
    cy.contains('Customer Login').should('be.visible');
  });

  it('TC-AUTH-02 (Negative): Gagal login jika kolom username dan password kosong', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');

    cy.get('input[value="Log In"]').click();

    cy.contains('Please enter a username and password.').should('be.visible');
  });

  it('TC-AUTH-03 (Negative): Gagal login jika hanya mengisi username tanpa password', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');

    cy.get('input[name="username"]').type(username);
    cy.get('input[value="Log In"]').click();

    cy.contains('Please enter a username and password.').should('be.visible');
  });
});

