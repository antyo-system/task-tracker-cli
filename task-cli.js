#!/usr/bin/env node
// Task Tracker CLI - No external libraries, pure Node.js

const fs = require("fs");   //fs = File System
const path = require("path");  //path = untuk mengelola path file
//fs dan path adalah nama objek/ module bawaan node.js, jadi gak perlu install apa2 lagi


// Nama file JSON di current directory
const TASKS_FILE = path.join(process.cwd(), "tasks.json"); //
//CAPSLOCK untuk nilai yang TIDAK AKAN BERUBAH dan BERSIFAT KONFIGURASI
//variabel seperti ini adalah KONSTANTA, dianggap VALUE tetap, hampir seperti "aturan global" program. visual marker untuk programmer lain bahwa "hati-hati, ini konstanta penting.Janganubah!"

//analogi sederhana: alat2: fs,path aturan/nilai tetap: TASKS_FILE fungsi2: loadTasks, saveTasks, addTask, dll

// --- Utility: Load & Save Tasks ---
function loadTasks() {
  try {   //coba jalankan kode ini      1.pembungkus Try-catch untuk menangani error saat baca file
    if (!fs.existsSync(TASKS_FILE)) {  //cek dulu apakah file tasks.json ada
      return []; //kalau gak ada, return array kosong
    }
    const raw = fs.readFileSync(TASKS_FILE, "utf-8"); //baca file tasks.json, simpan isinya di variabel raw
    if (!raw.trim()) return [];  //kalau file kosong, return array kosong
    return JSON.parse(raw);  //ubah dari JSON string ke objek JS dan return
  } catch (err) {    //kalau ada error,tangkap dan tampilkan pesan
    console.error("Error reading tasks file:", err.message);  //tampilkan pesan error
    process.exit(1); //keluar dari program dengan kode error 1
  } //akhir blok try-catch
}
// ini fungsi membaca file tasks.json, kalau ada, kalau belum ada dikira belum ada tugas, jadi return array kosong []



function saveTasks(tasks) { //fungsi untuk menyimpan data tugas ke file tasks.json
  try {  //blok try-catch untuk menangani error saat menulis file
    fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2), "utf-8");  //tulis data tugas ke file tasks.json dalam format JSON string dengan indentasi 2 spasi
  } catch (err) {  //kalau ada error, tangkap dan tampilkan pesan
    console.error("Error writing tasks file:", err.message); //tampilkan pesan error
    process.exit(1);  //keluar dari program dengan kode error 1
  }
}

// Generate ID baru (simple incremental)
function getNextId(tasks) { //fungsi untuk mendapatkan ID baru untuk tugas baru
  if (tasks.length === 0) return 1; //kalau belum ada tugas, ID pertama adalah 1
  //=== artinya identik, jadi tipe data juga harus sama
  // example "0" === 0 // false, karena string tidak identik dengan number
  // 0 === 0 // true, karena keduanya number dan nilainya sama
  // false === 0 // false, karena tipe data berbeda
  //== loose comparison (perbandingan longgar/tidak ketat), membandingkan nilai saja, tipe data gak perlu sama
  //example "0" == 0 // true, karena nilai keduanya sama (setelah konversi tipe data)
  // "" == 0 // true, karena keduanya dianggap "falsy" setelah konversi tipe data
  // false == 0 // true, karena keduanya dianggap "falsy" setelah konversi tipe data
  // = adalah assignment (memberikan nilai) operator, untuk memberikan nilai ke variabel
  //example: let a = 5; // memberikan nilai 5 ke variabel a
  // a sekarang bernilai 5
  const maxId = tasks.reduce((max, t) => (t.id > max ? t.id : max), 0); //cari ID tertinggi di daftar tugas
  return maxId + 1; //kembalikan ID tertinggi + 1 sebagai ID baru
}

// --- Command Implementations ---

function addTask(description) { //fungsi untuk menambahkan tugas baru
  if (!description || !description.trim()) { //cek apakah deskripsi tugas valid
    console.error("Description is required. Example:"); //kalau gak valid, tampilkan pesan error
    console.error('  node task-cli.js add "Buy groceries"'); //tampilkan contoh penggunaan
    process.exit(1); //keluar dari program dengan kode error 1
  }

  const tasks = loadTasks(); //muat daftar tugas yang ada
  const now = new Date().toISOString();  //dapatkan timestamp sekarang dalam format ISO

  const newTask = { //buat objek tugas baru
    id: getNextId(tasks), //dapatkan ID baru
    description: description.trim(),
    status: "todo", // default status
    createdAt: now, // timestamp pembuatan
    updatedAt: now, // timestamp pembaruan
  };

  tasks.push(newTask); //tambahkan tugas baru ke daftar
  saveTasks(tasks); //simpan daftar tugas yang diperbarui

  console.log(`Task added successfully (ID: ${newTask.id})`); //tampilkan pesan sukses
}

function updateTask(idStr, newDescription) { //fungsi untuk memperbarui deskripsi tugas
  const id = parseInt(idStr, 10); //konversi ID dari string ke integer
  if (isNaN(id)) { //cek apakah ID valid
    console.error("Invalid ID. Example: node task-cli.js update 1 \"New desc\""); //kalau gak valid, tampilkan pesan error
    process.exit(1); //keluar dari program dengan kode error 1
  }
  if (!newDescription || !newDescription.trim()) { //cek apakah deskripsi baru valid
    console.error("New description is required."); //kalau gak valid, tampilkan pesan error
    process.exit(1); //keluar dari program dengan kode error 1
  }

  const tasks = loadTasks(); //muat daftar tugas yang ada
  const task = tasks.find((t) => t.id === id); //cari tugas dengan ID yang sesuai
  if (!task) { //kalau gak ditemukan, tampilkan pesan error
    console.error(`Task with ID ${id} not found.`); //kalau gak valid, tampilkan pesan error
    process.exit(1); //keluar dari program dengan kode error 1
  }

  task.description = newDescription.trim(); //perbarui deskripsi tugas
  task.updatedAt = new Date().toISOString(); //perbarui timestamp pembaruan
  saveTasks(tasks); //simpan daftar tugas yang diperbarui

  console.log(`Task ${id} updated successfully.`); //tampilkan pesan sukses
}

function deleteTask(idStr) { //fungsi untuk menghapus tugas
  const id = parseInt(idStr, 10); //konversi ID dari string ke integer
  if (isNaN(id)) { // cek apakah ID valid
    console.error("Invalid ID. Example: node task-cli.js delete 1"); //kalau gak valid, tampilkan pesan error
    process.exit(1); // keluar dari program dengan kode error 1
  }

  const tasks = loadTasks(); //muat daftar tugas yang ada
  const existingLength = tasks.length; //simpan panjang awal daftar tugas
  const filtered = tasks.filter((t) => t.id !== id); //buat daftar baru tanpa tugas dengan ID yang sesuai

  if (filtered.length === existingLength) { //kalau panjang daftar gak berubah, berarti tugas gak ditemukan
    console.error(`Task with ID ${id} not found.`); //tampilkan pesan error
    process.exit(1); //keluar dari program dengan kode error 1
  }

  saveTasks(filtered); //simpan daftar tugas yang diperbarui
  console.log(`Task ${id} deleted successfully.`); //tampilkan pesan sukses
}

function markStatus(idStr, newStatus) { //fungsi untuk mengubah status tugas
  const id = parseInt(idStr, 10); //konversi ID dari string ke integer
  if (isNaN(id)) { //cek apakah ID valid
    console.error("Invalid ID. Example: node task-cli.js mark-done 1"); //kalau gak valid, tampilkan pesan error
    process.exit(1); //keluar dari program dengan kode error 1
  } //akhir blok if

  const tasks = loadTasks(); //muat daftar tugas yang ada
  const task = tasks.find((t) => t.id === id); //cari tugas dengan ID yang sesuai
  if (!task) { //kalau gak ditemukan, tampilkan pesan error
    console.error(`Task with ID ${id} not found.`); //kalau gak valid, tampilkan pesan error
    process.exit(1); //keluar dari program dengan kode error 1
  } //akhir blok if

  task.status = newStatus; //perbarui status tugas
  task.updatedAt = new Date().toISOString(); //perbarui timestamp pembaruan
  saveTasks(tasks); //simpan daftar tugas yang diperbarui

  console.log(`Task ${id} marked as ${newStatus}.`); //tampilkan pesan sukses
} //akhir fungsi markStatus

function listTasks(statusFilter) { //fungsi untuk menampilkan daftar tugas
  const tasks = loadTasks(); //muat daftar tugas yang ada

  let filtered = tasks;// mulai dengan semua tugas
  if (statusFilter) { //kalau ada filter status
    const allowed = ["todo", "in-progress", "done"]; //daftar status yang diizinkan
    if (!allowed.includes(statusFilter)) { //cek apakah filter status valid
      console.error( //kalau gak valid, tampilkan pesan error
        'Invalid status filter. Use: "todo", "in-progress", or "done".' //  kalau gak valid, tampilkan pesan error
      );
      process.exit(1); //keluar dari program dengan kode error 1
    }
    filtered = tasks.filter((t) => t.status === statusFilter); //filter tugas berdasarkan status
  } //akhir blok if

  if (filtered.length === 0) {  //kalau gak ada tugas setelah filter
    console.log("No tasks found."); //kalau gak ada tugas, tampilkan pesan
    return; //keluar dari fungsi
  }

  console.log("=== Task List ==="); //tampilkan header daftar tugas
  filtered.forEach((t) => {  //tampilkan setiap tugas
    console.log(
      `[${t.id}] (${t.status}) ${t.description}\n  createdAt: ${t.createdAt}\n  updatedAt: ${t.updatedAt}\n`
    );
  });
}

// --- Help / Usage ---

function printHelp() {
  console.log(`
Task Tracker CLI

Usage:
  node task-cli.js add "Task description"
  node task-cli.js update <id> "New description"
  node task-cli.js delete <id>
  node task-cli.js mark-in-progress <id>
  node task-cli.js mark-done <id>
  node task-cli.js list
  node task-cli.js list todo
  node task-cli.js list in-progress
  node task-cli.js list done
`);
}

// --- Main CLI Router ---

const [, , command, ...args] = process.argv;

if (!command) {
  printHelp();
  process.exit(0);
}

switch (command) {
  case "add": {
    const description = args.join(" ");
    addTask(description);
    break;
  }
  case "update": {
    const [id, ...descParts] = args;
    const newDescription = descParts.join(" ");
    updateTask(id, newDescription);
    break;
  }
  case "delete": {
    const [id] = args;
    deleteTask(id);
    break;
  }
  case "mark-in-progress": {
    const [id] = args;
    markStatus(id, "in-progress");
    break;
  }
  case "mark-done": {
    const [id] = args;
    markStatus(id, "done");
    break;
  }
  case "list": {
    // optional status filter: todo | in-progress | done
    const [statusFilter] = args;
    listTasks(statusFilter);
    break;
  }
  case "help":
  case "--help":
  case "-h":
    printHelp();
    break;
  default:
    console.error(`Unknown command: ${command}`);
    printHelp(); //tampilkan bantuan
    process.exit(1); // keluar dari program dengan kode error 1
}
