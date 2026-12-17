describe('Fitur 9: Modul Layanan Bantuan Nasabah (Customer Care) - Kelompok 11', () => {
  const validContact = {
    name: 'Fadhil Afiq Badruzzaman',
    email: 'fadhil.sqa@esaunggul.ac.id',
    phone: '081219439944',
    message: 'Mohon bantuan informasi terkait limit transaksi transfer harian pada rekening tabungan ParaBank.',
  };

  const fillContactForm = (excludeField = null) => {
    const fields = {
      name: { selector: 'input[id="name"]', value: validContact.name },
      email: { selector: 'input[id="email"]', value: validContact.email },
      phone: { selector: 'input[id="phone"]', value: validContact.phone },
      message: { selector: 'textarea[id="message"]', value: validContact.message },
    };

    Object.entries(fields).forEach(([key, { selector, value }]) => {
      if (key !== excludeField) {
        cy.get(selector).type(value);
      }
    });
  };

  it('TC-CARE-01 (Positive): Klik menu Contact Us menampilkan halaman form Customer Care', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');
    cy.contains('Contact Us').click();

    cy.contains('h1', 'Customer Care').should('be.visible');
    cy.contains('Email support is available by filling out the following form.').should('be.visible');
    cy.get('input[id="name"]').should('be.visible');
    cy.get('input[id="email"]').should('be.visible');
    cy.get('input[id="phone"]').should('be.visible');
    cy.get('textarea[id="message"]').should('be.visible');

    cy.screenshot('TC-CARE-01_halaman_customer_care', { overwrite: true });
  });

  const emptyContactCases = [
    {
      tc: 'TC-CARE-02 (Negative)',
      field: 'name',
      label: 'Name',
      expected: 'Name is required.',
      screenshot: 'TC-CARE-02_name_kosong',
    },
    {
      tc: 'TC-CARE-03 (Negative)',
      field: 'email',
      label: 'Email',
      expected: 'Email is required.',
      screenshot: 'TC-CARE-03_email_kosong',
    },
    {
      tc: 'TC-CARE-04 (Negative)',
      field: 'phone',
      label: 'Phone',
      expected: 'Phone is required.',
      screenshot: 'TC-CARE-04_phone_kosong',
    },
    {
      tc: 'TC-CARE-05 (Negative)',
      field: 'message',
      label: 'Message',
      expected: 'Message is required.',
      screenshot: 'TC-CARE-05_message_kosong',
    },
  ];

  emptyContactCases.forEach(({ tc, field, label, expected, screenshot }) => {
    it(`${tc}: Gagal kirim pesan Customer Care jika kolom ${label} dikosongkan`, () => {
      cy.visit('https://parabank.parasoft.com/parabank/index.htm');
      cy.contains('Contact Us').click();

      fillContactForm(field);
      cy.get('input[value="Send to Customer Care"]').click();

      cy.contains(expected).should('be.visible');
      cy.screenshot(screenshot, { overwrite: true });
    });
  });

  it('TC-CARE-06 (Positive): Pengiriman pesan ke Customer Care berhasil saat seluruh kolom diisi lengkap', () => {
    cy.visit('https://parabank.parasoft.com/parabank/index.htm');
    cy.contains('Contact Us').click();

    fillContactForm(null);
    cy.get('input[value="Send to Customer Care"]').click();

    cy.contains(`Thank you ${validContact.name}`).should('be.visible');
    cy.contains('A Customer Care Representative will be contacting you.').should('be.visible');
    cy.screenshot('TC-CARE-06_customer_care_berhasil', { overwrite: true });
  });
});

