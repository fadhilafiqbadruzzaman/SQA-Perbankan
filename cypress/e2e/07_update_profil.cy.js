describe('Fitur 7: Modul Pembaruan Profil Nasabah (Update Contact Info) - Kelompok 11', () => {
  const randomId = Math.floor(100000 + Math.random() * 900000);
  const username = `prof_sqa_${randomId}`;
  const password = 'Password123!';

  const waitProfileLoaded = () => {
    cy.contains('h1', 'Update Profile').should('be.visible');
    // Menunggu AJAX getCustomer() selesai mengisi nilai awal form sebelum memanipulasi input
    cy.get('input[id="customer.firstName"]').should(($input) => {
      expect($input.val()).to.not.be.empty;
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

  it('TC-PROF-01 (Positive): Klik menu Update Contact Info menampilkan halaman Update Profile beserta data nasabah', () => {
    cy.contains('Update Contact Info').click();
    waitProfileLoaded();

    cy.screenshot('TC-PROF-01_halaman_update_profile', { overwrite: true });
  });

  const emptyProfileCases = [
    {
      tc: 'TC-PROF-02 (Negative)',
      selector: 'input[id="customer.firstName"]',
      label: 'First Name',
      errorSelector: '#firstName-error',
      expected: 'First name is required.',
      screenshot: 'TC-PROF-02_first_name_kosong',
    },
    {
      tc: 'TC-PROF-03 (Negative)',
      selector: 'input[id="customer.lastName"]',
      label: 'Last Name',
      errorSelector: '#lastName-error',
      expected: 'Last name is required.',
      screenshot: 'TC-PROF-03_last_name_kosong',
    },
    {
      tc: 'TC-PROF-04 (Negative)',
      selector: 'input[id="customer.address.street"]',
      label: 'Address',
      errorSelector: '#street-error',
      expected: 'Address is required.',
      screenshot: 'TC-PROF-04_address_kosong',
    },
    {
      tc: 'TC-PROF-05 (Negative)',
      selector: 'input[id="customer.address.city"]',
      label: 'City',
      errorSelector: '#city-error',
      expected: 'City is required.',
      screenshot: 'TC-PROF-05_city_kosong',
    },
    {
      tc: 'TC-PROF-06 (Negative)',
      selector: 'input[id="customer.address.state"]',
      label: 'State',
      errorSelector: '#state-error',
      expected: 'State is required.',
      screenshot: 'TC-PROF-06_state_kosong',
    },
    {
      tc: 'TC-PROF-07 (Negative)',
      selector: 'input[id="customer.address.zipCode"]',
      label: 'Zip Code',
      errorSelector: '#zipCode-error',
      expected: 'Zip Code is required.',
      screenshot: 'TC-PROF-07_zip_code_kosong',
    },
  ];

  emptyProfileCases.forEach(({ tc, selector, label, errorSelector, expected, screenshot }) => {
    it(`${tc}: Gagal Update Profile jika kolom ${label} dikosongkan`, () => {
      cy.contains('Update Contact Info').click();
      waitProfileLoaded();

      cy.get(selector).clear();
      cy.get('input[value="Update Profile"]').click();

      cy.get(errorSelector).should('be.visible').and('contain.text', expected);
      cy.screenshot(screenshot, { overwrite: true });
    });
  });

  // ParaBank hanya menyimpan username/password di sesi saat registrasi; setelah login biasa nilainya kosong
  // sehingga server membalas 500. Karena itu skenario penyimpanan memakai sesi hasil registrasi baru.
  const freshRegisteredSession = (suffix) => {
    cy.contains('Log Out').click();
    cy.registerParaBankUser(`${username}${suffix}`, password);
  };

  it('TC-PROF-08 (Positive): Update Profile tetap berhasil jika kolom Phone # (Opsional) dikosongkan', () => {
    freshRegisteredSession('a');
    cy.contains('Update Contact Info').click();
    waitProfileLoaded();

    cy.get('input[id="customer.phoneNumber"]').clear();
    cy.get('input[value="Update Profile"]').click();

    cy.get('#updateProfileResult').should('be.visible');
    cy.contains('Profile Updated').should('be.visible');
    cy.contains('Your updated address and phone number have been added to the system.').should('be.visible');
    cy.screenshot('TC-PROF-08_phone_kosong_berhasil', { overwrite: true });
  });

  it('TC-PROF-09 (Positive): Update seluruh data profil nasabah berhasil disimpan dan terverifikasi ulang', () => {
    freshRegisteredSession('b');
    cy.contains('Update Contact Info').click();
    waitProfileLoaded();

    cy.get('input[id="customer.firstName"]').clear().type('Rizqi');
    cy.get('input[id="customer.lastName"]').clear().type('Wicaksono');
    cy.get('input[id="customer.address.street"]').clear().type('Jl. Arjuna Utara No. 9');
    cy.get('input[id="customer.address.city"]').clear().type('Jakarta Barat');
    cy.get('input[id="customer.address.state"]').clear().type('DKI Jakarta');
    cy.get('input[id="customer.address.zipCode"]').clear().type('11510');
    cy.get('input[id="customer.phoneNumber"]').clear().type('081388889999');

    cy.get('input[value="Update Profile"]').click();

    cy.get('#updateProfileResult').should('be.visible');
    cy.contains('Profile Updated').should('be.visible');
    cy.screenshot('TC-PROF-09_update_profile_berhasil', { overwrite: true });

    // Buka ulang menu Update Contact Info untuk memastikan perubahan benar-benar tersimpan di sistem
    cy.contains('Update Contact Info').click();
    cy.get('input[id="customer.firstName"]').should('have.value', 'Rizqi');
    cy.get('input[id="customer.lastName"]').should('have.value', 'Wicaksono');
    cy.get('input[id="customer.address.street"]').should('have.value', 'Jl. Arjuna Utara No. 9');
    cy.screenshot('TC-PROF-09b_verifikasi_profil_tersimpan', { overwrite: true });
  });
});

