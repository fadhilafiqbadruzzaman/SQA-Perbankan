describe('Fitur 1: Modul Registrasi Akun Baru - Kelompok 11', () => {
  const randomId = Math.floor(100000 + Math.random() * 900000);
  const validUsername = `reg_sqa_${randomId}`;
  const password = 'Password123!';

  it('TC-REG-01 (Positive): Registrasi akun baru dengan data pribadi lengkap dan valid', () => {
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

    cy.get('input[id="customer.username"]').type(validUsername);
    cy.get('input[id="customer.password"]').type(password);
    cy.get('input[id="repeatedPassword"]').type(password);

    cy.get('input[value="Register"]').click();

    cy.contains(`Welcome ${validUsername}`).should('be.visible');
    cy.contains('Your account was created successfully. You are now logged in.').should('be.visible');
  });

  it('TC-REG-02 (Negative): Gagal registrasi jika kolom Nama Depan (First Name) dikosongkan', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');
    cy.contains('Register').click();

    // First Name sengaja dikosongkan
    cy.get('input[id="customer.lastName"]').type('Badruzzaman');
    cy.get('input[id="customer.address.street"]').type('Jl. Kebon Jeruk No. 11');
    cy.get('input[id="customer.address.city"]').type('Jakarta');
    cy.get('input[id="customer.address.state"]').type('DKI Jakarta');
    cy.get('input[id="customer.address.zipCode"]').type('11530');
    cy.get('input[id="customer.phoneNumber"]').type('081219439944');
    cy.get('input[id="customer.ssn"]').type('123-45-6789');

    cy.get('input[id="customer.username"]').type(`nofirst_${randomId}`);
    cy.get('input[id="customer.password"]').type(password);
    cy.get('input[id="repeatedPassword"]').type(password);

    cy.get('input[value="Register"]').click();

    cy.contains('First name is required.').should('be.visible');
  });

  it('TC-REG-03 (Negative): Gagal registrasi jika konfirmasi password tidak cocok', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');
    cy.contains('Register').click();

    cy.get('input[id="customer.firstName"]').type('Test');
    cy.get('input[id="customer.lastName"]').type('Mismatch');
    cy.get('input[id="customer.address.street"]').type('Jl. Raya No. 1');
    cy.get('input[id="customer.address.city"]').type('Tangerang');
    cy.get('input[id="customer.address.state"]').type('Banten');
    cy.get('input[id="customer.address.zipCode"]').type('15730');
    cy.get('input[id="customer.phoneNumber"]').type('081200000000');
    cy.get('input[id="customer.ssn"]').type('999-99-9999');

    cy.get('input[id="customer.username"]').type(`mismatch_${randomId}`);
    cy.get('input[id="customer.password"]').type(password);
    cy.get('input[id="repeatedPassword"]').type('PasswordBerbeda999!');

    cy.get('input[value="Register"]').click();

    cy.contains('Passwords did not match.').should('be.visible');
  });

  it('TC-REG-04 (Negative): Gagal registrasi jika menggunakan username yang sudah terdaftar', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');
    cy.contains('Register').click();

    cy.get('input[id="customer.firstName"]').type('Duplikat');
    cy.get('input[id="customer.lastName"]').type('User');
    cy.get('input[id="customer.address.street"]').type('Jl. Kebon Jeruk No. 11');
    cy.get('input[id="customer.address.city"]').type('Jakarta');
    cy.get('input[id="customer.address.state"]').type('DKI Jakarta');
    cy.get('input[id="customer.address.zipCode"]').type('11530');
    cy.get('input[id="customer.phoneNumber"]').type('081219439944');
    cy.get('input[id="customer.ssn"]').type('123-45-6789');

    // Menggunakan validUsername yang sudah didaftarkan pada TC-REG-01
    cy.get('input[id="customer.username"]').type(validUsername);
    cy.get('input[id="customer.password"]').type(password);
    cy.get('input[id="repeatedPassword"]').type(password);

    cy.get('input[value="Register"]').click();

    cy.contains('This username already exists.').should('be.visible');
  });
});

