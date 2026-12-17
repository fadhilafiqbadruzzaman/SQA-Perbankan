describe('Fitur 2: Modul Login & Autentikasi Pengguna - Kelompok 11', () => {
  const randomId = Math.floor(100000 + Math.random() * 900000);
  const username = `auth_sqa_${randomId}`;
  const password = 'Password123!';

  const userProfile = {
    firstName: 'Fadhil',
    lastName: `Badruzzaman${randomId}`,
    address: 'Jl. Kebon Jeruk No. 11',
    city: 'Jakarta',
    state: 'DKI Jakarta',
    zipCode: '11530',
    phone: '081219439944',
    ssn: `999-${randomId}`,
  };

  const fillLookupForm = (excludeField = null, customData = userProfile) => {
    const fields = {
      firstName: { selector: 'input[id="firstName"]', value: customData.firstName },
      lastName: { selector: 'input[id="lastName"]', value: customData.lastName },
      address: { selector: 'input[id="address.street"]', value: customData.address },
      city: { selector: 'input[id="address.city"]', value: customData.city },
      state: { selector: 'input[id="address.state"]', value: customData.state },
      zipCode: { selector: 'input[id="address.zipCode"]', value: customData.zipCode },
      ssn: { selector: 'input[id="ssn"]', value: customData.ssn },
    };

    Object.entries(fields).forEach(([key, { selector, value }]) => {
      if (key !== excludeField) {
        cy.get(selector).type(value);
      }
    });
  };

  before(() => {
    // Mendaftarkan akun dengan profil unik agar fitur Customer Lookup dapat menemukan akun secara akurat
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');
    cy.contains('Register').click();

    cy.get('input[id="customer.firstName"]').type(userProfile.firstName);
    cy.get('input[id="customer.lastName"]').type(userProfile.lastName);
    cy.get('input[id="customer.address.street"]').type(userProfile.address);
    cy.get('input[id="customer.address.city"]').type(userProfile.city);
    cy.get('input[id="customer.address.state"]').type(userProfile.state);
    cy.get('input[id="customer.address.zipCode"]').type(userProfile.zipCode);
    cy.get('input[id="customer.phoneNumber"]').type(userProfile.phone);
    cy.get('input[id="customer.ssn"]').type(userProfile.ssn);

    cy.get('input[id="customer.username"]').type(username);
    cy.get('input[id="customer.password"]').type(password);
    cy.get('input[id="repeatedPassword"]').type(password);

    cy.get('input[value="Register"]').click();
    cy.contains(`Welcome ${username}`).should('be.visible');
    cy.contains('Log Out').click();
  });

  it('TC-AUTH-01 (Positive): Login menggunakan akun terdaftar berhasil masuk ke dashboard', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');

    cy.get('input[name="username"]').type(username);
    cy.get('input[name="password"]').type(password);
    cy.get('input[value="Log In"]').click();

    cy.contains('Accounts Overview').should('be.visible');
    cy.screenshot('TC-AUTH-01_login_berhasil', { overwrite: true });

    cy.contains('Log Out').click();
    cy.contains('Customer Login').should('be.visible');
  });

  it('TC-AUTH-02 (Negative): Gagal login jika kolom Username tidak diisi', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');

    cy.get('input[name="password"]').type(password);
    cy.get('input[value="Log In"]').click();

    cy.contains('Please enter a username and password.').should('be.visible');
    cy.screenshot('TC-AUTH-02_username_kosong', { overwrite: true });
  });

  it('TC-AUTH-03 (Negative): Gagal login jika kolom Password tidak diisi', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');

    cy.get('input[name="username"]').type(username);
    cy.get('input[value="Log In"]').click();

    cy.contains('Please enter a username and password.').should('be.visible');
    cy.screenshot('TC-AUTH-03_password_kosong', { overwrite: true });
  });

  it('TC-AUTH-04 (Positive): Klik Forgot login info menampilkan halaman Customer Lookup', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');
    cy.contains('Forgot login info?').click();

    cy.contains('Customer Lookup').should('be.visible');
    cy.contains('Please fill out the following information in order to validate your account.').should('be.visible');
    cy.screenshot('TC-AUTH-04_halaman_customer_lookup', { overwrite: true });
  });

  const emptyLookupCases = [
    {
      tc: 'TC-AUTH-05 (Negative)',
      field: 'firstName',
      label: 'First Name',
      expected: 'First name is required.',
      screenshot: 'TC-AUTH-05_lookup_first_name_kosong',
    },
    {
      tc: 'TC-AUTH-06 (Negative)',
      field: 'lastName',
      label: 'Last Name',
      expected: 'Last name is required.',
      screenshot: 'TC-AUTH-06_lookup_last_name_kosong',
    },
    {
      tc: 'TC-AUTH-07 (Negative)',
      field: 'address',
      label: 'Address',
      expected: 'Address is required.',
      screenshot: 'TC-AUTH-07_lookup_address_kosong',
    },
    {
      tc: 'TC-AUTH-08 (Negative)',
      field: 'city',
      label: 'City',
      expected: 'City is required.',
      screenshot: 'TC-AUTH-08_lookup_city_kosong',
    },
    {
      tc: 'TC-AUTH-09 (Negative)',
      field: 'state',
      label: 'State',
      expected: 'State is required.',
      screenshot: 'TC-AUTH-09_lookup_state_kosong',
    },
    {
      tc: 'TC-AUTH-10 (Negative)',
      field: 'zipCode',
      label: 'Zip Code',
      expected: 'Zip Code is required.',
      screenshot: 'TC-AUTH-10_lookup_zip_code_kosong',
    },
    {
      tc: 'TC-AUTH-11 (Negative)',
      field: 'ssn',
      label: 'SSN',
      expected: 'Social Security Number is required.',
      screenshot: 'TC-AUTH-11_lookup_ssn_kosong',
    },
  ];

  emptyLookupCases.forEach(({ tc, field, label, expected, screenshot }) => {
    it(`${tc}: Gagal Customer Lookup jika kolom ${label} tidak diisi`, () => {
      cy.visit('https://parabank.parasoft.com/parabank/index.htm');
      cy.contains('Forgot login info?').click();

      fillLookupForm(field, userProfile);
      cy.get('input[value="Find My Login Info"]').click();

      cy.contains(expected).should('be.visible');
      cy.screenshot(screenshot, { overwrite: true });
    });
  });

  it('TC-AUTH-12 (Negative): Gagal Customer Lookup jika semua data diisi tetapi tidak terdaftar', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');
    cy.contains('Forgot login info?').click();

    fillLookupForm(null, {
      firstName: 'UserTidakAda',
      lastName: `TidakTerdaftar${randomId}`,
      address: 'Jl. Fiktif No. 999',
      city: 'KotaFiktif',
      state: 'ProvinsiFiktif',
      zipCode: '99999',
      ssn: `000-00-${randomId}`,
    });
    cy.get('input[value="Find My Login Info"]').click();

    cy.contains('The customer information provided could not be found.').should('be.visible');
    cy.screenshot('TC-AUTH-12_lookup_data_tidak_ditemukan', { overwrite: true });
  });

  it('TC-AUTH-13 (Positive): Customer Lookup berhasil menemukan akun saat semua data diisi benar', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');
    cy.contains('Forgot login info?').click();

    fillLookupForm(null, userProfile);
    cy.get('input[value="Find My Login Info"]').click();

    cy.contains('Your login information was located successfully. You are now logged in.').should('be.visible');
    cy.screenshot('TC-AUTH-13_lookup_berhasil', { overwrite: true });

    cy.contains('Log Out').click();
  });
});
