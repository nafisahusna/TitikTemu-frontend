const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const KAT = [
  "Tas",
  "Kartu & Identitas",
  "Barang Pribadi",
  "Elektronik",
  "Buku",
  "Kunci",
  "Dompet",
  "Aksesori",
];
const LOK = [
  "Perpustakaan Pusat",
  "Gedung Sains",
  "Pusat Olahraga",
  "Pusat Mahasiswa",
  "Ruang Kuliah A",
  "Kantin Utama",
];
/* ---- Ilustrasi barang (SVG) ---- */

/* ---- Ilustrasi barang (SVG) sebagai cadangan ---- */
const S = (b) =>
  `<svg viewBox="0 0 100 100" fill="none" stroke="#143c6e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${b}</svg>`;

const SVG_IMG = {
  ransel: S(
    '<path d="M35 25a15 15 0 0130 0"/><rect x="25" y="25" width="50" height="62" rx="16" fill="#2b4a73"/><rect x="34" y="55" width="32" height="22" rx="6" fill="#63b3f5"/><path d="M42 40h16"/>',
  ),

  kartu: S(
    '<rect x="12" y="26" width="76" height="50" rx="7" fill="#fff"/><rect x="12" y="26" width="76" height="12" fill="#63b3f5"/><circle cx="32" cy="55" r="8" fill="#d6e8fb"/><path d="M48 52h30M48 62h22"/>',
  ),

  botol: S(
    '<rect x="40" y="10" width="20" height="12" rx="3" fill="#143c6e"/><path d="M42 22h16l6 14v46a6 6 0 01-6 6H42a6 6 0 01-6-6V36z" fill="#63b3f5"/><path d="M38 50h24M38 64h24"/>',
  ),

  earbuds: S(
    '<rect x="20" y="40" width="60" height="42" rx="14" fill="#fff"/><path d="M20 58h60"/><circle cx="50" cy="58" r="3" fill="#63b3f5"/><path d="M34 40c-6-14 6-26 14-20M66 40c6-14-6-26-14-20"/>',
  ),

  buku: S(
    '<path d="M22 14h52a6 6 0 016 6v62a6 6 0 01-6 6H22z" fill="#63b3f5"/><path d="M22 14v74M32 14v74"/><rect x="42" y="28" width="26" height="16" rx="3" fill="#fff"/>',
  ),

  payung: S(
    '<path d="M10 52a40 36 0 0180 0c-7-8-14-8-20 0-7-8-13-8-20 0-7-8-13-8-20 0-7-8-14-8-20 0z" fill="#8a97a8"/><path d="M50 52v32a7 7 0 01-14 0"/>',
  ),

  kunci: S(
    '<circle cx="30" cy="40" r="18" fill="#63b3f5"/><circle cx="30" cy="40" r="6" fill="#fff"/><path d="M46 48l36 36M68 70l8-8M76 78l8-8" stroke-width="5"/>',
  ),

  dompet: S(
    '<rect x="12" y="26" width="76" height="52" rx="9" fill="#2b4a73"/><path d="M12 38h76"/><rect x="60" y="48" width="28" height="18" rx="6" fill="#63b3f5"/>',
  ),

  jam: S(
    '<path d="M38 8h24l4 22H34zM34 70h32l-4 22H38z" fill="#2b4a73"/><circle cx="50" cy="50" r="24" fill="#fff"/><path d="M50 36v14l9 6"/>',
  ),

  laptop: S(
    '<rect x="22" y="22" width="56" height="38" rx="4" fill="#d6e8fb"/><path d="M10 72h80l-6 8H16z" fill="#63b3f5"/>',
  ),
};

/* ---- Foto barang asli ---- */
function fotoBarang(namaFile, deskripsi, cadangan) {
  return `<img
    class="item-photo"
    src="${namaFile}"
    alt="${deskripsi}"
    loading="lazy"
    onerror="this.onerror=null;this.outerHTML=SVG_IMG['${cadangan}']"
  >`;
}

const IMG = {
  ransel:
    '<img src="assets/images/tas.jpg" alt="Tas hitam" class="item-photo">',
  kartu:
    '<img src="assets/images/kartu.jpg" alt="Kartu mahasiswa" class="item-photo">',
  botol:
    '<img src="assets/images/botol_biru.jpg" alt="Botol minum biru" class="item-photo">',
  earbuds:
    '<img src="assets/images/airpods.jpg" alt="Earbuds" class="item-photo">',
  buku: '<img src="assets/images/buku.jpg" alt="Buku" class="item-photo">',
  payung:
    '<img src="assets/images/payung.jpg" alt="Payung" class="item-photo">',
  kunci: '<img src="assets/images/kunci.jpg" alt="Kunci" class="item-photo">',
  dompet:
    '<img src="assets/images/dompet_coklat.jpg" alt="Dompet cokelat" class="item-photo">',
  jam: '<img src="assets/images/jam.jpg" alt="Jam tangan" class="item-photo">',
  laptop:
    '<img src="assets/images/laptop.jpg" alt="Laptop" class="item-photo">',
};

SVG_IMG.box = S(
  '<path d="M50 14l32 16v40L50 86 18 70V30z" fill="#d6e8fb"/><path d="M18 30l32 16 32-16M50 46v40"/>',
);
const CATIMG = {
  Tas: "ransel",
  "Kartu & Identitas": "kartu",
  Buku: "buku",
  Elektronik: "laptop",
  Kunci: "kunci",
  Dompet: "dompet",
  Aksesori: "jam",
};
const pic = (i) =>
  i.foto
    ? `<img class="item-photo" src="${esc(i.foto.includes("/") ? i.foto : `assets/images/${i.foto}`)}" alt="${esc(i.nama)}">`
    : SVG_IMG[CATIMG[i.kat]] || SVG_IMG.box;
/* ---- Data & penyimpanan ---- */
const API = "api/index.php";
async function api(r, { m = "GET", id, body } = {}) {
  const res = await fetch(`${API}?r=${r}${id ? "&id=" + id : ""}`, {
    method: m,
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  let j = null;
  try {
    j = await res.json();
  } catch (e) {}
  if (!res.ok)
    throw new Error(
      (j && j.error) ||
        "Gagal terhubung ke server. Pastikan Apache dan MySQL menyala.",
    );
  return j;
}
const run = async (f, ok) => {
  try {
    const r = await f();
    if (ok) toast(ok);
    return r || true;
  } catch (e) {
    toast(e.message);
    return null;
  }
};
let items = [],
  CATS = [];
async function loadAll() {
  const d = await api("data");
  items = d.laporan;
  CATS = d.kategori;
  fillCats();
}
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const STAT = ["Aktif", "Cocok", "Dikembalikan", "Ditutup"],
  SC = { Aktif: "", Cocok: "k", Dikembalikan: "d", Ditutup: "t" };
const ADM = ["dasbor", "kelola", "kategori", "rekap"];
const fmt = (d) =>
  new Date(d + "T00:00").toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
const bln = (m) =>
  new Date(m + "-01T00:00").toLocaleDateString("id-ID", {
    month: "long",
    year: "numeric",
  });
const kode = (i) => "TT-" + i.id,
  bd = (s) => `<span class="badge ${SC[s]}">● ${s}</span>`,
  byNew = (a, b) => b.tgl.localeCompare(a.tgl) || b.id - a.id;
const can = (i) => SES && (SES.role == "admin" || SES.email == i.owner);
const go = (h) => (location.hash == "#" + h ? route() : (location.hash = h));
const toast = (m) => {
  const t = $("#toast");
  t.textContent = m;
  t.hidden = false;
  clearTimeout(t._t);
  t._t = setTimeout(() => (t.hidden = true), 2600);
};
const dl = (n, rows) => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(
      [
        "\ufeff" +
          rows
            .map((r) =>
              r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","),
            )
            .join("\n"),
      ],
      { type: "text/csv" },
    ),
  );
  a.download = n;
  a.click();
};
const opts = (el, list, all) => {
  const v = el.value;
  el.innerHTML =
    `<option value="">${all || "Pilih"}</option>` +
    list.map((x) => `<option>${esc(x)}</option>`).join("");
  el.value = v;
};
const fillCats = () => {
  opts($("#fk"), CATS, "Semua kategori");
  const select = $("#bk"),
    current = select.value;
  select.innerHTML =
    '<option value="">Pilih kategori</option>' +
    CATS.map((x) => `<option>${esc(x)}</option>`).join("") +
    '<option value="__other__">Lainnya</option>';
  select.value = [...CATS, "__other__"].includes(current) ? current : "";
  syncAddCategory();
};
function syncAddCategory() {
  const other = $("#bk").value === "__other__",
    panel = $("#addCatPanel");
  panel.hidden = !other;
  panel.style.display = other ? "flex" : "none";
  if (!other) $("#newCat").value = "";
}
const card = (i) =>
  `<article class="item"><div class="thumb"><span class="tag ${i.jenis == "Hilang" ? "h" : ""}">${i.jenis.toUpperCase()}</span>${pic(i)}</div><div class="ib"><span class="cat">${esc(i.kat)}</span><h4>${esc(i.nama)}</h4><div class="meta"><span>📍 ${i.lok}</span><span>📅 ${fmt(i.tgl)}</span></div><div class="ifoot">${bd(i.st)}<a class="link" href="#detail-${i.id}">Lihat detail ›</a></div></div></article>`;
const stat = (t, v, s) =>
  `<div class="stat"><small>${t}</small><b>${v}</b><small class="blue">${s}</small></div>`;
/* ---- Beranda & Cari (FR-03) ---- */
function home() {
  const n = items.length,
    d = items.filter((i) => i.st == "Dikembalikan").length,
    x = items.filter((i) => i.st == "Ditutup").length;
  $("#heroStats").innerHTML = [
    [n, "Total laporan"],
    [d, "Barang dikembalikan"],
    [new Set(items.map((i) => i.lok)).size, "Lokasi kampus"],
    [(n ? Math.round(((d + x) / n) * 100) : 0) + "%", "Tingkat penyelesaian"],
  ]
    .map((s) => `<div><b>${s[0]}</b><small>${s[1]}</small></div>`)
    .join("");
  $("#latest").innerHTML = [...items]
    .sort(byNew)
    .slice(0, 3)
    .map(card)
    .join("");
}
function cari() {
  const q = $("#fq").value.toLowerCase(),
    k = $("#fk").value,
    l = $("#fl").value,
    j = $("#fj").value,
    s = $("#fs").value;
  const r = items
    .filter(
      (i) =>
        (!q || i.nama.toLowerCase().includes(q)) &&
        (!k || i.kat == k) &&
        (!l || i.lok == l) &&
        (!j || i.jenis == j) &&
        (!s || i.st == s),
    )
    .sort(byNew);
  $("#count").textContent = r.length + " laporan ditemukan";
  $("#results").innerHTML = r.length
    ? r.map(card).join("")
    : '<p class="muted">Tidak ada laporan yang cocok.</p>';
}
/* ---- Buat/Ubah laporan (FR-02, FR-06) ---- */
let fotoURL = "",
  EDIT = null,
  wasEdit = false;
function valid(f) {
  const today = new Date().toISOString().slice(0, 10),
    tel = (v) => v.replace(/[\s-]/g, "");
  const R = [
    [f.nama, (v) => v.trim().length >= 3, "Nama barang minimal 3 karakter"],
    [
      f.kategori,
      (v) => v && v !== "__other__",
      "Pilih kategori barang atau tambahkan kategori baru",
    ],
    [
      f.tgl,
      (v) => v && v <= today,
      "Tanggal wajib diisi dan tidak boleh di masa depan",
    ],
    [f.lokasi, (v) => v, "Pilih lokasi di kampus"],
    [f.desk, (v) => v.trim().length >= 10, "Deskripsi minimal 10 karakter"],
    [f.cNama, (v) => v.trim().length >= 3, "Nama lengkap wajib diisi"],
    [f.cNim, (v) => /^\d{8,12}$/.test(v.trim()), "NIM harus 8-12 angka"],
    [
      f.cTelp,
      (v) => /^(\+62|62|0)8\d{8,11}$/.test(tel(v)),
      "Nomor telepon tidak valid (contoh: 0812 3456 7890)",
    ],
    [
      f.cEmail,
      (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
      "Format email pelapor tidak valid",
    ],
  ];
  let bad = null;
  R.forEach(([el, ok, m]) => {
    const g = !ok(el.value);
    el.classList.toggle("bad", g);
    if (g && !bad) {
      bad = el;
      toast(m);
    }
  });
  if (bad) bad.focus();
  return !bad;
}
function setupForm() {
  $("#bk").onchange = syncAddCategory;
  $("#foto").onchange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    if (f.size > 5e6) return toast("Ukuran foto maksimal 5 MB");
    const im = new Image();
    im.onload = () => {
      const s = Math.min(1, 500 / Math.max(im.width, im.height)),
        c = document.createElement("canvas");
      c.width = im.width * s;
      c.height = im.height * s;
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      fotoURL = c.toDataURL("image/jpeg", 0.8);
      $("#dropTxt").innerHTML = `<img src="${fotoURL}">`;
    };
    im.src = URL.createObjectURL(f);
  };
  $("#addCat").onclick = async () => {
    const v = $("#newCat").value.trim();
    if (!v) return toast("Isi nama kategori terlebih dahulu");
    if (
      !(await run(
        () => api("kategori", { m: "POST", body: { nama: v } }),
        'Kategori "' + v + '" ditambahkan',
      ))
    )
      return;
    await run(loadAll);
    $("#bk").value = v;
    $("#newCat").value = "";
    syncAddCategory();
  };
  $("#draft").onclick = () => toast("Draf tersimpan");
  $("#form").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target;
    if (!valid(f)) return;
    const body = {
      nama: f.nama.value.trim(),
      kat: f.kategori.value,
      lok: f.lokasi.value,
      tgl: f.tgl.value,
      jenis: f.jenis.value,
      desk: f.desk.value.trim(),
      ciri: f.ciri.value.trim(),
      by: f.cNama.value.trim(),
      kontak: {
        nim: f.cNim.value.trim(),
        telp: f.cTelp.value.trim(),
        email: f.cEmail.value.trim(),
      },
      foto: fotoURL,
    };
    const r = await run(() =>
      EDIT
        ? api("laporan", { m: "PUT", id: EDIT.id, body })
        : api("laporan", { m: "POST", body }),
    );
    if (!r) return;
    await run(loadAll);
    f.reset();
    fotoURL = "";
    wasEdit = false;
    EDIT = null;
    $("#dropTxt").innerHTML =
      "⬆<br><b>Pilih foto atau seret ke area ini</b><small>PNG atau JPG, maksimal 5 MB</small>";
    toast("Laporan tersimpan");
    location.hash = "detail-" + r.id;
  };
}
function loadForm() {
  const f = $("#form"),
    e = EDIT;
  fillCats();
  if (e) {
    f.jenis.value = e.jenis;
    f.nama.value = e.nama;
    f.kategori.value = e.kat;
    f.tgl.value = e.tgl;
    f.lokasi.value = e.lok;
    f.desk.value = e.desk;
    f.ciri.value = e.ciri == "-" ? "" : e.ciri;
    f.cNama.value = e.by;
    f.cNim.value = e.kontak.nim;
    f.cTelp.value = e.kontak.telp;
    f.cEmail.value = e.kontak.email;
    wasEdit = true;
  } else if (wasEdit) {
    f.reset();
    wasEdit = false;
  }
  if (!e && !f.cNama.value && SES) f.cNama.value = SES.nama;
  $("#fTitle").textContent = e
    ? "Ubah laporan " + kode(e)
    : "Laporkan sebuah barang";
  $("#fSend").textContent = e ? "Simpan Perubahan ›" : "Kirim Laporan ›";
}
/* ---- Klaim barang ---- */
const nK = (i) => {
  const n = (i.klaim || []).filter((k) => k.st == "Menunggu").length;
  return n ? `<small class="blue">🙋 ${n} klaim menunggu</small>` : "";
};
function klaimBox(i) {
  const adm = SES?.role == "admin",
    K = i.klaim || [],
    mine = K.filter((k) => k.email == SES?.email),
    open = !["Dikembalikan", "Ditutup"].includes(i.st);
  const b = (s) =>
      `<span class="badge ${s == "Disetujui" ? "d" : s == "Ditolak" ? "t" : "k"}">${s}</span>`,
    tmu = i.jenis == "Ditemukan";
  if (adm)
    return (
      `<div class="klaim"><b>🙋 Klaim masuk (${K.length})</b>` +
      (K.length
        ? K.map(
            (k) =>
              `<div class="kl"><div><b>${esc(k.oleh)}</b> ${b(k.st)}<small>${esc(k.nim)} · ${esc(k.telp)} · ${esc(k.email)} · ${fmt(k.tgl)}</small><p>${esc(k.bukti)}</p></div>${k.st == "Menunggu" ? `<div class="btns" style="margin:0"><button class="btn primary sm" data-ok="${k.id}">Setujui</button><button class="btn danger sm" data-no="${k.id}">Tolak</button></div>` : ""}</div>`,
          ).join("")
        : '<p class="muted">Belum ada klaim untuk laporan ini.</p>') +
      "</div>"
    );
  let h = mine.length
    ? `<div class="klaim"><b>Klaim Anda</b>` +
      mine
        .map(
          (k) =>
            `<div class="kl"><div>${b(k.st)}<small>Diajukan ${fmt(k.tgl)}${k.st == "Menunggu" ? " · menunggu verifikasi petugas" : k.st == "Disetujui" ? " · hubungi petugas untuk pengambilan barang" : ""}</small></div></div>`,
        )
        .join("") +
      "</div>"
    : "";
  if (open && SES?.email != i.owner && !mine.some((k) => k.st != "Ditolak"))
    h += `<div class="klaim"><button class="btn primary" data-klaim>🙋 ${tmu ? "Ini Barang Saya" : "Saya Menemukan Barang Ini"}</button>
 <form id="klaimForm" class="kform" hidden data-id="${i.id}"><label>${tmu ? "Bukti kepemilikan *" : "Keterangan penemuan *"}<textarea id="kBukti" rows="3" placeholder="${tmu ? "Sebutkan ciri yang hanya diketahui pemilik: isi, goresan, wallpaper, isi dompet, dll." : "Jelaskan kapan dan di mana barang ditemukan serta kondisinya."}"></textarea></label>
 <div class="fields"><label>NIM *<input id="kNim" inputmode="numeric" placeholder="Contoh: 23104567"></label><label>Nomor telepon *<input id="kTelp" placeholder="Contoh: 0812 3456 7890"></label></div>
 <small>Klaim akan diperiksa petugas sebelum barang diserahkan.</small><button class="btn primary">Kirim Klaim</button></form></div>`;
  return h;
}
/* ---- Detail laporan (FR-05) ---- */
function detail(id) {
  const i = items.find((x) => x.id == id),
    el = $("#detailBox"),
    adm = SES?.role == "admin";
  if (!i) {
    el.innerHTML =
      '<a class="link" href="#cari">‹ Kembali</a><p class="muted">Laporan tidak ditemukan.</p>';
    return;
  }
  const k = i.kontak || {},
    r = (a, b) => `<div class="dr"><small>${a}</small><div>${b}</div></div>`;
  el.innerHTML = `<a class="link" href="${adm ? "#kelola" : "#cari"}">‹ Kembali</a><div class="dgrid"><div class="card dimg"><span class="tag ${i.jenis == "Hilang" ? "h" : ""}">${i.jenis.toUpperCase()}</span>${pic(i)}</div>
 <div class="card pad"><p class="eyebrow">${esc(i.kat).toUpperCase()} · ${kode(i)}</p><h1 class="h1s">${esc(i.nama)}</h1>${bd(i.st)}
 ${r("Nama barang", esc(i.nama))}${r("Tanggal kejadian", fmt(i.tgl))}${r("Deskripsi barang", esc(i.desk))}${r("Dilaporkan oleh", esc(i.by))}${r("Lokasi", i.lok)}${r("Ciri khusus", esc(i.ciri))}
 ${can(i) ? r("Kontak pelapor", `${esc(k.nim)} · ${esc(k.telp)} · ${esc(k.email)}`) : r("Kontak pelapor", "🔒 Hanya terlihat oleh petugas dan pelapor")}
 ${klaimBox(i)}
 ${adm ? `<div class="adminbox"><b>🛡 Tindakan Admin</b><label>Ubah status laporan<select data-st="${i.id}">${STAT.map((x) => `<option ${x == i.st ? "selected" : ""}>${x}</option>`).join("")}</select></label><div class="btns" style="margin:12px 0 0"><button class="btn primary" data-edit="${i.id}">Ubah laporan</button><button class="btn danger" data-del="${i.id}">Hapus laporan</button></div></div>` : can(i) ? `<div class="btns" style="margin:16px 0 0"><button class="btn primary" data-edit="${i.id}">Ubah laporan</button><button class="btn outline" data-del="${i.id}">Hapus</button></div>` : ""}</div></div>`;
}
/* ---- Pengelola: dasbor, status (FR-04), kategori (FR-01), rekap (FR-07) ---- */
const bars = (ms) => {
  const v = ms.map((m) =>
      ["Hilang", "Ditemukan"].map(
        (j) => items.filter((i) => i.tgl.startsWith(m) && i.jenis == j).length,
      ),
    ),
    mx = Math.max(1, ...v.flat());
  return ms
    .map(
      (m, k) =>
        `<div class="g"><i style="height:${(v[k][0] / mx) * 100}%"></i><i style="height:${(v[k][1] / mx) * 100}%"></i><em>${bln(m).slice(0, 3)}</em></div>`,
    )
    .join("");
};
const months = () => [...new Set(items.map((i) => i.tgl.slice(0, 7)))].sort();
function dasbor() {
  $("#today").textContent = new Date()
    .toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    })
    .toUpperCase();
  const c = (s) => items.filter((i) => i.st == s).length;
  $("#dStats").innerHTML =
    stat("Total Laporan", items.length, "Semua periode") +
    stat("Aktif", c("Aktif"), "Perlu ditinjau") +
    stat("Cocok", c("Cocok"), "Menunggu pengembalian") +
    stat("Dikembalikan", c("Dikembalikan"), c("Ditutup") + " laporan ditutup");
  $("#dChart").innerHTML = bars(months().slice(-6));
  const cc = {};
  items.forEach((i) => (cc[i.kat] = (cc[i.kat] || 0) + 1));
  const top = Object.entries(cc)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5),
    mx = top.length ? top[0][1] : 1;
  $("#dCat").innerHTML = top
    .map(
      (t) =>
        `<div class="cr"><div><span>${esc(t[0])}</span><b>${t[1]}</b></div><div class="bar"><div style="width:${(t[1] / mx) * 100}%"></div></div></div>`,
    )
    .join("");
}
function kelola() {
  $("#kChips").innerHTML = STAT.map(
    (s) =>
      `<div class="chip2">${bd(s)}<b>${items.filter((i) => i.st == s).length}</b></div>`,
  ).join("");
  const q = ($("#kq").value || $("#aq").value).toLowerCase(),
    s = $("#ks").value;
  const r = items
    .filter(
      (i) =>
        (!q || (kode(i) + i.nama).toLowerCase().includes(q)) &&
        (!s || i.st == s),
    )
    .sort(byNew);
  $("#kCount").textContent =
    `Menampilkan ${r.length} dari ${items.length} laporan`;
  $("#kBody").innerHTML =
    r
      .map(
        (i) =>
          `<tr><td><b>${kode(i)}</b></td><td><div class="tb">${pic(i)}<span><b>${esc(i.nama)}</b><small>${esc(i.kat)}</small>${nK(i)}</span></div></td><td><span class="tag" style="position:static">${i.jenis.toUpperCase()}</span></td><td><b>${i.lok}</b><small>${fmt(i.tgl)}</small></td><td>${esc(i.by)}</td><td><select data-st="${i.id}">${STAT.map((x) => `<option ${x == i.st ? "selected" : ""}>${x}</option>`).join("")}</select></td><td><a class="btn outline sm" href="#detail-${i.id}">Detail</a><button class="btn outline sm" data-del="${i.id}">Hapus</button></td></tr>`,
      )
      .join("") ||
    '<tr><td colspan="7" class="muted">Tidak ada laporan.</td></tr>';
}
function katPage() {
  $("#catBody").innerHTML = CATS.map(
    (c, n) =>
      `<tr><td>${n + 1}</td><td><b>${esc(c)}</b></td><td>${items.filter((i) => i.kat == c).length} laporan</td><td><button class="btn outline sm" data-ren="${n}">Ubah</button><button class="btn outline sm" data-delc="${n}">Hapus</button></td></tr>`,
  ).join("");
}
let RK = [];
function rekap() {
  const sel = $("#rPer"),
    ms = months();
  if (sel.dataset.n != ms.length) {
    const v = sel.value;
    sel.innerHTML =
      '<option value="">Semua periode</option>' +
      [...ms]
        .reverse()
        .map((m) => `<option value="${m}">${bln(m)}</option>`)
        .join("");
    sel.value = v;
    sel.dataset.n = ms.length;
  }
  const p = sel.value,
    r = items.filter((i) => !p || i.tgl.startsWith(p)),
    n = r.length,
    c = (s) => r.filter((i) => i.st == s).length,
    h = r.filter((i) => i.jenis == "Hilang").length,
    t = n - h,
    sh = (v) =>
      n
        ? (Math.round((v / n) * 1000) / 10).toLocaleString("id-ID") +
          "% dari periode ini"
        : "-";
  const pct = n
    ? Math.round(((c("Dikembalikan") + c("Ditutup")) / n) * 1000) / 10
    : 0;
  $("#rStats").innerHTML =
    stat("Laporan Masuk", n, p ? bln(p) : "Semua periode") +
    stat("Barang Hilang", h, sh(h)) +
    stat("Barang Ditemukan", t, sh(t)) +
    stat(
      "Selesai",
      c("Dikembalikan") + c("Ditutup"),
      c("Dikembalikan") + " dikembalikan · " + c("Ditutup") + " ditutup",
    );
  $("#rChart").innerHTML = bars(ms);
  $("#rPct").textContent = pct.toLocaleString("id-ID") + "%";
  $("#rBar").style.width = pct + "%";
  $("#rLeg").innerHTML = STAT.map(
    (s) => `<p class="lg"><span>● ${s}</span><b>${c(s)}</b></p>`,
  ).join("");
  RK = LOK.map((l) => {
    const x = r.filter((i) => i.lok == l);
    return [
      l,
      x.filter((i) => i.jenis == "Hilang").length,
      x.filter((i) => i.jenis == "Ditemukan").length,
      x.filter((i) => i.st == "Dikembalikan").length,
      x.length,
    ];
  })
    .filter((a) => a[4])
    .sort((a, b) => b[4] - a[4]);
  $("#rLok").innerHTML =
    RK.map(
      (a) =>
        `<tr><td>${a[0]}</td><td>${a[1]}</td><td>${a[2]}</td><td>${a[3]}</td><td>${(Math.round((a[3] / a[4]) * 1000) / 10).toLocaleString("id-ID")}%</td></tr>`,
    ).join("") || '<tr><td colspan="5" class="muted">Belum ada data.</td></tr>';
}
/* ---- Routing & event ---- */
function route() {
  const h = (location.hash || "#beranda").slice(1),
    isD = h.startsWith("detail-"),
    isA = ADM.includes(h),
    pg = isD ? "detail" : h;
  if (h != "buat") EDIT = null;
  $("#public").hidden = isA;
  $("#admin").hidden = !isA;
  $$(".page").forEach((p) => p.classList.toggle("on", p.id == "p-" + pg));
  $$("[data-nav]").forEach((a) =>
    a.classList.toggle(
      "on",
      a.dataset.nav == pg ||
        (a.dataset.nav == "cari" && isD) ||
        (a.dataset.nav == "admin" && isA),
    ),
  );
  const F = {
    beranda: home,
    cari,
    buat: loadForm,
    dasbor,
    kelola,
    kategori: katPage,
    rekap,
  }[pg];
  if (F) F();
  if (isD) detail(h.slice(7));
  scrollTo(0, 0);
}
document.addEventListener("click", async (e) => {
  const j = e.target.closest("[data-jenis]");
  if (j)
    setTimeout(() => {
      $(`input[name=jenis][value=${j.dataset.jenis}]`).checked = true;
    });
  const t = e.target.closest(
    "[data-edit],[data-del],[data-ren],[data-delc],[data-klaim],[data-ok],[data-no]",
  );
  if (!t) return;
  const d = t.dataset;
  if (d.edit) {
    EDIT = items.find((i) => i.id == d.edit);
    go("buat");
  }
  if ("klaim" in d) {
    const f = $("#klaimForm");
    f.hidden = !f.hidden;
  }
  if (d.ok || d.no) {
    const i = items.find((x) => x.id == location.hash.slice(8));
    if (
      await run(
        () =>
          api("klaim", {
            m: "PUT",
            id: d.ok || d.no,
            body: { aksi: d.ok ? "setuju" : "tolak" },
          }),
        d.ok ? "Klaim disetujui, status menjadi Dikembalikan" : "Klaim ditolak",
      )
    ) {
      await run(loadAll);
      detail(i.id);
    }
  }
  if (d.del) {
    const i = items.find((x) => x.id == d.del);
    if (
      confirm("Hapus laporan " + kode(i) + " (" + i.nama + ")?") &&
      (await run(
        () => api("laporan", { m: "DELETE", id: i.id }),
        "Laporan dihapus",
      ))
    ) {
      await run(loadAll);
      go(SES.role == "admin" ? "kelola" : "cari");
    }
  }
  if (d.ren) {
    const o = CATS[d.ren],
      v = (prompt("Ubah nama kategori:", o) || "").trim();
    if (!v || v == o) return;
    if (
      await run(
        () => api("kategori", { m: "PUT", body: { lama: o, baru: v } }),
        "Kategori diubah",
      )
    ) {
      await run(loadAll);
      katPage();
    }
  }
  if (d.delc) {
    const c = CATS[d.delc];
    if (
      confirm('Hapus kategori "' + c + '"?') &&
      (await run(
        () => api("kategori", { m: "DELETE", body: { nama: c } }),
        "Kategori dihapus",
      ))
    ) {
      await run(loadAll);
      katPage();
    }
  }
});
document.addEventListener("submit", async (e) => {
  if (e.target.id != "klaimForm") return;
  e.preventDefault();
  const i = items.find((x) => x.id == e.target.dataset.id),
    bk = $("#kBukti"),
    nm = $("#kNim"),
    tl = $("#kTelp");
  const R = [
    [bk, bk.value.trim().length >= 15, "Bukti/keterangan minimal 15 karakter"],
    [nm, /^\d{8,12}$/.test(nm.value.trim()), "NIM harus 8-12 angka"],
    [
      tl,
      /^(\+62|62|0)8\d{8,11}$/.test(tl.value.replace(/[\s-]/g, "")),
      "Nomor telepon tidak valid",
    ],
  ];
  const bad = R.find((r) => !r[1]);
  R.forEach((r) => r[0].classList.toggle("bad", !r[1]));
  if (bad) {
    bad[0].focus();
    return toast(bad[2]);
  }
  if (
    !(await run(
      () =>
        api("klaim", {
          m: "POST",
          body: {
            laporan_id: i.id,
            nim: nm.value.trim(),
            telp: tl.value.trim(),
            bukti: bk.value.trim(),
          },
        }),
      "Klaim terkirim. Petugas akan memverifikasi.",
    ))
  )
    return;
  await run(loadAll);
  detail(i.id);
});
document.addEventListener("change", async (e) => {
  const id = e.target.dataset.st;
  if (!id) return;
  const i = items.find((x) => x.id == id);
  if (
    !(await run(
      () => api("status", { m: "PUT", id, body: { status: e.target.value } }),
      kode(i) + " → " + e.target.value,
    ))
  ) {
    e.target.value = i.st;
    return;
  }
  await run(loadAll);
  location.hash.startsWith("#detail") ? detail(+id) : kelola();
});
document.addEventListener("DOMContentLoaded", () => {
  opts($("#fl"), LOK, "Semua lokasi");
  opts($("#bl"), LOK);
  opts($("#fs"), STAT, "Semua status");
  opts($("#ks"), STAT, "Semua status");
  fillCats();
  setupForm();
  ["fq", "fk", "fl", "fj", "fs"].forEach((id) =>
    $("#" + id).addEventListener("input", cari),
  );
  ["kq", "ks", "aq"].forEach((id) =>
    $("#" + id).addEventListener("input", kelola),
  );
  $("#rPer").onchange = rekap;
  $("#heroSearch").onsubmit = (e) => {
    e.preventDefault();
    $("#fq").value = $("#heroQ").value;
    location.hash = "cari";
  };
  $("#catForm").onsubmit = async (e) => {
    e.preventDefault();
    const v = $("#catIn").value.trim();
    if (!v) return;
    if (
      await run(
        () => api("kategori", { m: "POST", body: { nama: v } }),
        "Kategori ditambahkan",
      )
    ) {
      e.target.reset();
      await run(loadAll);
      katPage();
    }
  };
  $("#unduh").onclick = () =>
    dl("laporan-titiktemu.csv", [
      [
        "Nomor",
        "Barang",
        "Kategori",
        "Jenis",
        "Lokasi",
        "Tanggal",
        "Pelapor",
        "Status",
      ],
      ...items.map((i) => [
        kode(i),
        i.nama,
        i.kat,
        i.jenis,
        i.lok,
        i.tgl,
        i.by,
        i.st,
      ]),
    ]);
  $("#unduhR").onclick = () =>
    dl("rekap-titiktemu.csv", [
      ["Periode", $("#rPer").selectedOptions[0].text],
      ["Lokasi", "Hilang", "Ditemukan", "Dikembalikan", "Total"],
      ...RK,
    ]);
  addEventListener("hashchange", route);
  boot();
});

/* ---- Autentikasi (server: PHP + MySQL, sesi lewat cookie) ---- */
let SES = null,
  ROLE = "user";
function showHint() {
  $("#hint").textContent =
    ROLE === "user"
      ? "Akun pengguna baru dibuat otomatis saat Anda masuk."
      : "";
  $("#loginSubtitle").textContent =
    ROLE === "user"
      ? "Masukkan email pribadi atau email kampus dan kata sandi Anda untuk langsung masuk ke TitikTemu."
      : "Masuk menggunakan email dan kata sandi akun Admin yang sudah terdaftar.";
}
function fillUser() {
  $("#gName").textContent = SES.nama.split(" ")[0];
  $(".user b").textContent = SES.nama;
  $(".user small").textContent = SES.role == "admin" ? "Petugas" : "Mahasiswa";
  $(".user .avatar").textContent = SES.nama
    .split(" ")
    .map((x) => x[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  $(".petugas b").textContent = SES.nama;
  $("[data-nav=admin]").hidden = SES.role != "admin";
}
async function boot() {
  try {
    SES = await api("me");
  } catch (e) {
    SES = null;
    toast(e.message);
  }
  if (SES) await run(loadAll);
  route();
}
const _r = route;
route = function () {
  const h = (location.hash || "#beranda").slice(1),
    auth = h == "masuk" || h == "daftar";
  $("#auth").hidden = !auth;
  if (!SES && !auth) {
    location.hash = "masuk";
    return;
  }
  if (SES && auth) {
    location.hash = SES.role == "admin" ? "dasbor" : "beranda";
    return;
  }
  if (SES && SES.role != "admin" && ADM.includes(h)) {
    location.hash = "beranda";
    return;
  }
  if (auth) {
    $("#public").hidden = $("#admin").hidden = true;
    $("#authMasuk").hidden = h != "masuk";
    $("#authDaftar").hidden = h != "daftar";
    $("#sw").innerHTML =
      h == "masuk"
        ? 'Belum punya akun? <a href="#daftar">Daftar</a>'
        : 'Sudah punya akun? <a href="#masuk">Masuk</a>';
    scrollTo(0, 0);
    return;
  }
  fillUser();
  _r();
};
document.addEventListener("DOMContentLoaded", () => {
  $$(".seg button").forEach(
    (b) =>
      (b.onclick = () => {
        ROLE = b.dataset.role;
        $$(".seg button").forEach((x) => x.classList.toggle("on", x == b));
        $("#aTitle").textContent =
          ROLE == "admin" ? "Masuk sebagai Admin" : "Masuk ke TitikTemu";
        showHint();
      }),
  );
  showHint();
  $$("[data-eye]").forEach(
    (b) =>
      (b.onclick = () => {
        const i = b.previousElementSibling;
        i.type = i.type == "password" ? "text" : "password";
      }),
  );
  $("#authMasuk").onsubmit = async (e) => {
    e.preventDefault();
    const u = await run(() =>
      api("login", {
        m: "POST",
        body: {
          email: $("#lEmail").value.trim(),
          password: $("#lPass").value,
          role: ROLE,
        },
      }),
    );
    if (u) {
      SES = u;
      await run(loadAll);
      go(u.role == "admin" ? "dasbor" : "beranda");
    }
  };
  $("#authDaftar").onsubmit = async (e) => {
    e.preventDefault();
    if ($("#rPass").value != $("#rPass2").value)
      return toast("Kata sandi tidak sama");
    if (
      await run(
        () =>
          api("register", {
            m: "POST",
            body: {
              nama: $("#rNama").value.trim(),
              email: $("#rEmail").value.trim(),
              password: $("#rPass").value,
            },
          }),
        "Akun berhasil dibuat, silakan masuk",
      )
    ) {
      e.target.reset();
      location.hash = "masuk";
    }
  };
  $("#google").onclick = () =>
    toast("Masuk dengan Google belum diaktifkan pada versi database ini");
  $("#lupa").onclick = (e) => {
    e.preventDefault();
    toast("Hubungi petugas kemahasiswaan untuk mereset kata sandi");
  };
  $$("#logout,#logoutA").forEach(
    (b) =>
      (b.onclick = async (e) => {
        e.preventDefault();
        await run(() => api("logout", { m: "POST" }));
        SES = null;
        items = [];
        go("masuk");
      }),
  );
});
