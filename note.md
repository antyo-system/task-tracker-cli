1️⃣ Apa itu const?
const = cara mendeklarasikan variabel yang nilainya tidak boleh diganti.

Contoh:
const x = 10;
x = 20; // ❌ error — karena const tidak bisa diubah

TAPI:
kalau const itu object (misal: fs, path), isi dalam object boleh dipakai, cuma nggak bisa ganti variabelnya.

Kenapa dipakai di sini?
Karena:
- fs selalu mewakili file system module
- path selalu mewakili path module

Kita nggak akan butuh ganti variabel tsb, jadi aman pakai const.

2️⃣ Apa itu require("…")?
require() = cara Node.js untuk mengambil module.

Module = file/library bawaan Node.js.

Contoh:
require("fs")   // ambil file system module
require("path") // ambil path module

Analogi mudah:
- require("fs") = “tolong Node.js, kasih aku alat untuk baca/tulis file”
- require("path") = “tolong Node.js, kasih aku alat untuk ngatur jalur file/folder”

4️⃣ Apa itu path?
path = Path Module.

Dipakai untuk merangkai path file seperti:
/home/user/project/tasks.json
C:\Users\Antyo\project\tasks.json

Karena Windows & Linux beda cara nulis path.

Kode:
const TASKS_FILE = path.join(process.cwd(), "tasks.json");

Artinya:
- ambil folder tempat kamu menjalankan CLI (process.cwd())
- gabungkan dengan nama file "tasks.json"

Outputnya otomatis cocok dengan OS kamu.

Kalau tanpa path.join(), sering error karena slash/backslash.

Bagian	Artinya
const	variabel yang tidak boleh diubah
require()	mengambil module bawaan Node.js
fs	untuk membaca/membuat/menulis file
path	untuk mengatur path file dengan aman

🧩 1. JavaScript Punya 2 Dunia: Browser vs Node.js
a) Dunia Browser (React, Vite, Next.js)

Ini pakai ES Modules:

import something from "module";


Kenapa?

Browser modern mendukung import

Web bundlers (Vite, Webpack) juga mendukung import

React ecosystem memang pakai ES Module

b) Dunia Node.js (Backend, CLI, Server)

Node.js dulu tidak punya ES Module, jadi dia bikin sistem sendiri:

const fs = require("fs");


Ini disebut CommonJS module system.

⚠️ Catatan:
Node.js sebenarnya SUDAH mendukung import, tapi default-nya masih require() kecuali kamu:

pakai file .mjs

atau pakai "type": "module" di package.json

Makanya di kebanyakan latihan backend & CLI → kita masih pakai require().

🧩 2. Jadi bedanya adalah:
Lingkungan	Cara Import	Contoh
Browser / React	ES Module	import something from "x"
Node.js / CLI	CommonJS	const something = require("x")
🧩 3. Kamu bisa pakai import juga di Node.js

Contoh:

import fs from "fs";
import path from "path";


Tapi kamu harus ubah konfigurasi dulu, misalnya:

Tambahkan ke package.json:
{
  "type": "module"
}


Atau ubah ekstensi jadi .mjs

🧩 4. Kenapa di Task Tracker CLI kita pakai require()?

Karena:

Ini adalah Node.js CLI, bukan React.

CLI sederhana biasanya → CommonJS lebih cepat & simpel.

Tidak perlu ubah package.json atau konfigurasi ekstra.

Roadmap backend latihan biasanya pakai CommonJS sebagai default.

Jadi:

✔ require() = default aman di Node.js CLI.
✔ import = default aman di React/Vite.

Apa itu ES Module?

ES Module (ESM) = sistem import/export standar di JavaScript modern (ES6 ke atas).

Contoh paling umum:

import fs from "fs";
export function hello() {}


ESM pertama kali diperkenalkan tahun 2015 (ES6) untuk menggantikan sistem lama seperti:

CommonJS (require)

AMD

IIFE

UMD

Mulai dari ES6 → JavaScript punya cara resmi untuk “bagi-bagi file dan fungsi”.

📌 Kenapa disebut module?

Karena sebuah file JS dianggap sebagai satu modul, yang bisa:

✔ Export (ngirim sesuatu)
export const name = "Antyo";
export function add() {}

✔ Import (nerima sesuatu)
import { name, add } from "./utils.js";


Dengan sistem ini, kode bisa:

Dipisah-pisah

Lebih rapi

Reusable

Bisa dikasih ke file lain

🧩 Kenapa JavaScript butuh ES Module?

Dulu JavaScript cuma jalan di browser, dan tidak punya sistem modul.
Jadi developer bikin sistem masing-masing:

Browser → pakai <script>

Node.js → pakai CommonJS (require)

Library berbeda → pakai AMD, UMD

Akhirnya standar dibuat: ES Module, biar semuanya punya satu bahasa yang sama.

🧩 Browser & React pakai ES Module

Itulah kenapa di React/Vite/Next kamu lihat:

import React from "react";
import Button from "./Button";


Karena dunia browser modern mendukung ES Module.

🧩 Node.js baru-belakangan mendukung ES Module

Node.js awalnya lahir jauh sebelum ES Module muncul.

Jadi Node bikin sistem sendiri: CommonJS

const fs = require("fs");


Baru sekitar 2020 Node.js mulai mendukung:

import fs from "fs";


TAPI butuh pengaturan seperti:

{
  "type": "module"
}


Makanya banyak tutorial backend lama & CLI → masih pakai require().

ES = ECMAScript

ECMAScript adalah standar resmi bahasa JavaScript.
Jadi:

JavaScript = implementasi dari ECMAScript

ES6, ES7, ES8 = versi ECMAScript

ES Module = modul yang mengikuti standar ECMAScript

Jadi “ES” bukan “Export System”, tapi:

🧩 ECMAScript Module (ES Module)

Modul yang mengikuti standar ECMAScript 2015 (ES6).

💡 Kenapa ES Module penting?

Karena ES6 memperkenalkan cara import/export modern:

import x from "./file.js";
export function test() {}


Sebelum itu, JavaScript tidak punya standar modul.


i see the pattern:
function fungsinyaApa() {
  try {
    // 1. cek dulu apakah file/config ada
    if (!module.check(konstantaLokasiFile)) {
      return []; // kalau nggak ada → kasih kosong aja biar aman
    }

    // 2. baca file mentah
    const raw = module.read(konstantaLokasiFile, "utf-8");

    // 3. kalau kosong, balikkan [] juga
    if (!raw.trim()) return [];

    // 4. ubah raw JSON jadi data beneran
    return JSON.parse(raw);

  } catch (err) {
    // 5. kalau ada error apapun
    console.error("Error: ", err.message);
    process.exit(1); // keluar karena error
  }
}

1. “Satu blok gini namanya satu function ya?”

YA.
Semua yang dimulai dari:

function loadTasks() { ... }


Itu = satu function.

Blok { ... } menandakan isi function.

🟥 2. “pola bikin const objek/module → terus bikin const konstanta → terus function2”

YES! Kamu sudah nangkep pola standard:

1) Import module
const fs = require("fs");
const path = require("path");

2) Konstanta configuration
const TASKS_FILE = path.join(process.cwd(), "tasks.json");

3) Function definitions

(addTask, loadTasks, updateTask, dll.)

INILAH pola standar aplikasi backend kecil.

🟩 3. Kamu coba “menebak pattern function”-nya

Aku rapiin versi kamu supaya kamu lihat struktur finalnya:

⭐ PATTERN: Function membaca file + error handling
function namaFunction() {
  try {
    // 1. cek apakah file/config tersedia
    if (!moduleA.doCheck(KONFIGURASI)) {
      return [];
    }

    // 2. baca data mentah
    const raw = moduleB.doRead(KONFIGURASI, "utf-8");

    // 3. kalau data kosong → return default
    if (!raw.trim()) return [];

    // 4. convert data mentah ke bentuk yang benar
    return JSON.parse(raw);

  } catch (err) {
    // 5. tangani error
    console.error("Pesan error", err.message);

    // 6. keluar program jika fatal
    process.exit(1);
  }
}


Sekarang kita jawab bagian demi bagian dari pertanyaanmu.

🟣 4. “tanda seru (!) buat apa?”

Ini bahasa pemrograman universal.

!something


Berarti:

➜ NOT something

(role: negasi)

Contoh:

if (!fs.existsSync(TASKS_FILE))


Artinya:

“Kalau file TIDAK ADA”

🔵 5. “err itu singkatan apa?”

Biasanya:

err = error

e = error

error = error

Nama variabel bebas,
tapi err = kebiasaan programmer.

🟠 6. “console.error(“text bebas?”, err.message) itu apa?”
console = alat logging dalam Node.js
console.error() = cetak pesan error

Bedanya dengan console.log?

Fungsi	Dipakai untuk
console.log()	info biasa
console.error()	error / peringatan

err.message = isi error yang ditangkap dari try/catch.

🟥 7. “process.exit(1) kenapa angka 1? harus 1?”

Tidak harus 1, tapi:

exit(0) = program sukses

exit(1) = program error

exit(2..255) = jenis error spesifik

Ini standar UNIX.

Di sini dipakai:

process.exit(1)


Artinya:

“Keluar karena ada error.”

🟩 8. “return JSON.parse(raw) apa maksudnya?”

raw = string JSON
JSON.parse() = mengubah string JSON → object/array JavaScript

Contoh:

raw = '[{"id":1,"desc":"hi"}]'
JSON.parse(raw)


Hasilnya:

[{ id: 1, desc: "hi" }]

🟦 9. Oh, dan ini:
“return [] buat apa?”

Karena function harus selalu mengembalikan bentuk data yang konsisten.

Kalau:
file tidak ada
file kosong
file corrupt
Kita tetap mengembalikan array kosong
agar function lain tidak error.