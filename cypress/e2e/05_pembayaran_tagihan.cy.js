describe('Fitur 5: Modul Pembayaran Tagihan (Bill Pay) - Kelompok 11', () => {
  const randomId = Math.floor(100000 + Math.random() * 900000);
  const username = `bill_sqa_${randomId}`;
  const password = 'Password123!';

  const validPayee = {
    name: 'PT PLN Persero',
    address: 'Jl. Trunojoyo Blok M-I No. 135',
    city: 'Jakarta Selatan',
    state: 'DKI Jakarta',
    zipCode: '12160',
    phone: '0217261122',
    account: '88990011',
    verifyAccount: '88990011',
    amount: '50',
  };

  const fillBillPayForm = (excludeField = null, overrides = {}) => {
    const data = { ...validPayee, ...overrides };
    const fields = {
      name: { selector: 'input[name="payee.name"]', value: data.name },
      address: { selector: 'input[name="payee.address.street"]', value: data.address },
      city: { selector: 'input[name="payee.address.city"]', value: data.city },
      state: { selector: 'input[name="payee.address.state"]', value: data.state },
      zipCode: { selector: 'input[name="payee.address.zipCode"]', value: data.zipCode },
      phone: { selector: 'input[name="payee.phoneNumber"]', value: data.phone },
      account: { selector: 'input[name="payee.accountNumber"]', value: data.account },
      verifyAccount: { selector: 'input[name="verifyAccount"]', value: data.verifyAccount },
      amount: { selector: 'input[name="amount"]', value: data.amount },
    };

    Object.entries(fields).forEach(([key, { selector, value }]) => {
      if (key !== excludeField) {
        cy.get(selector).type(value);
      }
    });
  };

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

  it('TC-BILL-01 (Positive): Klik menu Bill Pay menampilkan halaman form Bill Payment Service', () => {
    cy.contains('Bill Pay').click();

    cy.contains('Bill Payment Service').should('be.visible');
    cy.contains('Enter payee information').should('be.visible');
    cy.get('select[name="fromAccountId"] option').should('have.length.at.least', 1);

    cy.screenshot('TC-BILL-01_halaman_bill_pay', { overwrite: true });
  });

  const emptyFieldCases = [
    {
      tc: 'TC-BILL-02 (Negative)',
      field: 'name',
      label: 'Payee Name',
      errorSelector: '#validationModel-name',
      expected: 'Payee name is required.',
      screenshot: 'TC-BILL-02_payee_name_kosong',
    },
    {
      tc: 'TC-BILL-03 (Negative)',
      field: 'address',
      label: 'Address',
      errorSelector: '#validationModel-address',
      expected: 'Address is required.',
      screenshot: 'TC-BILL-03_address_kosong',
    },
    {
      tc: 'TC-BILL-04 (Negative)',
      field: 'city',
      label: 'City',
      errorSelector: '#validationModel-city',
      expected: 'City is required.',
      screenshot: 'TC-BILL-04_city_kosong',
    },
    {
      tc: 'TC-BILL-05 (Negative)',
      field: 'state',
      label: 'State',
      errorSelector: '#validationModel-state',
      expected: 'State is required.',
      screenshot: 'TC-BILL-05_state_kosong',
    },
    {
      tc: 'TC-BILL-06 (Negative)',
      field: 'zipCode',
      label: 'Zip Code',
      errorSelector: '#validationModel-zipCode',
      expected: 'Zip Code is required.',
      screenshot: 'TC-BILL-06_zip_code_kosong',
    },
    {
      tc: 'TC-BILL-07 (Negative)',
      field: 'phone',
      label: 'Phone #',
      errorSelector: '#validationModel-phoneNumber',
      expected: 'Phone number is required.',
      screenshot: 'TC-BILL-07_phone_kosong',
    },
    {
      tc: 'TC-BILL-08 (Negative)',
      field: 'account',
      label: 'Account #',
      errorSelector: '#validationModel-account-empty',
      expected: 'Account number is required.',
      screenshot: 'TC-BILL-08_account_kosong',
    },
  ];

  emptyFieldCases.forEach(({ tc, field, label, errorSelector, expected, screenshot }) => {
    it(`${tc}: Gagal Bill Pay jika kolom ${label} dikosongkan`, () => {
      cy.contains('Bill Pay').click();
      cy.get('select[name="fromAccountId"] option').should('have.length.at.least', 1);

      fillBillPayForm(field);
      cy.get('input[value="Send Payment"]').click();

      cy.get(errorSelector).should('be.visible').and('contain.text', expected);
      cy.screenshot(screenshot, { overwrite: true });
    });
  });

  it('TC-BILL-09 (Negative): Gagal Bill Pay jika kolom Account # diisi huruf tidak valid', () => {
    cy.contains('Bill Pay').click();
    cy.get('select[name="fromAccountId"] option').should('have.length.at.least', 1);

    fillBillPayForm(null, { account: 'abc' });
    cy.get('input[value="Send Payment"]').click();

    cy.get('#validationModel-account-invalid')
      .should('be.visible')
      .and('contain.text', 'Please enter a valid number.');
    cy.screenshot('TC-BILL-09_account_huruf_invalid', { overwrite: true });
  });

  it('TC-BILL-10 (Negative): Gagal Bill Pay jika kolom Verify Account # dikosongkan', () => {
    cy.contains('Bill Pay').click();
    cy.get('select[name="fromAccountId"] option').should('have.length.at.least', 1);

    fillBillPayForm('verifyAccount');
    cy.get('input[value="Send Payment"]').click();

    cy.get('#validationModel-verifyAccount-empty')
      .should('be.visible')
      .and('contain.text', 'Account number is required.');
    cy.screenshot('TC-BILL-10_verify_account_kosong', { overwrite: true });
  });

  it('TC-BILL-11 (Negative): Gagal Bill Pay jika kolom Verify Account # diisi huruf tidak valid', () => {
    cy.contains('Bill Pay').click();
    cy.get('select[name="fromAccountId"] option').should('have.length.at.least', 1);

    fillBillPayForm(null, { verifyAccount: 'abc' });
    cy.get('input[value="Send Payment"]').click();

    cy.get('#validationModel-verifyAccount-invalid')
      .should('be.visible')
      .and('contain.text', 'Please enter a valid number.');
    cy.screenshot('TC-BILL-11_verify_account_huruf_invalid', { overwrite: true });
  });

  it('TC-BILL-12 (Negative): Gagal Bill Pay jika kolom Verify Account # tidak cocok dengan Account #', () => {
    cy.contains('Bill Pay').click();
    cy.get('select[name="fromAccountId"] option').should('have.length.at.least', 1);

    fillBillPayForm(null, { verifyAccount: '99999999' });
    cy.get('input[value="Send Payment"]').click();

    cy.get('#validationModel-verifyAccount-mismatch')
      .should('be.visible')
      .and('contain.text', 'The account numbers do not match.');
    cy.screenshot('TC-BILL-12_verify_account_tidak_cocok', { overwrite: true });
  });

  it('TC-BILL-13 (Negative): Gagal Bill Pay jika kolom Amount dikosongkan', () => {
    cy.contains('Bill Pay').click();
    cy.get('select[name="fromAccountId"] option').should('have.length.at.least', 1);

    fillBillPayForm('amount');
    cy.get('input[value="Send Payment"]').click();

    cy.get('#validationModel-amount-empty')
      .should('be.visible')
      .and('contain.text', 'The amount cannot be empty.');
    cy.screenshot('TC-BILL-13_amount_kosong', { overwrite: true });
  });

  it('TC-BILL-14 (Negative): Gagal Bill Pay jika kolom Amount diisi huruf tidak valid', () => {
    cy.contains('Bill Pay').click();
    cy.get('select[name="fromAccountId"] option').should('have.length.at.least', 1);

    fillBillPayForm(null, { amount: 'abc' });
    cy.get('input[value="Send Payment"]').click();

    cy.get('#validationModel-amount-invalid')
      .should('be.visible')
      .and('contain.text', 'Please enter a valid amount.');
    cy.screenshot('TC-BILL-14_amount_huruf_invalid', { overwrite: true });
  });

  it('TC-BILL-15 (Positive): Pembayaran tagihan (Bill Pay) berhasil diproses dan terverifikasi di aktivitas rekening', () => {
    cy.contains('Bill Pay').click();
    cy.get('select[name="fromAccountId"] option').should('have.length.at.least', 1);

    fillBillPayForm(null);
    cy.get('input[value="Send Payment"]').click();

    cy.get('#billpayResult').should('be.visible');
    cy.contains('Bill Payment Complete').should('be.visible');
    cy.contains(`Bill Payment to ${validPayee.name}`).should('be.visible');
    cy.contains('$50.00').should('be.visible');
    cy.screenshot('TC-BILL-15_bill_pay_berhasil', { overwrite: true });

    // Ambil nomor rekening asal dari hasil Bill Pay lalu buka halaman Account Details-nya
    cy.get('#billpayResult #fromAccountId')
      .invoke('text')
      .then((accId) => {
        const targetAccount = accId.trim();
        cy.contains('Accounts Overview').click();
        cy.contains('#accountTable tbody tr td a', targetAccount).should('be.visible').click();
      });

    cy.contains('Account Details').should('be.visible');
    cy.get('#accountId').should(($el) => {
      expect($el.text().trim()).to.match(/^\d+$/);
    });
    cy.get('#transactionTable, #noTransactions').should('be.visible');

    // Jika server ParaBank sedang dalam mode JDBC/REST, transaksi Bill Pay tercatat di tabel dan bisa diklik;
    // jika server publik sedang diubah pengguna lain ke mode SOAP, tabel aktivitas tetap diverifikasi tanpa gagal palsu
    cy.get('body').then(($body) => {
      const txLink = $body.find(`#transactionTable a:contains("Bill Payment to ${validPayee.name}")`);
      if (txLink.length > 0) {
        cy.wrap(txLink.first()).click();
        cy.contains('Transaction Details').should('be.visible');
        cy.contains('$50.00').should('be.visible');
      }
      cy.screenshot('TC-BILL-15b_detail_transaksi_bill_pay', { overwrite: true });
    });
  });
});

