describe('Fitur 8: Modul Pengajuan Pinjaman (Request Loan) - Kelompok 11', () => {
  const randomId = Math.floor(100000 + Math.random() * 900000);
  const username = `loan_sqa_${randomId}`;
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

  it('TC-LOAN-01 (Positive): Klik menu Request Loan menampilkan halaman form Apply for a Loan', () => {
    cy.contains('Request Loan').click();

    cy.contains('Apply for a Loan').should('be.visible');
    cy.get('#amount').should('be.visible');
    cy.get('#downPayment').should('be.visible');
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);

    cy.screenshot('TC-LOAN-01_halaman_request_loan', { overwrite: true });
  });

  it('TC-LOAN-02 (Negative): Gagal mengajukan pinjaman jika Loan Amount dan Down Payment dikosongkan', () => {
    cy.contains('Request Loan').click();
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);

    cy.get('input[value="Apply Now"]').click();

    cy.get('#requestLoanError').should('be.visible');
    cy.contains('Error!').should('be.visible');
    cy.screenshot('TC-LOAN-02_semua_kosong', { overwrite: true });
  });

  it('TC-LOAN-03 (Negative): Gagal mengajukan pinjaman jika kolom Loan Amount dikosongkan', () => {
    cy.contains('Request Loan').click();
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);

    cy.get('#downPayment').type('10');
    cy.get('input[value="Apply Now"]').click();

    cy.get('#requestLoanError').should('be.visible');
    cy.contains('Error!').should('be.visible');
    cy.screenshot('TC-LOAN-03_loan_amount_kosong', { overwrite: true });
  });

  it('TC-LOAN-04 (Negative): Gagal mengajukan pinjaman jika kolom Down Payment dikosongkan', () => {
    cy.contains('Request Loan').click();
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);

    cy.get('#amount').type('100');
    cy.get('input[value="Apply Now"]').click();

    cy.get('#requestLoanError').should('be.visible');
    cy.contains('Error!').should('be.visible');
    cy.screenshot('TC-LOAN-04_down_payment_kosong', { overwrite: true });
  });

  it('TC-LOAN-05 (Negative): Gagal mengajukan pinjaman jika kolom Loan Amount diisi huruf tidak valid', () => {
    cy.contains('Request Loan').click();
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);

    cy.get('#amount').type('abc');
    cy.get('#downPayment').type('10');
    cy.get('input[value="Apply Now"]').click();

    cy.get('#requestLoanError').should('be.visible');
    cy.contains('Error!').should('be.visible');
    cy.screenshot('TC-LOAN-05_loan_amount_huruf_invalid', { overwrite: true });
  });

  it('TC-LOAN-06 (Negative): Gagal mengajukan pinjaman jika kolom Down Payment diisi huruf tidak valid', () => {
    cy.contains('Request Loan').click();
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);

    cy.get('#amount').type('100');
    cy.get('#downPayment').type('abc');
    cy.get('input[value="Apply Now"]').click();

    cy.get('#requestLoanError').should('be.visible');
    cy.contains('Error!').should('be.visible');
    cy.screenshot('TC-LOAN-06_down_payment_huruf_invalid', { overwrite: true });
  });

  it('TC-LOAN-07 (Negative): Pengajuan pinjaman ditolak (Denied) jika Down Payment melebihi saldo tersedia', () => {
    cy.contains('Request Loan').click();
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);

    cy.get('#amount').type('100000000000');
    cy.get('#downPayment').type('100000000000');
    cy.get('input[value="Apply Now"]').click();

    cy.get('#requestLoanResult').should('be.visible');
    cy.contains('Loan Request Processed').should('be.visible');
    cy.get('#loanStatus').should('contain.text', 'Denied');
    cy.get('#loanRequestDenied').should('be.visible');
    cy.contains('You do not have sufficient funds for the given down payment.').should('be.visible');
    cy.screenshot('TC-LOAN-07_pinjaman_ditolak_denied', { overwrite: true });
  });

  it('TC-LOAN-08 (Positive): Pengajuan pinjaman disetujui (Approved) dan rekening LOAN baru terverifikasi di Account Details', () => {
    cy.contains('Request Loan').click();
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);

    cy.get('#amount').type('100');
    cy.get('#downPayment').type('10');
    cy.get('input[value="Apply Now"]').click();

    cy.get('#requestLoanResult').should('be.visible');
    cy.contains('Loan Request Processed').should('be.visible');
    cy.get('#loanStatus').should('contain.text', 'Approved');
    cy.contains('Congratulations, your loan has been approved.').should('be.visible');
    cy.get('#newAccountId').should(($el) => {
      expect($el.text().trim()).to.match(/^\d+$/);
    });
    cy.screenshot('TC-LOAN-08_pinjaman_disetujui_approved', { overwrite: true });

    // Klik link biru nomor rekening LOAN baru untuk memeriksa halaman Account Details
    cy.get('#newAccountId').click();
    cy.contains('Account Details').should('be.visible');
    cy.get('#accountType').should('contain.text', 'LOAN');
    cy.screenshot('TC-LOAN-08b_detail_rekening_loan', { overwrite: true });
  });
});

