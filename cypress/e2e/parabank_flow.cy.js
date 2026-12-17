describe('Alur End-to-End (E2E) Perbankan Terintegrasi - Kelompok 11', () => {
  const randomId = Math.floor(100000 + Math.random() * 900000);
  const username = `e2e_sqa_${randomId}`;
  const password = 'Password123!';

  it('TC-FLOW-01 (Positive): Registrasi Akun Baru & Validasi Keberhasilan', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');
    cy.contains('Register').click();

    cy.get('input[id="customer.firstName"]').type('Fadhil');
    cy.get('input[id="customer.lastName"]').type(`Badruzzaman${randomId}`);
    cy.get('input[id="customer.address.street"]').type('Jl. Kebon Jeruk No. 11');
    cy.get('input[id="customer.address.city"]').type('Jakarta');
    cy.get('input[id="customer.address.state"]').type('DKI Jakarta');
    cy.get('input[id="customer.address.zipCode"]').type('11530');
    cy.get('input[id="customer.phoneNumber"]').type('081219439944');
    cy.get('input[id="customer.ssn"]').type(`888-${randomId}`);

    cy.get('input[id="customer.username"]').type(username);
    cy.get('input[id="customer.password"]').type(password);
    cy.get('input[id="repeatedPassword"]').type(password);

    cy.get('input[value="Register"]').click();

    cy.contains(`Welcome ${username}`).should('be.visible');
    cy.contains('Your account was created successfully. You are now logged in.').should('be.visible');
    cy.screenshot('TC-FLOW-01_registrasi_berhasil', { overwrite: true });

    cy.contains('Log Out').click();
    cy.contains('Customer Login').should('be.visible');
  });

  it('TC-FLOW-02 (Positive): Login, Buka Rekening SAVINGS, Transfer Dana, Bill Pay, Pinjaman, & Log Out', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');

    // 1. Login
    cy.get('input[name="username"]').type(username);
    cy.get('input[name="password"]').type(password);
    cy.get('input[value="Log In"]').click();
    cy.contains('Accounts Overview').should('be.visible');
    cy.get('#accountTable tbody tr td a').first().should('be.visible');
    cy.screenshot('TC-FLOW-02a_login_dashboard', { overwrite: true });

    // 2. Buka Rekening Baru (SAVINGS)
    cy.contains('Open New Account').click();
    cy.get('select[id="type"]').select('SAVINGS');
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);
    cy.wait(500);
    cy.get('input[value="Open New Account"]').click();
    cy.contains('Account Opened!').should('be.visible');
    cy.screenshot('TC-FLOW-02b_buka_rekening_savings', { overwrite: true });

    // 3. Transfer Dana Antar-Rekening ($100)
    cy.contains('Transfer Funds').click();
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 2);
    cy.wait(500);
    cy.get('input[id="amount"]').type('100');
    cy.get('select[id="toAccountId"]').select(1);
    cy.get('input[value="Transfer"]').click();
    cy.contains('Transfer Complete!').should('be.visible');
    cy.contains('$100.00 has been transferred').should('be.visible');
    cy.screenshot('TC-FLOW-02c_transfer_dana_berhasil', { overwrite: true });

    // 4. Pembayaran Tagihan (Bill Pay $50)
    cy.contains('Bill Pay').click();
    cy.get('select[name="fromAccountId"] option').should('have.length.at.least', 1);
    cy.get('input[name="payee.name"]').type('PT PLN Persero');
    cy.get('input[name="payee.address.street"]').type('Jl. Trunojoyo No. 135');
    cy.get('input[name="payee.address.city"]').type('Jakarta Selatan');
    cy.get('input[name="payee.address.state"]').type('DKI Jakarta');
    cy.get('input[name="payee.address.zipCode"]').type('12160');
    cy.get('input[name="payee.phoneNumber"]').type('0217261122');
    cy.get('input[name="payee.accountNumber"]').type('88990011');
    cy.get('input[name="verifyAccount"]').type('88990011');
    cy.get('input[name="amount"]').type('50');
    cy.get('input[value="Send Payment"]').click();
    cy.contains('Bill Payment Complete').should('be.visible');
    cy.screenshot('TC-FLOW-02d_bill_pay_berhasil', { overwrite: true });

    // 5. Pengajuan Pinjaman (Request Loan $100, DP $10)
    cy.contains('Request Loan').click();
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);
    cy.get('#amount').type('100');
    cy.get('#downPayment').type('10');
    cy.get('input[value="Apply Now"]').click();
    cy.contains('Loan Request Processed').should('be.visible');
    cy.get('#loanStatus').should('contain.text', 'Approved');
    cy.screenshot('TC-FLOW-02e_pinjaman_approved', { overwrite: true });

    // 6. Log Out
    cy.contains('Log Out').click();
    cy.contains('Customer Login').should('be.visible');
    cy.screenshot('TC-FLOW-02f_logout_berhasil', { overwrite: true });
  });

  it('TC-FLOW-03 (Negative): Validasi Gagal Registrasi Jika Konfirmasi Password Tidak Cocok', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');
    cy.contains('Register').click();

    cy.get('input[id="customer.firstName"]').type('Test');
    cy.get('input[id="customer.lastName"]').type('Negative');
    cy.get('input[id="customer.address.street"]').type('Jl. Raya No. 1');
    cy.get('input[id="customer.address.city"]').type('Tangerang');
    cy.get('input[id="customer.address.state"]').type('Banten');
    cy.get('input[id="customer.address.zipCode"]').type('15730');
    cy.get('input[id="customer.phoneNumber"]').type('081200000000');
    cy.get('input[id="customer.ssn"]').type('999-99-9999');

    cy.get('input[id="customer.username"]').type(`invalid_${randomId}`);
    cy.get('input[id="customer.password"]').type('Password123!');
    cy.get('input[id="repeatedPassword"]').type('PasswordSalah999!');

    cy.get('input[value="Register"]').click();

    cy.contains('Passwords did not match.').should('be.visible');
    cy.screenshot('TC-FLOW-03_password_tidak_cocok', { overwrite: true });
  });

  it('TC-FLOW-04 (Negative): Validasi Gagal Login Jika Username & Password Kosong', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');

    cy.get('input[value="Log In"]').click();

    cy.contains('Please enter a username and password.').should('be.visible');
    cy.screenshot('TC-FLOW-04_login_kosong', { overwrite: true });
  });
});
