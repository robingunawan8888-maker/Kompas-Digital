"use strict";
const KEY = "kompas_pendaftar";
const $ = (id) => document.getElementById(id);
const form = $("form");

// Menu mobile
$("burger").addEventListener("click", () => {
  const open = $("menu").classList.toggle("open");
  $("burger").setAttribute("aria-expanded", open);
});
$("menu").addEventListener("click", (e) => {
  if (e.target.tagName === "A") { $("menu").classList.remove("open"); $("burger").setAttribute("aria-expanded", false); }
});

// Penyimpanan lokal (simulasi database)
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
const save = (list) => { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {} };
function showCount() {
  const n = load().length;
  $("count").textContent = n ? `${n} pendaftar tercatat di perangkat ini.` : "";
}

// Aturan validasi: mengembalikan pesan galat, atau "" jika valid
const rules = {
  nama: (v) => !v ? "Nama lengkap wajib diisi."
    : v.length < 3 ? "Nama minimal 3 karakter."
    : !/^[A-Za-zÀ-ÿ.'\- ]+$/.test(v) ? "Nama hanya boleh berisi huruf." : "",
  nim: (v) => !v ? "NIM wajib diisi."
    : !/^\d{8,12}$/.test(v) ? "NIM harus berupa 8–12 digit angka."
    : load().some((d) => d.nim === v) ? "NIM ini sudah terdaftar." : "",
  email: (v) => !v ? "Email wajib diisi."
    : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "Format email belum benar, contoh: nama@email.com." : "",
  prodi: (v) => !v ? "Pilih program studi." : "",
  alasan: (v) => !v ? "Alasan bergabung wajib diisi."
    : v.length < 20 ? `Tulis minimal 20 karakter (sekarang ${v.length}).` : ""
};

function check(name) {
  const el = form.elements[name];
  const msg = rules[name](el.value.trim());
  $("err-" + name).textContent = msg;
  el.classList.toggle("bad", !!msg);
  el.classList.toggle("ok", !msg);
  el.setAttribute("aria-invalid", !!msg);
  return !msg;
}

Object.keys(rules).forEach((name) => {
  const el = form.elements[name];
  el.addEventListener("blur", () => check(name));
  el.addEventListener("input", () => { if (el.classList.contains("bad")) check(name); });
});
form.elements.alasan.addEventListener("input", (e) => { $("chars").textContent = `${e.target.value.length}/300`; });

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const results = Object.keys(rules).map(check);
  if (results.includes(false)) {
    form.querySelector(".bad").focus();
    return;
  }
  const data = {};
  Object.keys(rules).forEach((n) => (data[n] = form.elements[n].value.trim()));
  data.waktu = new Date().toISOString();
  const list = load(); list.push(data); save(list);

  $("m-text").textContent = `Terima kasih, ${data.nama}. Pendaftaranmu dengan NIM ${data.nim} sudah kami terima. Konfirmasi akan dikirim ke ${data.email}.`;
  $("modal").hidden = false;
  $("m-close").focus();
  form.reset();
  $("chars").textContent = "0/300";
  form.querySelectorAll(".ok,.bad").forEach((el) => el.classList.remove("ok", "bad"));
  showCount();
});

form.addEventListener("reset", () => {
  document.querySelectorAll(".err").forEach((s) => (s.textContent = ""));
  form.querySelectorAll(".ok,.bad").forEach((el) => el.classList.remove("ok", "bad"));
  $("chars").textContent = "0/300";
});

const closeModal = () => { $("modal").hidden = true; };
$("m-close").addEventListener("click", closeModal);
$("modal").addEventListener("click", (e) => { if (e.target === $("modal")) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

showCount();
