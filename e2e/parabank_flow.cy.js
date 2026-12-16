describe('Pengujian Otomatisasi ParaBank Sandbox - Kelompok 11', () => {
  // Username unik setiap kali tes dijalankan agar tidak bentrok "username already exists"
  const randomId = Math.floor(Math.random() * 100000);
  const username = `user_sqa_${randomId}`;
  const password = 'Password123!';

  it('TC-01 (Positive): Registrasi Akun Baru & Validasi Keberhasilan', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');

    // Klik link Register
    cy.contains('Register').click();

    // Mengisi Form Data Pribadi
    cy.get('input[id="customer.firstName"]').type('Fadhil');
    cy.get('input[id="customer.lastName"]').type('Badruzzaman');
    cy.get('input[id="customer.address.street"]').type('Jl. Kebon Jeruk No. 11');
    cy.get('input[id="customer.address.city"]').type('Jakarta');
    cy.get('input[id="customer.address.state"]').type('DKI Jakarta');
    cy.get('input[id="customer.address.zipCode"]').type('11530');
    cy.get('input[id="customer.phoneNumber"]').type('081219439944');
    cy.get('input[id="customer.ssn"]').type('123-45-6789');

    // Mengisi Kredensial Login
    cy.get('input[id="customer.username"]').type(username);
    cy.get('input[id="customer.password"]').type(password);
    cy.get('input[id="repeatedPassword"]').type(password);

    // Submit Registrasi
    cy.get('input[value="Register"]').click();

    // Verifikasi Akun Berhasil Dibuat
    cy.contains(`Welcome ${username}`).should('be.visible');
    cy.contains('Your account was created successfully. You are now logged in.').should('be.visible');
  });

  it('TC-02 (Positive): Login, Buka Rekening Savings & Transfer Antar-Rekening', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');

    // Login menggunakan akun yang baru saja dibuat di TC-01
    cy.get('input[name="username"]').type(username);
    cy.get('input[name="password"]').type(password);
    cy.get('input[value="Log In"]').click();

    // Verifikasi masuk ke halaman Accounts Overview
    cy.contains('Accounts Overview').should('be.visible');

    // --- Transaksi 1: Membuka Rekening Baru (Open New Account) ---
    cy.contains('Open New Account').click();
    cy.get('select[id="type"]').select('SAVINGS');
    cy.wait(1000); // Menunggu dropdown rekening asal termuat dari server
    cy.get('input[value="Open New Account"]').click();

    // Verifikasi Rekening Baru Terbuka
    cy.contains('Account Opened!').should('be.visible');

    // --- Transaksi 2: Transfer Dana Antar-Rekening (Transfer Funds) ---
    cy.contains('Transfer Funds').click();
    cy.wait(1000); // Menunggu daftar nomor rekening termuat
    cy.get('input[id="amount"]').type('100');
    cy.get('select[id="toAccountId"]').select(1); // Memilih rekening kedua (SAVINGS baru) sebagai tujuan
    cy.get('input[value="Transfer"]').click();

    // Verifikasi Transfer Berhasil
    cy.contains('Transfer Complete!').should('be.visible');
    cy.contains('$100.00 has been transferred').should('be.visible');
  });

  it('TC-03 (Negative): Validasi Gagal Registrasi Jika Konfirmasi Password Tidak Cocok', () => {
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

    // Verifikasi pesan error muncul dan registrasi ditolak
    cy.contains('Passwords did not match.').should('be.visible');
  });

  it('TC-04 (Negative): Validasi Gagal Login Jika Username & Password Kosong', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');

    // Langsung klik Log In tanpa mengisi username maupun password
    cy.get('input[value="Log In"]').click();

    // Verifikasi pesan error wajib isi muncul
    cy.contains('Please enter a username and password.').should('be.visible');
  });
});