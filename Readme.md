# Pengujian Otomatisasi Validasi Akun Baru dan Alur Transaksi Perbankan Menggunakan Cypress

Repositori pengujian otomatis *End-to-End (E2E) UI Testing* menggunakan **Cypress** pada aplikasi **ParaBank Sandbox** untuk memenuhi tugas proyek mata kuliah **Software Quality Assurance (SQA)** — **Kelompok 11**.

---

## 📋 Informasi Proyek & Kelompok

Berdasarkan dokumen pembagian proyek (`Docs/List Kelompok new.docx`) dan *Software Quality Assurance Plan* (`Docs/LaporanUTS_SQA_Kelompok2.pdf`):

* **Kelompok:** Kelompok 11 (Kategori: *Fokus End-to-End UI Testing — Cypress*)
* **Topik:** Otomatisasi Alur Registrasi Akun dan Alur Kerja Perbankan
* **Judul Proyek:** Pengujian Otomatisasi Validasi Akun Baru dan Alur Transaksi Perbankan Menggunakan Cypress
* **Target Objek:** [ParaBank Sandbox](https://parabank.parasoft.com/parabank/index.htm)
* **Output Wajib:**
  1. Repository kode skrip Cypress (`.cy.js`) terstruktur untuk seluruh fitur nasabah & alur E2E
  2. Bukti *assertion* yang sukses (*Positive & Negative Testing*) beserta tangkapan layar (*screenshot*) otomatis per skenario
  3. Rekaman video otomatisasi (`.mp4`) dari Cypress Test Runner
* **Anggota Tim Kelompok 11:**
  1. `20240801187` — Rizqi Bagas Wicaksono
  2. `20240801119` — Fadhil Afiq Badruzzaman
  3. `20240801001` — Salu Rahmawati
  4. `20240801010` — Arum Syafitri Puspita Pratiwi
  5. `20240801095` — Iis Sumarni
  6. `20240801142` — Aidah Ruhiyah Ramadhani

---

## 📁 Struktur Direktori Proyek

```text
Perbankan/
├── Docs/                                        # Dokumen referensi SQA Plan, Laporan UTS, & List Kelompok
├── cypress/
│   ├── e2e/
│   │   ├── 01_registrasi_akun.cy.js             # Fitur 1: Modul Registrasi Akun Baru (14 TC)
│   │   ├── 02_login_autentikasi.cy.js           # Fitur 2: Modul Login, Logout & Customer Lookup (13 TC)
│   │   ├── 03_informasi_rekening.cy.js          # Fitur 3: Modul Informasi & Buka Rekening Baru (6 TC)
│   │   ├── 04_transfer_dana.cy.js               # Fitur 4: Modul Transfer Dana Antar-Rekening (4 TC)
│   │   ├── 05_pembayaran_tagihan.cy.js          # Fitur 5: Modul Pembayaran Tagihan / Bill Pay (15 TC)
│   │   ├── 06_cari_transaksi.cy.js              # Fitur 6: Modul Pencarian Transaksi / Find Transactions (14 TC)
│   │   ├── 07_update_profil.cy.js               # Fitur 7: Modul Pembaruan Profil / Update Contact Info (9 TC)
│   │   ├── 08_pengajuan_pinjaman.cy.js          # Fitur 8: Modul Pengajuan Pinjaman / Request Loan (8 TC)
│   │   ├── 09_customer_care.cy.js               # Fitur 9: Modul Layanan Bantuan / Customer Care (6 TC)
│   │   └── parabank_flow.cy.js                  # Test Gabungan: Alur E2E Perbankan Utuh (4 TC)
│   ├── fixtures/
│   │   └── example.json
│   ├── support/
│   │   ├── commands.js                          # Custom command (cy.registerParaBankUser)
│   │   └── e2e.js                               # Konfigurasi global screenshot DPI-safe
│   └── videos/                                  # Hasil rekaman otomatis (.mp4) untuk tiap file tes
├── screenshoot/                                 # Bukti tangkapan layar (.png) otomatis per modul fitur
│   ├── 01_registrasi_akun.cy.js/                # Screenshot TC-REG-01 s/d TC-REG-14
│   ├── login/                                   # Screenshot TC-AUTH-01 s/d TC-AUTH-13
│   ├── rekening/                                # Screenshot TC-REK-01 s/d TC-REK-06b
│   ├── transfer/                                # Screenshot TC-TRF-01 s/d TC-TRF-04
│   ├── bill_pay/                                # Screenshot TC-BILL-01 s/d TC-BILL-15b
│   ├── cari_transaksi/                          # Screenshot TC-FIND-01 s/d TC-FIND-14b
│   ├── update_profil/                           # Screenshot TC-PROF-01 s/d TC-PROF-09b
│   ├── pinjaman/                                # Screenshot TC-LOAN-01 s/d TC-LOAN-08b
│   ├── customer_care/                           # Screenshot TC-CARE-01 s/d TC-CARE-06
│   └── e2e_flow/                                # Screenshot TC-FLOW-01 s/d TC-FLOW-04
├── cypress.config.js                            # Konfigurasi Cypress & routing folder screenshot per modul
├── package.json                                 # Daftar npm scripts untuk eksekusi seluruh atau per fitur
├── package-lock.json
└── Readme.md                                    # Panduan instalasi & pengujian proyek
```

---

## 🛠️ Prasyarat (Prerequisites)

Sebelum menjalankan proyek ini, pastikan perangkat Anda sudah terpasang:

1. **Node.js** (disarankan `v18+`, `v20+`, atau `v24 LTS`) beserta **npm**
2. **Browser** seperti Google Chrome, Chromium, Microsoft Edge, atau menggunakan Electron bawaan Cypress
3. **Koneksi Internet** aktif untuk mengakses server publik `https://parabank.parasoft.com`

---

## 🚀 Cara Instalasi & Menjalankan Proyek (CMD, PowerShell, Ubuntu)

### 1. Windows — Command Prompt (CMD)

```cmd
:: 1. Masuk ke folder proyek
cd /d "D:\KULIAH\pandasApp\Perkuliahan\Khusus Doc atau Pdf\Semester 5\SQA\Perbankan"

:: 2. Instal seluruh dependensi (termasuk Cypress)
npm install

:: 3. (Opsional) Jika dari terminal VS Code / editor berbasis Electron:
set ELECTRON_RUN_AS_NODE=

:: 4A. Menjalankan Cypress secara Visual / Interactive GUI
npm run cy:open

:: 4B. Menjalankan SELURUH fitur secara otomatis di terminal (Headless + Screenshot + Video)
npm test

:: 4C. Menjalankan SELURUH fitur menggunakan browser Google Chrome
npm run test:chrome
```

---

### 2. Windows — PowerShell

```powershell
# 1. Masuk ke folder proyek
Set-Location "D:\KULIAH\pandasApp\Perkuliahan\Khusus Doc atau Pdf\Semester 5\SQA\Perbankan"

# 2. Instal seluruh dependensi
npm install

# 3. Hapus variabel ELECTRON_RUN_AS_NODE jika menjalankan dari terminal bawaan VS Code / IDE
Remove-Item Env:ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue

# 4A. Menjalankan Cypress secara Visual / Interactive GUI
npm run cy:open

# 4B. Menjalankan SELURUH fitur secara otomatis di terminal (Headless + Screenshot + Video)
npm test

# 4C. Menjalankan SELURUH fitur menggunakan browser Google Chrome
npm run test:chrome
```

---

### 3. Ubuntu / Linux (Termasuk WSL2)

```bash
# 1. Masuk ke direktori proyek
cd ~/Perbankan

# 2. Instal dependensi Node.js & Cypress
npm install

# 3. Pastikan variabel ELECTRON_RUN_AS_NODE tidak aktif
unset ELECTRON_RUN_AS_NODE

# 4A. Menjalankan Cypress Interactive GUI
npm run cy:open

# 4B. Menjalankan SELURUH fitur secara Headless di terminal
npm test
```

---

## 🧪 Cakupan Modul Fitur & Test Case (Total: 93 Test Case)

Seluruh fitur nasabah di aplikasi **ParaBank** dipisahkan ke dalam file `.cy.js` masing-masing yang bersifat **mandiri (*self-contained*)**. Setiap file menyiapkan akun uji unik secara otomatis (`before` hook) serta menyimpan tangkapan layar (*screenshot*) setiap skenario ke subfolder terkait di dalam `screenshoot/`.

| No | Fitur / Modul | File Spec (`cypress/e2e/`) | Folder Screenshot (`screenshoot/`) | ID Test Case | Cakupan Skenario (Negative & Positive) |
| :-: | :--- | :--- | :--- | :--- | :--- |
| **1** | **Registrasi Akun** | `01_registrasi_akun.cy.js` | `01_registrasi_akun.cy.js/` | `TC-REG-01` s/d `TC-REG-14` (14 TC) | • Registrasi data lengkap valid & kolom `Phone` opsional kosong<br>• Konfirmasi password tidak cocok & username duplikat<br>• Validasi masing-masing kolom wajib dikosongkan satu per satu (`First Name`, `Last Name`, `Address`, `City`, `State`, `Zip Code`, `SSN`, `Username`, `Password`, `Confirm`) |
| **2** | **Login & Customer Lookup** | `02_login_autentikasi.cy.js` | `login/` | `TC-AUTH-01` s/d `TC-AUTH-13` (13 TC) | • Login akun valid, *Username* kosong, *Password* kosong<br>• Navigasi halaman *Forgot login info?* (*Customer Lookup*)<br>• Validasi 7 kolom *Customer Lookup* dikosongkan satu per satu (`First Name` s/d `SSN`)<br>• Pencarian data tidak terdaftar & pencarian data valid berhasil |
| **3** | **Informasi & Buka Rekening** | `03_informasi_rekening.cy.js` | `rekening/` | `TC-REK-01` s/d `TC-REK-06` (6 TC) | • Tabel daftar rekening & saldo pada *Accounts Overview*<br>• Detail rekening (*Account Details*) & filter *Account Activity* (*Month* & *Type*)<br>• Pembukaan rekening baru `CHECKING` & `SAVINGS` beserta verifikasi detail nomor rekening baru |
| **4** | **Transfer Dana** | `04_transfer_dana.cy.js` | `transfer/` | `TC-TRF-01` s/d `TC-TRF-04` (4 TC) | • Navigasi halaman *Transfer Funds*<br>• Gagal transfer saat nominal (*Amount*) kosong & diisi huruf tidak valid (`abc`)<br>• Transfer dana `$100` antar-rekening hingga `Transfer Complete!` |
| **5** | **Pembayaran Tagihan (Bill Pay)** | `05_pembayaran_tagihan.cy.js` | `bill_pay/` | `TC-BILL-01` s/d `TC-BILL-15` (15 TC) | • Navigasi form *Bill Payment Service*<br>• Validasi 9 kolom wajib dikosongkan satu per satu (`Payee Name` s/d `Amount`)<br>• Input huruf pada `Account #`, `Verify Account #`, & `Amount`, serta ketidakcocokan `Verify Account #`<br>• Pembayaran tagihan `$50` berhasil & verifikasi halaman *Transaction Details* |
| **6** | **Cari Transaksi (Find Transactions)** | `06_cari_transaksi.cy.js` | `cari_transaksi/` | `TC-FIND-01` s/d `TC-FIND-14` (14 TC) | • Navigasi halaman *Find Transactions*<br>• Validasi input kosong & format tidak valid pada pencarian *By ID*, *By Date*, *By Date Range* (*From/To Date*), & *By Amount*<br>• Pencarian valid pada keempat metode beserta verifikasi halaman *Transaction Details* |
| **7** | **Pembaruan Profil (Update Contact Info)** | `07_update_profil.cy.js` | `update_profil/` | `TC-PROF-01` s/d `TC-PROF-09` (9 TC) | • Pemuatan data profil nasabah pada *Update Profile*<br>• Validasi 6 kolom wajib dikosongkan satu per satu (`First Name` s/d `Zip Code`) & kolom opsional `Phone #` kosong<br>• Pembaruan seluruh data profil berhasil (`Profile Updated`) & verifikasi data tersimpan |
| **8** | **Pengajuan Pinjaman (Request Loan)** | `08_pengajuan_pinjaman.cy.js` | `pinjaman/` | `TC-LOAN-01` s/d `TC-LOAN-08` (8 TC) | • Navigasi form *Apply for a Loan*<br>• Validasi `Loan Amount` & `Down Payment` kosong maupun diisi huruf tidak valid<br>• Pengajuan ditolak (`Denied`) saat *Down Payment* melebihi saldo<br>• Pengajuan disetujui (`Approved`) & verifikasi rekening baru bertipe `LOAN` di *Account Details* |
| **9** | **Layanan Bantuan (Customer Care)** | `09_customer_care.cy.js` | `customer_care/` | `TC-CARE-01` s/d `TC-CARE-06` (6 TC) | • Navigasi form *Customer Care* (*Contact Us*)<br>• Validasi 4 kolom dikosongkan satu per satu (`Name`, `Email`, `Phone`, `Message`)<br>• Pengiriman pesan bantuan nasabah berhasil diproses |
| **10** | **Alur E2E Gabungan** | `parabank_flow.cy.js` | `e2e_flow/` | `TC-FLOW-01` s/d `TC-FLOW-04` (4 TC) | • Alur kerja perbankan terintegrasi dari Registrasi → Login → Buka Rekening → Transfer → Bill Pay → Pinjaman → Log Out |

---

## ⚡ Perintah Eksekusi Per Modul Fitur

Jalankan salah satu perintah `npm run` berikut di **CMD**, **PowerShell**, atau **Ubuntu**:

```bash
npm run test:registrasi   # Fitur 1: Modul Registrasi Akun
npm run test:login        # Fitur 2: Modul Login & Customer Lookup
npm run test:rekening     # Fitur 3: Modul Informasi & Buka Rekening Baru
npm run test:transfer     # Fitur 4: Modul Transfer Dana Antar-Rekening
npm run test:billpay      # Fitur 5: Modul Pembayaran Tagihan (Bill Pay)
npm run test:findtrans    # Fitur 6: Modul Pencarian Transaksi (Find Transactions)
npm run test:profil       # Fitur 7: Modul Pembaruan Profil (Update Contact Info)
npm run test:pinjaman     # Fitur 8: Modul Pengajuan Pinjaman (Request Loan)
npm run test:care         # Fitur 9: Modul Layanan Bantuan (Customer Care)
npm run test:flow         # Alur Gabungan End-to-End (E2E)
```

---

## 📸 Lokasi Hasil Screenshot & Rekaman Video

1. **Screenshot Otomatis (`screenshoot/`)**:
   Setiap langkah pengujian memanggil `cy.screenshot(..., { overwrite: true })` dan secara otomatis diarahkan oleh `after:screenshot` pada `cypress.config.js` ke dalam subfolder masing-masing modul di `screenshoot/`.
2. **Rekaman Video (`cypress/videos/`)**:
   Setiap sesi `cypress run` otomatis merekam jalannya pengujian ke format `.mp4` di dalam folder `cypress/videos/`.

---

## 🔧 Troubleshooting (Pemecahan Masalah Umum)

1. **Error `MODULE_NOT_FOUND` atau `bad option: --smoke-test` saat menjalankan dari terminal VS Code / Editor berbasis Electron:**
   * **CMD:** Jalankan `set ELECTRON_RUN_AS_NODE=` sebelum menjalankan `npm test`.
   * **PowerShell:** Jalankan `Remove-Item Env:ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue`.
   * **Ubuntu (Bash/Zsh):** Jalankan `unset ELECTRON_RUN_AS_NODE`.
2. **Error `RangeError: The value of "offset" is out of range` saat `cy.screenshot()` di Cypress GUI (`cypress open`):**
   * Proyek ini sudah menyertakan konfigurasi `--force-device-scale-factor=1` di `cypress.config.js` serta `capture: 'runner'` untuk mode interaktif di `cypress/support/e2e.js`. Jika perubahan baru ditarik, tutup jendela Cypress GUI lalu jalankan ulang `npm run cy:open`.
3. **Timeout saat mengakses ParaBank Sandbox:**
   * Server publik `parabank.parasoft.com` terkadang mengalami latensi tinggi atau reset berkala. Konfigurasi `defaultCommandTimeout: 15000` (15 detik) dan generator data unik (`Math.random()`) sudah diterapkan agar setiap modul selalu berjalan stabil.
