describe('Fitur 3: Modul Informasi Rekening & Pembukaan Rekening Baru - Kelompok 11', () => {
  const randomId = Math.floor(100000 + Math.random() * 900000);
  const username = `rek_sqa_${randomId}`;
  const password = 'Password123!';

  before(() => {
    cy.registerParaBankUser(username, password);
    cy.contains('Log Out').click();
  });

  beforeEach(() => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');
    cy.get('input[name="username"]').type(username);
    cy.get('input[name="password"]').type(password);
    cy.get('input[value="Log In"]').click();
    cy.contains('Accounts Overview').should('be.visible');
  });

  it('TC-REK-01 (Positive): Melihat daftar rekening, saldo, dan halaman detail rekening', () => {
    cy.contains('Accounts Overview').click();

    // Verifikasi tabel daftar rekening dan kolom saldo tampil
    cy.get('#accountTable').should('be.visible');
    cy.contains('Balance*').should('be.visible');
    cy.contains('Available Amount').should('be.visible');

    // Klik nomor rekening pertama untuk memeriksa detail rekening
    cy.get('#accountTable tbody tr td a').first().click();

    cy.contains('Account Details').should('be.visible');
    cy.get('#accountId').should('not.be.empty');
    cy.get('#balance').should('not.be.empty');
  });

  it('TC-REK-02 (Positive): Membuka rekening baru bertipe SAVINGS dan memverifikasi detailnya', () => {
    cy.contains('Open New Account').click();
    cy.get('select[id="type"]').select('SAVINGS');
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);
    cy.wait(500);
    cy.get('input[value="Open New Account"]').click();

    // Verifikasi rekening baru berhasil dibuat
    cy.contains('Account Opened!').should('be.visible');
    cy.get('#newAccountId').should('be.visible').click();

    // Verifikasi halaman detail rekening baru menampilkan tipe SAVINGS
    cy.contains('Account Details').should('be.visible');
    cy.get('#accountType').should('contain.text', 'SAVINGS');
  });
});

