describe('Fitur 6: Modul Pencarian Riwayat Transaksi (Find Transactions) - Kelompok 11', () => {
  const randomId = Math.floor(100000 + Math.random() * 900000);
  const username = `find_sqa_${randomId}`;
  const password = 'Password123!';

  let savedTransactionId = '';
  let savedTransactionDate = '';

  before(() => {
    // 1. Registrasi akun baru
    cy.registerParaBankUser(username, password);

    // 2. Buat 1 transaksi Transfer Funds senilai $75 (selalu tercatat baik di mode JDBC maupun SOAP ParaBank)
    cy.contains('Transfer Funds').click();
    cy.get('select[id="fromAccountId"] option').should('have.length.at.least', 1);
    cy.wait(500);
    cy.get('input[id="amount"]').type('75');
    cy.get('input[value="Transfer"]').click();
    cy.contains('Transfer Complete!').should('be.visible');

    // 3. Ambil Transaction ID & Date (MM-DD-YYYY) langsung dari halaman Transaction Details
    cy.contains('Accounts Overview').click();
    cy.get('#accountTable tbody tr td a').first().click();
    cy.contains('#transactionTable a', 'Funds Transfer').first().should('be.visible').click();
    cy.contains('Transaction Details').should('be.visible');

    cy.contains('td', 'Transaction ID:')
      .next('td')
      .invoke('text')
      .then((text) => {
        savedTransactionId = text.trim();
      });

    cy.contains('td', 'Date:')
      .next('td')
      .invoke('text')
      .then((text) => {
        savedTransactionDate = text.trim();
      });

    cy.contains('Log Out').click();
  });

  beforeEach(() => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');
    cy.get('input[name="username"]').type(username);
    cy.get('input[name="password"]').type(password);
    cy.get('input[value="Log In"]').click();
    cy.contains('Accounts Overview').should('be.visible');
  });

  it('TC-FIND-01 (Positive): Klik menu Find Transactions menampilkan halaman form pencarian transaksi', () => {
    cy.contains('Find Transactions').click();

    cy.contains('h1', 'Find Transactions').should('be.visible');
    cy.get('select[id="accountId"] option').should('have.length.at.least', 1);
    cy.get('#transactionId').should('be.visible');
    cy.get('#transactionDate').should('be.visible');
    cy.get('#fromDate').should('be.visible');
    cy.get('#toDate').should('be.visible');
    cy.get('#amount').should('be.visible');

    cy.screenshot('TC-FIND-01_halaman_find_transactions', { overwrite: true });
  });

  it('TC-FIND-02 (Negative): Gagal cari transaksi jika kolom Transaction ID dikosongkan', () => {
    cy.contains('Find Transactions').click();
    cy.get('select[id="accountId"] option').should('have.length.at.least', 1);

    cy.get('#findById').click();

    cy.get('#transactionIdError').should('be.visible').and('contain.text', 'Invalid transaction ID');
    cy.screenshot('TC-FIND-02_id_kosong', { overwrite: true });
  });

  it('TC-FIND-03 (Negative): Gagal cari transaksi jika kolom Transaction ID diisi huruf tidak valid', () => {
    cy.contains('Find Transactions').click();
    cy.get('select[id="accountId"] option').should('have.length.at.least', 1);

    cy.get('#transactionId').type('abc');
    cy.get('#findById').click();

    cy.get('#transactionIdError').should('be.visible').and('contain.text', 'Invalid transaction ID');
    cy.screenshot('TC-FIND-03_id_huruf_invalid', { overwrite: true });
  });

  it('TC-FIND-04 (Negative): Gagal cari transaksi jika kolom Find by Date dikosongkan', () => {
    cy.contains('Find Transactions').click();
    cy.get('select[id="accountId"] option').should('have.length.at.least', 1);

    cy.get('#findByDate').click();

    cy.get('#transactionDateError').should('be.visible').and('contain.text', 'Invalid date format');
    cy.screenshot('TC-FIND-04_date_kosong', { overwrite: true });
  });

  it('TC-FIND-05 (Negative): Gagal cari transaksi jika kolom Find by Date diisi format tanggal tidak valid', () => {
    cy.contains('Find Transactions').click();
    cy.get('select[id="accountId"] option').should('have.length.at.least', 1);

    cy.get('#transactionDate').type('2026/12/17');
    cy.get('#findByDate').click();

    cy.get('#transactionDateError').should('be.visible').and('contain.text', 'Invalid date format');
    cy.screenshot('TC-FIND-05_date_format_invalid', { overwrite: true });
  });

  it('TC-FIND-06 (Negative): Gagal cari transaksi jika kedua kolom Find by Date Range dikosongkan', () => {
    cy.contains('Find Transactions').click();
    cy.get('select[id="accountId"] option').should('have.length.at.least', 1);

    cy.get('#findByDateRange').click();

    cy.get('#dateRangeError').should('be.visible').and('contain.text', 'Invalid date format');
    cy.screenshot('TC-FIND-06_date_range_kosong', { overwrite: true });
  });

  it('TC-FIND-07 (Negative): Gagal cari transaksi Date Range jika kolom To Date dikosongkan', () => {
    cy.contains('Find Transactions').click();
    cy.get('select[id="accountId"] option').should('have.length.at.least', 1);

    cy.get('#fromDate').type(savedTransactionDate);
    cy.get('#findByDateRange').click();

    cy.get('#dateRangeError').should('be.visible').and('contain.text', 'Invalid date format');
    cy.screenshot('TC-FIND-07_to_date_kosong', { overwrite: true });
  });

  it('TC-FIND-08 (Negative): Gagal cari transaksi Date Range jika kolom From Date dikosongkan', () => {
    cy.contains('Find Transactions').click();
    cy.get('select[id="accountId"] option').should('have.length.at.least', 1);

    cy.get('#toDate').type(savedTransactionDate);
    cy.get('#findByDateRange').click();

    cy.get('#dateRangeError').should('be.visible').and('contain.text', 'Invalid date format');
    cy.screenshot('TC-FIND-08_from_date_kosong', { overwrite: true });
  });

  it('TC-FIND-09 (Negative): Gagal cari transaksi jika kolom Find by Amount dikosongkan', () => {
    cy.contains('Find Transactions').click();
    cy.get('select[id="accountId"] option').should('have.length.at.least', 1);

    cy.get('#findByAmount').click();

    cy.get('#amountError').should('be.visible').and('contain.text', 'Invalid amount');
    cy.screenshot('TC-FIND-09_amount_kosong', { overwrite: true });
  });

  it('TC-FIND-10 (Negative): Gagal cari transaksi jika kolom Find by Amount diisi huruf tidak valid', () => {
    cy.contains('Find Transactions').click();
    cy.get('select[id="accountId"] option').should('have.length.at.least', 1);

    cy.get('#amount').type('abc');
    cy.get('#findByAmount').click();

    cy.get('#amountError').should('be.visible').and('contain.text', 'Invalid amount');
    cy.screenshot('TC-FIND-10_amount_huruf_invalid', { overwrite: true });
  });

  it('TC-FIND-11 (Positive): Cari transaksi berdasarkan Transaction ID valid menampilkan hasil dan detail transaksi', () => {
    cy.contains('Find Transactions').click();
    cy.get('select[id="accountId"] option').should('have.length.at.least', 1);

    cy.get('#transactionId').type(savedTransactionId);
    cy.get('#findById').click();

    cy.contains('Transaction Results').should('be.visible');
    cy.contains('#transactionBody a', 'Funds Transfer').first().should('be.visible');
    cy.screenshot('TC-FIND-11_cari_by_id_berhasil', { overwrite: true });

    // Klik link biru nama transaksi untuk membuka Transaction Details
    cy.contains('#transactionBody a', 'Funds Transfer').first().click();
    cy.contains('Transaction Details').should('be.visible');
    cy.contains(savedTransactionId).should('be.visible');
    cy.screenshot('TC-FIND-11b_detail_transaksi_by_id', { overwrite: true });
  });

  it('TC-FIND-12 (Positive): Cari transaksi berdasarkan Date valid menampilkan hasil dan detail transaksi', () => {
    cy.contains('Find Transactions').click();
    cy.get('select[id="accountId"] option').should('have.length.at.least', 1);

    cy.get('#transactionDate').type(savedTransactionDate);
    cy.get('#findByDate').click();

    cy.contains('Transaction Results').should('be.visible');
    cy.contains('#transactionBody a', 'Funds Transfer').first().should('be.visible');
    cy.screenshot('TC-FIND-12_cari_by_date_berhasil', { overwrite: true });

    cy.contains('#transactionBody a', 'Funds Transfer').first().click();
    cy.contains('Transaction Details').should('be.visible');
    cy.screenshot('TC-FIND-12b_detail_transaksi_by_date', { overwrite: true });
  });

  it('TC-FIND-13 (Positive): Cari transaksi berdasarkan Date Range valid menampilkan hasil dan detail transaksi', () => {
    cy.contains('Find Transactions').click();
    cy.get('select[id="accountId"] option').should('have.length.at.least', 1);

    cy.get('#fromDate').type(savedTransactionDate);
    cy.get('#toDate').type(savedTransactionDate);
    cy.get('#findByDateRange').click();

    cy.contains('Transaction Results').should('be.visible');
    cy.contains('#transactionBody a', 'Funds Transfer').first().should('be.visible');
    cy.screenshot('TC-FIND-13_cari_by_date_range_berhasil', { overwrite: true });

    cy.contains('#transactionBody a', 'Funds Transfer').first().click();
    cy.contains('Transaction Details').should('be.visible');
    cy.screenshot('TC-FIND-13b_detail_transaksi_by_date_range', { overwrite: true });
  });

  it('TC-FIND-14 (Positive): Cari transaksi berdasarkan Amount valid menampilkan hasil dan detail transaksi', () => {
    cy.contains('Find Transactions').click();
    cy.get('select[id="accountId"] option').should('have.length.at.least', 1);

    cy.get('#amount').type('75');
    cy.get('#findByAmount').click();

    cy.contains('Transaction Results').should('be.visible');
    cy.contains('#transactionBody a', 'Funds Transfer').first().should('be.visible');
    cy.screenshot('TC-FIND-14_cari_by_amount_berhasil', { overwrite: true });

    cy.contains('#transactionBody a', 'Funds Transfer').first().click();
    cy.contains('Transaction Details').should('be.visible');
    cy.contains('$75.00').should('be.visible');
    cy.screenshot('TC-FIND-14b_detail_transaksi_by_amount', { overwrite: true });
  });
});

