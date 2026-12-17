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
    cy.screenshot('TC-REG-01_registrasi_berhasil', { overwrite: true });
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
    cy.screenshot('TC-REG-02_first_name_kosong', { overwrite: true });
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
    cy.screenshot('TC-REG-03_password_tidak_cocok', { overwrite: true });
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
    cy.screenshot('TC-REG-04_username_sudah_terdaftar', { overwrite: true });
  });

  const fillRegistrationForm = (excludeField, uniqueSuffix) => {
    const fields = {
      firstName: { selector: 'input[id="customer.firstName"]', value: 'Fadhil' },
      lastName: { selector: 'input[id="customer.lastName"]', value: 'Badruzzaman' },
      address: { selector: 'input[id="customer.address.street"]', value: 'Jl. Kebon Jeruk No. 11' },
      city: { selector: 'input[id="customer.address.city"]', value: 'Jakarta' },
      state: { selector: 'input[id="customer.address.state"]', value: 'DKI Jakarta' },
      zipCode: { selector: 'input[id="customer.address.zipCode"]', value: '11530' },
      phone: { selector: 'input[id="customer.phoneNumber"]', value: '081219439944' },
      ssn: { selector: 'input[id="customer.ssn"]', value: '123-45-6789' },
      username: { selector: 'input[id="customer.username"]', value: `reg_neg_${uniqueSuffix}` },
      password: { selector: 'input[id="customer.password"]', value: password },
      confirm: { selector: 'input[id="repeatedPassword"]', value: password },
    };

    Object.entries(fields).forEach(([key, { selector, value }]) => {
      if (key !== excludeField) {
        cy.get(selector).type(value);
      }
    });
  };

  const emptyFieldCases = [
    {
      tc: 'TC-REG-05 (Negative)',
      field: 'lastName',
      label: 'Nama Belakang (Last Name)',
      expected: 'Last name is required.',
      screenshot: 'TC-REG-05_last_name_kosong',
    },
    {
      tc: 'TC-REG-06 (Negative)',
      field: 'address',
      label: 'Alamat (Address)',
      expected: 'Address is required.',
      screenshot: 'TC-REG-06_address_kosong',
    },
    {
      tc: 'TC-REG-07 (Negative)',
      field: 'city',
      label: 'Kota (City)',
      expected: 'City is required.',
      screenshot: 'TC-REG-07_city_kosong',
    },
    {
      tc: 'TC-REG-08 (Negative)',
      field: 'state',
      label: 'Provinsi (State)',
      expected: 'State is required.',
      screenshot: 'TC-REG-08_state_kosong',
    },
    {
      tc: 'TC-REG-09 (Negative)',
      field: 'zipCode',
      label: 'Kode Pos (Zip Code)',
      expected: 'Zip Code is required.',
      screenshot: 'TC-REG-09_zip_code_kosong',
    },
    {
      tc: 'TC-REG-10 (Positive)',
      field: 'phone',
      label: 'Nomor Telepon (Phone) - Opsional',
      expected: 'Your account was created successfully. You are now logged in.',
      screenshot: 'TC-REG-10_phone_kosong_berhasil',
    },
    {
      tc: 'TC-REG-11 (Negative)',
      field: 'ssn',
      label: 'SSN',
      expected: 'Social Security Number is required.',
      screenshot: 'TC-REG-11_ssn_kosong',
    },
    {
      tc: 'TC-REG-12 (Negative)',
      field: 'username',
      label: 'Username',
      expected: 'Username is required.',
      screenshot: 'TC-REG-12_username_kosong',
    },
    {
      tc: 'TC-REG-13 (Negative)',
      field: 'password',
      label: 'Password',
      expected: 'Password is required.',
      screenshot: 'TC-REG-13_password_kosong',
    },
    {
      tc: 'TC-REG-14 (Negative)',
      field: 'confirm',
      label: 'Konfirmasi Password (Confirm)',
      expected: 'Password confirmation is required.',
      screenshot: 'TC-REG-14_confirm_password_kosong',
    },
  ];

  emptyFieldCases.forEach(({ tc, field, label, expected, screenshot }) => {
    it(`${tc}: Respon registrasi jika kolom ${label} dikosongkan`, () => {
      cy.visit('https://parabank.parasoft.com/parabank/index.htm');
      cy.contains('Register').click();

      fillRegistrationForm(field, `${field}_${randomId}`);
      cy.get('input[value="Register"]').click();

      cy.contains(expected).should('be.visible');
      cy.screenshot(screenshot, { overwrite: true });
    });
  });
});

