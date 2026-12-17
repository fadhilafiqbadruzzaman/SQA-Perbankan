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

  it('TC-REK-01 (Positive): Klik Accounts Overview menampilkan tabel daftar rekening dan saldo', () => {
    cy.contains('Accounts Overview').click();

    cy.get('#accountTable').should('be.visible');
    cy.contains('Balance*').should('be.visible');
    cy.contains('Available Amount').should('be.visible');
    cy.get('#accountTable tbody tr td a').first().should('be.visible');

    cy.screenshot('TC-REK-01_accounts_overview', { overwrite: true });
  });

  it('TC-REK-02 (Positive): Klik nomor rekening menampilkan halaman Account Details', () => {
    cy.contains('Accounts Overview').click();
    cy.get('#accountTable tbody tr td a').first().click();

    cy.contains('Account Details').should('be.visible');
    cy.get('#accountId').should(($el) => {
      expect($el.text().trim()).to.match(/^\d+$/);
    });
    cy.get('#balance').should(($el) => {
      expect($el.text().trim()).to.not.be.empty;
    });

    cy.screenshot('TC-REK-02_account_details', { overwrite: true });
  });

  it('TC-REK-03 (Positive): Filter Account Activity berdasarkan periode bulan dan tipe transaksi', () => {
    cy.contains('Accounts Overview').click();
    cy.get('#accountTable tbody tr td a').first().click();

    cy.contains('Account Activity').should('be.visible');
    cy.get('#accountId').should(($el) => {
      expect($el.text().trim()).to.match(/^\d+$/);
    });

    cy.get('select[id="month"]').select('All');
    cy.get('select[id="transactionType"]').select('All');
    cy.get('input[value="Go"]').click();

    cy.get('#transactionTable, #noTransactions').should('be.visible');
    cy.screenshot('TC-REK-03_filter_transaksi', { overwrite: true });
  });

  it('TC-REK-04 (Positive): Klik menu Open New Account menampilkan halaman form pembukaan rekening', () => {
    cy.contains('Open New Account').click();

    cy.contains('What type of Account would you like to open?').should('be.visible');
    cy.get('select[id="type"]').should('be.visible');
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);

    cy.screenshot('TC-REK-04_halaman_open_account', { overwrite: true });
  });

  it('TC-REK-05 (Positive): Membuka rekening baru bertipe CHECKING berhasil diproses dan terverifikasi di Account Details', () => {
    cy.contains('Open New Account').click();
    cy.get('select[id="type"]').select('CHECKING');
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);
    cy.wait(500);
    cy.get('input[value="Open New Account"]').click();

    cy.contains('Account Opened!').should('be.visible');
    cy.get('#newAccountId').should(($el) => {
      expect($el.text().trim()).to.match(/^\d+$/);
    });
    cy.screenshot('TC-REK-05_buka_rekening_checking', { overwrite: true });

    cy.get('#newAccountId').click();
    cy.contains('Account Details').should('be.visible');
    cy.get('#accountType').should('contain.text', 'CHECKING');
    cy.screenshot('TC-REK-05b_detail_rekening_checking', { overwrite: true });
  });

  it('TC-REK-06 (Positive): Membuka rekening baru bertipe SAVINGS berhasil diproses dan terverifikasi di Account Details', () => {
    cy.contains('Open New Account').click();
    cy.get('select[id="type"]').select('SAVINGS');
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);
    cy.wait(500);
    cy.get('input[value="Open New Account"]').click();

    cy.contains('Account Opened!').should('be.visible');
    cy.get('#newAccountId').should(($el) => {
      expect($el.text().trim()).to.match(/^\d+$/);
    });
    cy.screenshot('TC-REK-06_buka_rekening_savings', { overwrite: true });

    cy.get('#newAccountId').click();
    cy.contains('Account Details').should('be.visible');
    cy.get('#accountType').should('contain.text', 'SAVINGS');
    cy.screenshot('TC-REK-06b_detail_rekening_savings', { overwrite: true });
  });
});
