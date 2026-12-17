const { defineConfig } = require("cypress");
const fs = require("fs");
const path = require("path");

const specFolderMap = [
  { match: '01_registrasi_akun', folder: '01_registrasi_akun.cy.js' },
  { match: '02_login_autentikasi', folder: 'login' },
  { match: '03_informasi_rekening', folder: 'rekening' },
  { match: '04_transfer_dana', folder: 'transfer' },
  { match: '05_pembayaran_tagihan', folder: 'bill_pay' },
  { match: '06_cari_transaksi', folder: 'cari_transaksi' },
  { match: '07_update_profil', folder: 'update_profil' },
  { match: '08_pengajuan_pinjaman', folder: 'pinjaman' },
  { match: '09_customer_care', folder: 'customer_care' },
  { match: 'parabank_flow', folder: 'e2e_flow' },
];

module.exports = defineConfig({
  screenshotsFolder: 'screenshoot',
  viewportWidth: 1280,
  viewportHeight: 720,
  e2e: {
    video: true,
    trashAssetsBeforeRuns: false,
    defaultCommandTimeout: 15000,
    pageLoadTimeout: 60000,
    setupNodeEvents(on, config) {
      on('before:browser:launch', (browser = {}, launchOptions) => {
        if (browser.family === 'chromium' && browser.name !== 'electron') {
          launchOptions.args.push('--force-device-scale-factor=1');
          launchOptions.args.push('--high-dpi-support=1');
        }
        return launchOptions;
      });

      on('after:screenshot', (details) => {
        if (!details.specName) return;
        const matched = specFolderMap.find((item) => details.specName.includes(item.match));
        if (matched && matched.folder !== details.specName) {
          const targetDir = path.join(config.screenshotsFolder, matched.folder);
          fs.mkdirSync(targetDir, { recursive: true });
          const newPath = path.join(targetDir, path.basename(details.path));
          if (fs.existsSync(newPath)) {
            fs.unlinkSync(newPath);
          }
          fs.renameSync(details.path, newPath);
          const oldDir = path.dirname(details.path);
          try {
            if (fs.readdirSync(oldDir).length === 0) {
              fs.rmdirSync(oldDir);
            }
          } catch (e) {}
          return { path: newPath };
        }
      });
    },
  },
});
