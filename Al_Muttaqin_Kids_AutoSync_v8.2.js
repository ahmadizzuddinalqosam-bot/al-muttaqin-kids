/**
 * ============================================================================
 * AL MUTTAQIN KIDS v8.1 (100% FULL DYNAMIC CMS) — SUPER-ADAPTIVE AUTO-SYNC ENGINE (MASTER PETA DRIVE)
 * ============================================================================
 * Dirancang agar TIDAK KAKU soal penamaan file!
 * Sistem otomatis mempelajari & mencocokkan nama file apa pun di Google Drive
 * (baik pakai kode resmi maupun bahasa sehari-hari seperti "tumbler_baru.png",
 * "tas_ransel_fix.webp", "sajadah_hijau.jpg", "cover_tajwid_ok.png", dll).
 *
 * CARA KERJA SUPER-ADAPTIVE v8.0:
 *   1. BACA MASTER PETA DRIVE (Pilar Kids | Tipe Gambar | Status Aktif).
 *   2. PENILAIAN CERDAS (Multi-Sinyal):
 *      - Membaca langsung judul di tab BUKU & MERCH + kamus sinonim bawaan.
 *      - Cocok kode (MAM-I-01, ke 2, MERCH_12, #09) ATAU cocok kata kunci
 *        nama produk/buku (mis. "ransel", "tumbler", "celengan", "fiqih", "iqro")
 *        + bonus konteks folder (Cover/Buku/Merch/Produk/Final).
 *   3. PRINSIP FILE TERBARU MENANG:
 *      - Di antara file yang cocok dengan suatu buku/produk, file dengan
 *        tanggal "Terakhir Diubah" PALING BARU otomatis dipilih sebagai final.
 *   4. AMAN JIKA BELUM ADA FILE FINAL:
 *      - Jika suatu produk/buku belum ada file barunya di Drive, gambar lama
 *        (bawaan web) TETAP DIPERTAHANKAN tanpa error.
 *   5. PAGAR PENGAMAN RINGAN:
 *      - Tetap mengabaikan file ARSIP_, TRASH, BENTANGAN/CETAK A4 lanskap,
 *        KOLASE/COLLAGE, POSTER, dan nama acak (Screenshot/Gemini_Generated_Image).
 *      - Kata seperti "revisi" atau "mockup" TIDAK diblokir lagi agar file
 *        seperti "revisi_final_tumbler.png" tetap tertangkap!
 *   6. IZIN PUBLIK OTOMATIS + AUDIT TRANSPARAN:
 *      - File terpilih otomatis dibuka izin Viewer publik agar anti-pecah di web.
 *      - Setiap keputusan dicatat di tab LOG_AUDIT beserta alasan kecocokannya.
 *      - Isi KUNCI_MANUAL = YA pada baris tertentu jika ingin mengunci manual.
 */

const MASTER_PETA_DEFAULT_QUERY = "Master Peta Google Drive";
const MASTER_PETA_TAB_HINT      = "MASTER PETA DRIVE";
const MAX_AUDIT_LOG_ROWS        = 400;

// Pagar pengaman ringan: hanya blokir arsip, kolase, bentangan cetak A4, poster, & nama acak sistem
const BANNED_FILENAME_REGEX = /(arsip_|_arsip|collage|kolase|katalog_|simulasi_|acuan_bentang|bentang|hero_banner|banner_|belakang|backcover|punggung|master_bingkai|master_sheet|master sheet|gemini_generated_image|^img_\d|^wa0|screenshot|screen_shot|poster|normal_a5|booklet_cetak|booklet_sidu|isi_buku|masterpiece)/i;
const BANNED_PATH_REGEX     = /(arsip|trash|sampah|cetak_bentangan|mentahan_gagal)/i;
const IMAGE_EXT_REGEX       = /\.(webp|png|jpg|jpeg|jfif)$/i;

// Kamus Sinonim Adaptif untuk 21 Buku (otomatis digabung dengan judul di tab BUKU)
const BOOK_SYNONYMS = {
  "01":       ["fiqih", "fikih", "ibadah praktis", "wudhu", "sholat", "shalat"],
  "02":       ["tajwid", "tajwid ceria", "makhraj", "baca tulis"],
  "03":       ["aqidah", "akidah", "tauhid", "rukun iman"],
  "04":       ["akhlaq", "akhlak", "adab mulia", "birrul walidain"],
  "05":       ["tarikh", "tarikh ceria", "25 nabi", "kisah nabi"],
  "06":       ["buku kerja", "anak shalih", "anak sholeh", "mutabaah", "mutaba'ah"],
  "07":       ["quran harian", "qur'an harian", "alquran harian"],
  "08":       ["doa dzikir", "doa & dzikir", "doa harian", "dzikir harian"],
  "09":       ["sirah", "sirah nabawi", "nabawi"],
  "10":       ["adab sehari", "adab harian"],
  "11":       ["cinta lingkungan", "lingkungan", "hemat air"],
  "12":       ["literasi", "literasi islam"],
  "13":       ["bahasa arab", "b. arab", "mufradat", "arab dasar"],
  "14":       ["matematika", "matematika islami", "hitung zakat"],
  "15":       ["sains", "ciptaan allah", "tafakkur"],
  "16":       ["seni", "kreativitas", "kaligrafi"],
  "17":       ["tik", "digital", "komputer", "teknologi"],
  "18":       ["proyek kebaikan", "gotong royong"],
  "IQRO 1-6": ["iqro", "iqra", "iqro eksklusif"],
  "IMLA 1-6": ["imla", "menulis arab", "dikte", "imla eksklusif"],
  "JUZ 30":   ["juz amma", "juz 'amma", "juzamma", "juz 30"]
};

// Kamus Sinonim Adaptif untuk 18 Merchandise (otomatis digabung dengan nama di tab MERCH)
const MERCH_SYNONYMS = {
  "01": ["ransel", "tas ransel", "backpack", "tas punggung", "tas sekolah"],
  "02": ["tote bag", "totebag", "tas kanvas", "kanvas mengaji", "tas ngaji"],
  "03": ["kotak pensil", "tempat pensil", "pencil case", "eva 3d"],
  "04": ["buku catatan", "jurnal", "notebook", "stiker a5"],
  "05": ["map kancing", "map peta", "folder kancing", "map plastik"],
  "06": ["tumbler", "botol minum", "sipper", "sedotan"],
  "07": ["kotak bekal", "lunch box", "lunchbox", "kotak makan", "tempat makan"],
  "08": ["tas bekal", "lunch bag", "lunchbag", "thermal"],
  "09": ["sajadah", "sejadah", "sajadah anak", "tas serut"],
  "10": ["sarung", "mukena", "sarung instan", "mukena anak"],
  "11": ["peci", "kopiah", "songkok"],
  "12": ["celengan", "sedekah subuh", "tabungan"],
  "13": ["flashcard", "flash card", "kartu pintar", "ring gantung"],
  "14": ["stiker", "sticker", "die cut", "die-cut", "bintang reward"],
  "15": ["gantungan kunci", "ganci", "keychain", "pin hijab", "akrilik"],
  "16": ["lanyard", "tali id", "kts", "kartu tanda santri"],
  "17": ["payung", "payung lipat", "doa hujan"],
  "18": ["medali", "syahadah", "map syahadah", "rub el hizb", "wisuda"]
};

// ============================================================================
// MENU TOOLBAR GOOGLE SHEETS
// ============================================================================
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Al Muttaqin Auto-Sync v8.0")
    .addItem("1. Jalankan Analisa Adaptif Master Peta Sekarang", "analyzeAndSyncFromMasterPeta")
    .addItem("2. Aktifkan Auto-Sync Otomatis (Tiap 1 Jam)", "setupHourlyMasterPetaTrigger")
    .addItem("3. Hentikan Jadwal Otomatis", "removeAllSyncTriggers")
    .addSeparator()
    .addItem("4. Atur / Ganti URL Master Peta Drive", "promptSetMasterPetaUrl")
    .addItem("5. Cek Status & Diagnosa Koneksi", "showSyncDiagnostics")
    .addSeparator()
    .addItem("6. Update Nama Abi Zainal Arifin & Umi Kasih Nusyaibah di 3 Game (Drive)", "updateAbiUmiInAll3Games")
    .addSeparator()
    .addItem("🎵 Sinkronkan Folder Lagu & Poster Lirik (Auto-Publik)", "syncLaguDanPosterFromDrive")
    .addToUi();
}

// ============================================================================
// BAGIAN A: WEB APP JSON API v8.0 (doGet)
// ============================================================================
function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const props = PropertiesService.getScriptProperties();
    const payload = {
      ok: true,
      version: "8.2",
      updatedAt: new Date().toISOString(),
      syncMeta: {
        lastDriveSync: props.getProperty("LAST_DRIVE_SYNC_ISO") || "",
        lastDriveSummary: props.getProperty("LAST_DRIVE_SYNC_SUMMARY") || "",
        masterPetaConnected: !!props.getProperty("MASTER_PETA_ID")
      },
      games:    readTabAsObjects_(ss, "GAMES"),
      books:    readTabAsObjects_(ss, "BUKU"),
      merch:    readTabAsObjects_(ss, "MERCH"),
      kpi:      readTabAsObjects_(ss, "KAS_KPI"),
      shorts:   readTabAsObjects_(ss, "SHORTS"),
      profil:   readTabAsObjects_(ss, "PROFIL_WEB"),
      karakter: readTabAsObjects_(ss, "KARAKTER"),
      lokasi:   readTabAsObjects_(ss, "LOKASI"),
      asatidz:  readTabAsObjects_(ss, "ASATIDZ"),
      jariyah:  readTabAsObjects_(ss, "JARIYAH"),
      pilar:     readTabAsObjects_(ss, "PILAR"),
      laguLirik: readTabAsObjects_(ss, "LAGU_LIRIK")
    };
    return ContentService
      .createTextOutput(JSON.stringify(payload))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, version: "8.2", error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function readTabAsObjects_(ss, sheetName) {
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) return [];
  const values = sheet.getDataRange().getDisplayValues();
  if (values.length < 2) return [];
  const headers = values[0].map(h => String(h).trim());
  const rows = [];
  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    if (row.every(cell => String(cell).trim() === "")) continue;
    const obj = {};
    headers.forEach((h, idx) => {
      if (h) obj[h] = String(row[idx] || "").trim();
    });
    if (obj.AKTIF && ["TIDAK", "FALSE", "0", "NO"].indexOf(obj.AKTIF.toUpperCase()) !== -1) {
      continue;
    }
    rows.push(obj);
  }
  return rows;
}

// ============================================================================
// BAGIAN B: MESIN ANALISA SUPER-ADAPTIF DARI MASTER PETA DRIVE
// ============================================================================
function analyzeAndSyncFromMasterPeta() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const props = PropertiesService.getScriptProperties();

  const masterId = resolveMasterPetaId_(props);
  if (!masterId) {
    const msg = "File 'Master Peta Google Drive' belum ditemukan otomatis. Klik menu 'Al Muttaqin Auto-Sync v8.0' -> '4. Atur / Ganti URL Master Peta Drive'.";
    safeAlert_(msg);
    throw new Error(msg);
  }

  const masterSs = SpreadsheetApp.openById(masterId);
  const masterSheet = findMasterPetaTab_(masterSs);
  if (!masterSheet) {
    throw new Error("Tab 'MASTER PETA DRIVE' tidak ditemukan pada spreadsheet sumber.");
  }

  const range = masterSheet.getDataRange();
  const rawValues = range.getValues();
  const dispValues = range.getDisplayValues();
  const richValues = range.getRichTextValues();
  if (dispValues.length < 2) {
    safeAlert_("Tab Master Peta masih kosong.");
    return;
  }

  const col = detectMasterPetaColumns_(dispValues[0]);
  if (col.name === -1) {
    throw new Error("Kolom nama file/dokumen tidak ditemukan di tab Master Peta.");
  }

  // 1. Kumpulkan seluruh gambar aktif Pilar Kids yang lolos pagar pengaman ringan
  const allImages = [];
  let scannedKidsImages = 0;
  let skippedBanned     = 0;

  for (let r = 1; r < dispValues.length; r++) {
    const rowDisp = dispValues[r];
    const rowRaw  = rawValues[r];
    const rowRich = richValues[r];

    const pilar  = col.pilar  !== -1 ? String(rowDisp[col.pilar]  || "").trim() : "";
    const tipe   = col.tipe   !== -1 ? String(rowDisp[col.tipe]   || "").trim() : "";
    const name   = String(rowDisp[col.name] || "").trim();
    const path   = col.path   !== -1 ? String(rowDisp[col.path]   || "").trim() : "";
    const status = col.status !== -1 ? String(rowDisp[col.status] || "").trim() : "Aktif";

    if (!name) continue;

    const isKids = /kids/i.test(pilar) || /al[\s_-]*muttaqin[\s_-]*kids/i.test(path);
    if (!isKids) continue;

    if (status && /arsip|trash|sampah|hapus|nonaktif/i.test(status)) continue;

    const isSerialBookFolder = /serial\s*book/i.test(path);
    const isPdfCover = isSerialBookFolder && /^cover_/i.test(name) && /\.pdf$/i.test(name) && !/arsip_|buku\s*tulis/i.test(name);
    const isImage = /gambar|image|foto|png|jpg|webp|jfif/i.test(tipe) || IMAGE_EXT_REGEX.test(name) || isPdfCover;
    if (!isImage) continue;

    scannedKidsImages++;

    if (BANNED_FILENAME_REGEX.test(name) || BANNED_PATH_REGEX.test(path)) {
      skippedBanned++;
      continue;
    }

    const url = extractRowUrl_(rowDisp, rowRich, col);
    const fileId = extractDriveFileId_(url);
    if (!fileId) continue;

    const modDateObj = col.updated !== -1 ? parseFlexibleDate_(rowRaw[col.updated], rowDisp[col.updated]) : new Date(0);
    const modMs = modDateObj ? modDateObj.getTime() : 0;
    const modDisp = col.updated !== -1 ? String(rowDisp[col.updated] || "") : "";
    const isFinalHint = /(_final|final_|_web|web_|_v7|_v8|_fix|fix_|_ok|ok_)/i.test(name) ? 1 : 0;

    allImages.push({
      name: name,
      nameNorm: normalizeText_(name),
      path: path,
      pathNorm: normalizeText_(path),
      fileId: fileId,
      driveUrl: "https://drive.google.com/file/d/" + fileId + "/view",
      modMs: modMs,
      modDisp: modDisp,
      isSerialBookFinal: isSerialBookFolder && !/master/i.test(name),
      isFinalHint: isFinalHint,
      isWebp: /\.webp$/i.test(name) ? 1 : 0
    });
  }

  // 2. Jalankan pencocokan adaptif untuk BUKU dan MERCH
  const auditLogs = [];
  const bookStats  = syncBooksAdaptive_(ss, allImages, auditLogs);
  const merchStats = syncMerchAdaptive_(ss, allImages, auditLogs);

  // Juga pastikan setiap link gambar Google Drive yang ditempel di PROFIL_WEB / KARAKTER / LOKASI terbuka publik
  ensurePublicLinksInTabs_(ss, ["PROFIL_WEB", "KARAKTER", "LOKASI", "GAMES"]);

  if (auditLogs.length > 0) {
    writeAuditLogs_(ss, auditLogs);
  }

  const nowIso = new Date().toISOString();
  const summary =
    "Scan " + scannedKidsImages + " gambar Kids (" + skippedBanned + " arsip/poster/bentangan dilewati) | " +
    "Buku diperbarui: " + bookStats.updated + " (tetap/sama: " + bookStats.unchanged + ", terkunci: " + bookStats.locked + ") | " +
    "Merch diperbarui: " + merchStats.updated + ", produk baru: " + merchStats.added + " (tetap/sama: " + merchStats.unchanged + ", terkunci: " + merchStats.locked + ").";

  props.setProperty("LAST_DRIVE_SYNC_ISO", nowIso);
  props.setProperty("LAST_DRIVE_SYNC_SUMMARY", summary);
  Logger.log(summary);

  safeAlert_(
    "Analisa Super-Adaptif Master Peta Selesai (v8.0)!\n\n" +
    "- Total gambar Pilar Kids dipindai: " + scannedKidsImages + "\n" +
    "- Arsip / bentangan A4 / poster dilewati: " + skippedBanned + "\n" +
    "- Sampul Buku diperbarui: " + bookStats.updated + " (tetap pakai gambar ada: " + bookStats.unchanged + ")\n" +
    "- Foto Merch diperbarui: " + merchStats.updated + " | Produk baru (#19+): " + merchStats.added + "\n\n" +
    "Cek rincian alasan kecocokan di tab 'LOG_AUDIT'. Jika ada 1 item ingin ditahan, isi KUNCI_MANUAL = YA."
  );
}

// ============================================================================
// PENCOCOKAN ADAPTIF TAB BUKU (KODE + JUDUL + SINONIM + FILE TERBARU MENANG)
// ============================================================================
function syncBooksAdaptive_(ss, allImages, auditLogs) {
  const sheet = ss.getSheetByName("BUKU");
  const stats = { updated: 0, unchanged: 0, locked: 0 };
  if (!sheet) return stats;

  const colMap = ensureAuditColumns_(sheet, ["KUNCI_MANUAL", "SUMBER_SYNC", "STATUS_VISUAL"]);
  const data = sheet.getDataRange().getDisplayValues();
  const noIdx = colMap["NO"];
  const titleIdx = colMap["JUDUL"];
  const imgIdx = colMap["GAMBAR_COVER"];
  const lockIdx = colMap["KUNCI_MANUAL"];
  const srcIdx = colMap["SUMBER_SYNC"];
  const visIdx = colMap["STATUS_VISUAL"];

  if (noIdx === undefined || imgIdx === undefined) return stats;

  for (let r = 1; r < data.length; r++) {
    const rawCode = String(data[r][noIdx] || "").trim().toUpperCase();
    if (!rawCode) continue;
    const code = /^\d{1,2}$/.test(rawCode) ? pad2_(parseInt(rawCode, 10)) : rawCode;
    const title = titleIdx !== undefined ? String(data[r][titleIdx] || "").trim() : "";

    const best = findBestBookImage_(code, title, allImages);
    if (!best) {
      stats.unchanged++;
      continue; // Belum ada file baru di Drive -> pertahankan gambar yang sudah ada
    }

    const locked = /^(YA|TRUE|1|YES)$/i.test(String(data[r][lockIdx] || "").trim());
    if (locked) {
      stats.locked++;
      auditLogs.push([new Date(), "BUKU", /^\d+$/.test(code) ? "'" + code : code, best.img.name, best.img.modDisp, "DIKUNCI_MANUAL", "-", best.img.driveUrl, best.reason]);
      continue;
    }

    const visStatus = best.img.isSerialBookFinal ? "FINAL" : "ILUSTRASI";
    const currentImg = String(data[r][imgIdx] || "").trim();
    const currentId = extractDriveFileId_(currentImg);
    if (currentId && currentId === best.img.fileId) {
      ensurePublicViewerAccess_(best.img.fileId);
      if (visIdx !== undefined && String(data[r][visIdx] || "").trim().toUpperCase() !== visStatus) {
        sheet.getRange(r + 1, visIdx + 1).setValue(visStatus);
      }
      stats.unchanged++;
      continue;
    }

    const permStatus = ensurePublicViewerAccess_(best.img.fileId);
    sheet.getRange(r + 1, imgIdx + 1).setValue(best.img.driveUrl);
    sheet.getRange(r + 1, srcIdx + 1).setValue("AUTO_v8.0 (" + best.img.name + ")");
    if (visIdx !== undefined) sheet.getRange(r + 1, visIdx + 1).setValue(visStatus);
    stats.updated++;

    auditLogs.push([new Date(), "BUKU", /^\d+$/.test(code) ? "'" + code : code, best.img.name, best.img.modDisp, "COVER_DIPERBARUI", permStatus, best.img.driveUrl, best.reason]);
  }
  return stats;
}

function findBestBookImage_(code, title, allImages) {
  const keywords = buildKeywords_(title, BOOK_SYNONYMS[code] || []);
  const num = /^\d{1,2}$/.test(code) ? parseInt(code, 10) : null;
  let best = null;

  for (let i = 0; i < allImages.length; i++) {
    const img = allImages[i];
    // Hindari file yang jelas-jelas milik merchandise / karakter / lokasi
    if (/(merch|produk|starterkit|chr_|loc0|world_map|storyboard|mam[\s_-]*ii|jenjang\s*ii|wustha|ulya)/i.test(img.name + " " + img.path)) continue;

    let score = 0;
    const reasons = [];

    // 1. Cek kecocokan kode eksak (MAM-I-01, MAMI01, COVER_01, Buku ke 2, IQRO, IMLA, JUZ AMMA)
    if (num !== null) {
      const n2 = pad2_(num);
      const codeRegex = new RegExp("(?:mam[\\s_-]*(?:i{1,3}|[123])?[\\s_-]*0?" + num + "|mami0?" + num + "|(?:cov|cover|sampul|buku)[\\s_-]*(?:ke[\\s_-]*)?0?" + num + ")(?=$|[^0-9])", "i");
      if (codeRegex.test(img.name)) {
        score += 100;
        reasons.push("Kode Buku #" + n2);
      }
    } else {
      if (code === "IQRO 1-6" && /iqro|iqra/i.test(img.name)) { score += 100; reasons.push("Kode IQRO"); }
      if (code === "IMLA 1-6" && /imla/i.test(img.name)) { score += 100; reasons.push("Kode IMLA"); }
      if (code === "JUZ 30" && /juz[\s_-]*amma|juzamma|juz[\s_-]*30/i.test(img.name)) { score += 100; reasons.push("Kode JUZ 30"); }
    }

    // 2. Cek kecocokan kata kunci / sinonim judul (adaptif untuk nama file bebas!)
    const kwHits = matchKeywords_(img.nameNorm, keywords);
    if (kwHits.length > 0) {
      score += Math.min(90, kwHits.length * 45);
      reasons.push("Kata: " + kwHits.join(", "));
    }

    // 3. Bonus konteks folder cover/sampul/buku
    if (score > 0 && /(cover|cov|sampul|buku|modul|eksklusif)/i.test(img.nameNorm + " " + img.pathNorm)) {
      score += 20;
    }

    // Ambang batas minimum: harus cocok kode (100) atau minimal 1 kata kunci + konteks buku (>=65)
    if (score < 65) continue;

    // Prioritas Utama: Cover Final asli di folder 'Al Muttaqin Kids Serial Book Education' selalu mengungguli ilustrasi V6;
    // file sampul depan tunggal ("Depan, Fix") diberi bonus agar mengalahkan file bentangan A4/PDF.
    const isFrontSingle = /depan[\s,_-]*fix|front/i.test(img.name) && !/pdf/i.test(img.name);
    if (img.isSerialBookFinal) {
      score += isFrontSingle ? 260 : 200;
      reasons.unshift(isFrontSingle ? "Cover Depan Final Serial Book" : "Cover Final Serial Book");
    }
    const candBeatsBest = !best ||
      (img.isSerialBookFinal && !best.img.isSerialBookFinal) ||
      (img.isSerialBookFinal && best.img.isSerialBookFinal && isFrontSingle && !best.isFrontSingle) ||
      (img.isSerialBookFinal === best.img.isSerialBookFinal && isFrontSingle === best.isFrontSingle && isBetterCandidate_(img, score, best.img, best.score));
    if (candBeatsBest) {
      best = { img: img, score: score, isFrontSingle: isFrontSingle, reason: reasons.join(" | ") + " (Skor " + score + ")" };
    }
  }
  return best;
}

// ============================================================================
// PENCOCOKAN ADAPTIF TAB MERCH (KODE + NAMA PRODUK + SINONIM + AUTO #19+)
// ============================================================================
function syncMerchAdaptive_(ss, allImages, auditLogs) {
  const sheet = ss.getSheetByName("MERCH");
  const stats = { updated: 0, added: 0, unchanged: 0, locked: 0 };
  if (!sheet) return stats;

  const colMap = ensureAuditColumns_(sheet, ["KUNCI_MANUAL", "SUMBER_SYNC", "STATUS_VISUAL"]);
  const data = sheet.getDataRange().getDisplayValues();
  const noIdx = colMap["NO"];
  const nameIdx = colMap["NAMA_PRODUK"];
  const imgIdx = colMap["GAMBAR"];
  const lockIdx = colMap["KUNCI_MANUAL"];
  const srcIdx = colMap["SUMBER_SYNC"];
  const visIdx = colMap["STATUS_VISUAL"];

  if (noIdx === undefined || imgIdx === undefined) return stats;

  const existingNos = {};
  const matchedFileIds = {};

  // 1. Cocokkan & perbarui produk yang sudah ada di tab MERCH (#01..#18+)
  for (let r = 1; r < data.length; r++) {
    const rawNo = String(data[r][noIdx] || "").trim();
    if (!rawNo) continue;
    const code = /^\d+$/.test(rawNo) ? pad2_(parseInt(rawNo, 10)) : rawNo.toUpperCase();
    existingNos[code] = true;
    const prodName = nameIdx !== undefined ? String(data[r][nameIdx] || "").trim() : "";

    const best = findBestMerchImage_(code, prodName, allImages);
    if (!best) {
      stats.unchanged++;
      continue; // Belum ada file final di Drive -> tetap pakai gambar yang ada
    }

    matchedFileIds[best.img.fileId] = true;

    const locked = /^(YA|TRUE|1|YES)$/i.test(String(data[r][lockIdx] || "").trim());
    if (locked) {
      stats.locked++;
      auditLogs.push([new Date(), "MERCH", "#" + code, best.img.name, best.img.modDisp, "DIKUNCI_MANUAL", "-", best.img.driveUrl, best.reason]);
      continue;
    }

    const isRealMerchFinal = /(_final|final_|foto_asli|real_)/i.test(best.img.name) && !/_v6\./i.test(best.img.name);
    const merchVis = isRealMerchFinal ? "FINAL" : "ILUSTRASI";
    const currentImg = String(data[r][imgIdx] || "").trim();
    const currentId = extractDriveFileId_(currentImg);
    if (currentId && currentId === best.img.fileId) {
      ensurePublicViewerAccess_(best.img.fileId);
      if (visIdx !== undefined && !String(data[r][visIdx] || "").trim()) {
        sheet.getRange(r + 1, visIdx + 1).setValue(merchVis);
      }
      stats.unchanged++;
      continue;
    }

    const permStatus = ensurePublicViewerAccess_(best.img.fileId);
    sheet.getRange(r + 1, imgIdx + 1).setValue(best.img.driveUrl);
    sheet.getRange(r + 1, srcIdx + 1).setValue("AUTO_v8.0 (" + best.img.name + ")");
    if (visIdx !== undefined) sheet.getRange(r + 1, visIdx + 1).setValue(merchVis);
    stats.updated++;

    auditLogs.push([new Date(), "MERCH", "#" + code, best.img.name, best.img.modDisp, "FOTO_DIPERBARUI", permStatus, best.img.driveUrl, best.reason]);
  }

  // 2. Auto-Deteksi Produk Baru (#19..#99) dari nama file bernomor di folder Merch/Produk
  const newProducts = {};
  for (let i = 0; i < allImages.length; i++) {
    const img = allImages[i];
    if (matchedFileIds[img.fileId]) continue;
    if (/starterkit|starter_kit|banner|header/i.test(img.name)) continue;
    if (!/(merch|produk|souvenir)/i.test(img.nameNorm + " " + img.pathNorm)) continue;

    const m = img.name.match(/(?:merch|produk|item)[\s_-]*#?(\d{1,2})(?=$|[^0-9])/i);
    if (!m) continue;
    const num = parseInt(m[1], 10);
    if (num < 19 || num > 99) continue;
    const code = pad2_(num);
    if (existingNos[code]) continue;

    if (!newProducts[code] || img.modMs > newProducts[code].modMs) {
      newProducts[code] = img;
    }
  }

  const headerCount = sheet.getLastColumn();
  Object.keys(newProducts).sort().forEach(code => {
    const img = newProducts[code];
    const permStatus = ensurePublicViewerAccess_(img.fileId);
    const niceName = prettifyProductName_(img.name, code);

    const newRow = new Array(headerCount).fill("");
    if (colMap["NO"] !== undefined) newRow[colMap["NO"]] = code;
    if (colMap["KLASTER"] !== undefined) newRow[colMap["KLASTER"]] = "K4";
    if (colMap["NAMA_KLASTER"] !== undefined) newRow[colMap["NAMA_KLASTER"]] = "Produk Terbaru";
    if (colMap["NAMA_PRODUK"] !== undefined) newRow[colMap["NAMA_PRODUK"]] = niceName;
    if (colMap["SPESIFIKASI"] !== undefined) newRow[colMap["SPESIFIKASI"]] = "Produk terbaru Al Muttaqin Kids (otomatis ditambahkan dari Master Peta Drive — lengkapi detail saat audit).";
    if (colMap["GAMBAR"] !== undefined) newRow[colMap["GAMBAR"]] = img.driveUrl;
    if (colMap["AKTIF"] !== undefined) newRow[colMap["AKTIF"]] = "YA";
    if (colMap["KUNCI_MANUAL"] !== undefined) newRow[colMap["KUNCI_MANUAL"]] = "TIDAK";
    if (colMap["SUMBER_SYNC"] !== undefined) newRow[colMap["SUMBER_SYNC"]] = "AUTO_BARU_v8.0 (" + img.name + ")";

    sheet.appendRow(newRow);
    stats.added++;
    auditLogs.push([new Date(), "MERCH", "#" + code, img.name, img.modDisp, "PRODUK_BARU_DITAMBAHKAN", permStatus, img.driveUrl, "Produk baru #" + code + " terdeteksi otomatis"]);
  });

  return stats;
}

function findBestMerchImage_(code, prodName, allImages) {
  const keywords = buildKeywords_(prodName, MERCH_SYNONYMS[code] || []);
  const num = /^\d{1,2}$/.test(code) ? parseInt(code, 10) : null;
  let best = null;

  for (let i = 0; i < allImages.length; i++) {
    const img = allImages[i];
    // Hindari sampul buku, karakter mentah, lokasi peta, dan banner starterkit
    if (/(cov_|cover_|sampul|starterkit|starter_kit|chr_|loc0|world_map|storyboard)/i.test(img.name)) continue;

    let score = 0;
    const reasons = [];

    // 1. Cek kecocokan kode produk (MERCH_01, Produk 06, Item_12)
    if (num !== null) {
      const codeRegex = new RegExp("(?:merch|produk|item)[\\s_-]*#?0?" + num + "(?=$|[^0-9])", "i");
      if (codeRegex.test(img.name)) {
        score += 100;
        reasons.push("Kode Merch #" + pad2_(num));
      }
    }

    // 2. Cek kecocokan kata kunci / sinonim nama produk (super adaptif!)
    const kwHits = matchKeywords_(img.nameNorm, keywords);
    if (kwHits.length > 0) {
      score += Math.min(90, kwHits.length * 45);
      reasons.push("Kata: " + kwHits.join(", "));
    }

    // 3. Bonus konteks folder merch/produk/souvenir
    if (score > 0 && /(merch|produk|souvenir|katalog)/i.test(img.nameNorm + " " + img.pathNorm)) {
      score += 20;
    }

    // Ambang batas minimum: kode eksak (100) atau minimal 1 kata kunci produk (>=45)
    if (score < 45) continue;

    if (!best || isBetterCandidate_(img, score, best.img, best.score)) {
      best = { img: img, score: score, reason: reasons.join(" | ") + " (Skor " + score + ")" };
    }
  }
  return best;
}

// Prinsip Pemenang: File dengan tanggal Terakhir Diubah PALING BARU selalu menang!
// Jika tanggal sama (selisih < 1 menit), utamakan skor kecocokan lebih tinggi, lalu _FINAL/.webp.
function isBetterCandidate_(candImg, candScore, bestImg, bestScore) {
  const diffMs = candImg.modMs - bestImg.modMs;
  if (Math.abs(diffMs) > 60000) {
    return diffMs > 0;
  }
  if (candScore !== bestScore) return candScore > bestScore;
  if (candImg.isFinalHint !== bestImg.isFinalHint) return candImg.isFinalHint > bestImg.isFinalHint;
  return candImg.isWebp > bestImg.isWebp;
}

// ============================================================================
// UTILITAS KATA KUNCI, DRIVE, URL, TANGGAL, AUDIT LOG & TRIGGER
// ============================================================================
function normalizeText_(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function buildKeywords_(title, synonyms) {
  const stopWords = { "dan":1, "untuk":1, "anak":1, "santri":1, "al":1, "muttaqin":1, "kids":1, "paket":1, "seri":1, "eksklusif":1, "buku":1, "tas":1, "map":1, "kotak":1, "3d":1, "a5":1, "iso":1, "ceria":1, "dasar":1, "praktis":1, "mulia":1, "islam":1, "islami":1 };
  const set = {};
  (synonyms || []).forEach(k => {
    const n = normalizeText_(k);
    if (n.length >= 3) set[n] = true;
  });
  normalizeText_(title).split(" ").forEach(w => {
    if (w.length >= 4 && !stopWords[w]) set[w] = true;
  });
  return Object.keys(set);
}

function matchKeywords_(haystackNorm, keywords) {
  const hits = [];
  const padded = " " + haystackNorm + " ";
  for (let i = 0; i < keywords.length; i++) {
    const kw = keywords[i];
    if (padded.indexOf(" " + kw + " ") !== -1 || (kw.length >= 5 && haystackNorm.indexOf(kw) !== -1)) {
      hits.push(kw);
    }
  }
  return hits;
}

function resolveMasterPetaId_(props) {
  const saved = props.getProperty("MASTER_PETA_ID");
  if (saved) {
    try { SpreadsheetApp.openById(saved); return saved; } catch (e) {}
  }
  const queries = [
    "title contains '" + MASTER_PETA_DEFAULT_QUERY + "' and mimeType = 'application/vnd.google-apps.spreadsheet' and trashed = false",
    "title contains 'Master Peta' and mimeType = 'application/vnd.google-apps.spreadsheet' and trashed = false"
  ];
  for (let i = 0; i < queries.length; i++) {
    const it = DriveApp.searchFiles(queries[i]);
    if (it.hasNext()) {
      const f = it.next();
      props.setProperty("MASTER_PETA_ID", f.getId());
      return f.getId();
    }
  }
  return null;
}

function findMasterPetaTab_(masterSs) {
  const exact = masterSs.getSheetByName(MASTER_PETA_TAB_HINT);
  if (exact) return exact;
  const sheets = masterSs.getSheets();
  for (let i = 0; i < sheets.length; i++) {
    if (/master\s*peta/i.test(sheets[i].getName())) return sheets[i];
  }
  return sheets.length > 0 ? sheets[0] : null;
}

function detectMasterPetaColumns_(headerRow) {
  const col = { pilar: -1, tipe: -1, name: -1, path: -1, status: -1, updated: -1, url: -1 };
  headerRow.forEach((h, i) => {
    const s = String(h || "").trim();
    if (col.pilar === -1 && /pilar/i.test(s)) col.pilar = i;
    else if (col.tipe === -1 && /^(tipe|jenis)/i.test(s)) col.tipe = i;
    else if (col.name === -1 && /nama\s*folder|nama\s*dokumen|nama\s*file|^nama$/i.test(s)) col.name = i;
    else if (col.path === -1 && /jalur|path|lokasi/i.test(s)) col.path = i;
    else if (col.status === -1 && /status/i.test(s)) col.status = i;
    else if (col.updated === -1 && /terakhir\s*diubah|diubah|updated|modified|tanggal/i.test(s)) col.updated = i;
    else if (col.url === -1 && /url\s*asli|^url$|link/i.test(s)) col.url = i;
  });
  return col;
}

function extractRowUrl_(rowDisp, rowRich, col) {
  if (col.url !== -1) {
    const rt = rowRich[col.url];
    if (rt && rt.getLinkUrl && rt.getLinkUrl()) return rt.getLinkUrl();
    const txt = String(rowDisp[col.url] || "").trim();
    if (/^https?:\/\//i.test(txt)) return txt;
  }
  if (col.name !== -1) {
    const rtName = rowRich[col.name];
    if (rtName && rtName.getLinkUrl && rtName.getLinkUrl()) return rtName.getLinkUrl();
  }
  for (let i = 0; i < rowDisp.length; i++) {
    const rt = rowRich[i];
    if (rt && rt.getLinkUrl && /drive\.google\.com/i.test(rt.getLinkUrl())) return rt.getLinkUrl();
    if (/drive\.google\.com/i.test(String(rowDisp[i] || ""))) return String(rowDisp[i]).trim();
  }
  return "";
}

function extractDriveFileId_(url) {
  const s = String(url || "").trim();
  if (!s) return "";
  let m = s.match(/\/file\/d\/([a-zA-Z0-9_-]{15,})/);
  if (m) return m[1];
  m = s.match(/\/d\/([a-zA-Z0-9_-]{15,})/);
  if (m) return m[1];
  m = s.match(/[?&]id=([a-zA-Z0-9_-]{15,})/);
  return m ? m[1] : "";
}

function ensurePublicViewerAccess_(fileId) {
  try {
    const file = DriveApp.getFileById(fileId);
    const access = file.getSharingAccess();
    if (access === DriveApp.Access.ANYONE_WITH_LINK || access === DriveApp.Access.ANYONE) return "SUDAH_PUBLIK";
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return "DIBUKA_PUBLIK";
  } catch (err) {
    return "PERLU_CEK_IZIN (" + String(err).slice(0, 50) + ")";
  }
}

function ensureAuditColumns_(sheet, neededHeaders) {
  const lastCol = Math.max(1, sheet.getLastColumn());
  const headers = sheet.getRange(1, 1, 1, lastCol).getDisplayValues()[0].map(h => String(h).trim());
  const map = {};
  headers.forEach((h, i) => { if (h) map[h] = i; });
  neededHeaders.forEach(name => {
    if (map[name] === undefined) {
      const nextCol = sheet.getLastColumn() + 1;
      const cell = sheet.getRange(1, nextCol);
      cell.setValue(name);
      cell.setBackground("#125A3E").setFontColor("#FFFFFF").setFontWeight("bold");
      map[name] = nextCol - 1;
    }
  });
  return map;
}

function writeAuditLogs_(ss, newRows) {
  let logSheet = ss.getSheetByName("LOG_AUDIT");
  if (!logSheet) {
    logSheet = ss.insertSheet("LOG_AUDIT");
    const hdr = ["WAKTU_AUDIT", "KATEGORI", "KODE_ITEM", "NAMA_FILE_TERPILIH", "TGL_FILE_DRIVE", "STATUS_AKSI", "IZIN_PUBLIK", "URL_DRIVE", "ALASAN_COCOK"];
    logSheet.appendRow(hdr);
    logSheet.getRange(1, 1, 1, hdr.length).setBackground("#125A3E").setFontColor("#FFFFFF").setFontWeight("bold");
    logSheet.setFrozenRows(1);
  }
  logSheet.insertRowsBefore(2, newRows.length);
  logSheet.getRange(2, 1, newRows.length, newRows[0].length).setValues(newRows);
  const totalRows = logSheet.getLastRow();
  if (totalRows > MAX_AUDIT_LOG_ROWS + 1) {
    logSheet.deleteRows(MAX_AUDIT_LOG_ROWS + 2, totalRows - (MAX_AUDIT_LOG_ROWS + 1));
  }
}

function parseFlexibleDate_(rawVal, dispVal) {
  if (rawVal instanceof Date && !isNaN(rawVal.getTime())) return rawVal;
  const s = String(dispVal || rawVal || "").trim();
  if (!s) return new Date(0);
  const dmy = s.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);
  if (dmy) return new Date(Number(dmy[3]), Number(dmy[2]) - 1, Number(dmy[1]), Number(dmy[4] || 0), Number(dmy[5] || 0));
  const parsed = new Date(s);
  return isNaN(parsed.getTime()) ? new Date(0) : parsed;
}

function prettifyProductName_(fileName, code) {
  let clean = String(fileName || "")
    .replace(/\.[a-z0-9]+$/i, "")
    .replace(/MAM[\s_-]*MERCH[\s_-]*\d{1,2}[\s_-]*/i, "")
    .replace(/(FINAL|WEB|V\d+|HD|3D)/ig, "")
    .replace(/[_-]+/g, " ")
    .trim();
  if (!clean) return "Merchandise Al Muttaqin #" + code;
  return clean.replace(/\b\w/g, c => c.toUpperCase());
}

function pad2_(n) { return (n < 10 ? "0" : "") + n; }

function promptSetMasterPetaUrl() {
  const ui = SpreadsheetApp.getUi();
  const res = ui.prompt("Atur Sumber Master Peta Google Drive", "Tempel URL lengkap (atau ID) spreadsheet 'Master Peta Google Drive':", ui.ButtonSet.OK_CANCEL);
  if (res.getSelectedButton() !== ui.Button.OK) return;
  const input = res.getResponseText().trim();
  const id = extractDriveFileId_(input) || input;
  try {
    const testSs = SpreadsheetApp.openById(id);
    PropertiesService.getScriptProperties().setProperty("MASTER_PETA_ID", id);
    ui.alert("Berhasil terhubung ke:\n" + testSs.getName() + "\n\nSilakan jalankan '1. Jalankan Analisa Adaptif Master Peta Sekarang'.");
  } catch (err) {
    ui.alert("Gagal membuka spreadsheet tersebut. Error: " + err);
  }
}

function showSyncDiagnostics() {
  const props = PropertiesService.getScriptProperties();
  const masterId = props.getProperty("MASTER_PETA_ID");
  const lastIso = props.getProperty("LAST_DRIVE_SYNC_ISO") || "Belum pernah dijalankan";
  const summary = props.getProperty("LAST_DRIVE_SYNC_SUMMARY") || "-";
  const triggers = ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === "analyzeAndSyncFromMasterPeta").length;
  let masterName = "Belum terhubung (akan dicari otomatis saat sync)";
  if (masterId) {
    try { masterName = SpreadsheetApp.openById(masterId).getName(); } catch (e) { masterName = "ID tersimpan tidak bisa diakses"; }
  }
  safeAlert_(
    "STATUS AUTO-SYNC SUPER-ADAPTIF v8.0\n\n" +
    "- Spreadsheet Master Peta: " + masterName + "\n" +
    "- Jadwal Otomatis Tiap 1 Jam: " + (triggers > 0 ? "AKTIF" : "NONAKTIF") + "\n" +
    "- Sinkronisasi Terakhir: " + lastIso + "\n" +
    "- Ringkasan Terakhir:\n" + summary
  );
}

function setupHourlyMasterPetaTrigger() {
  removeAllSyncTriggers(true);
  ScriptApp.newTrigger("analyzeAndSyncFromMasterPeta").timeBased().everyHours(1).create();
  safeAlert_("Auto-Sync Super-Adaptif v8.0 AKTIF! Sistem akan otomatis menganalisa Master Peta Drive setiap 1 jam.");
}

function removeAllSyncTriggers(silent) {
  ScriptApp.getProjectTriggers().forEach(t => {
    const fn = t.getHandlerFunction();
    if (fn === "analyzeAndSyncFromMasterPeta" || fn === "syncDriveImagesToGitHub") ScriptApp.deleteTrigger(t);
  });
  if (!silent) safeAlert_("Semua jadwal otomatis telah dihentikan.");
}

function safeAlert_(text) {
  try { SpreadsheetApp.getUi().alert(text); } catch (e) { Logger.log(text); }
}


// ============================================================================
// BAGIAN C: AUTO-UPDATE NAMA "Abi Zainal Arifin" & "Umi Kasih Nusyaibah" DI 3 GAME (GOOGLE DRIVE)
// ============================================================================
function updateAbiUmiInAll3Games() {
  const targetFolders = [
    { label: "Game 1 (Jejak Kisah Kampung)", query: "title = 'game-jejak-kisah-kampung-v3.5-github-ready' and mimeType = 'application/vnd.google-apps.folder' and trashed = false" },
    { label: "Game 2 (Al Muttaqin Kids V2)",  query: "title = 'game-al-muttaqin-kids-v2.5-github-ready' and mimeType = 'application/vnd.google-apps.folder' and trashed = false" },
    { label: "Game 3 (Al Muttaqin Kids V3)",  query: "title = 'al-muttaqin-kids-v5.5-3d-github-ready' and mimeType = 'application/vnd.google-apps.folder' and trashed = false" }
  ];

  const report = [];
  let totalUpdated = 0;

  targetFolders.forEach(tf => {
    const folders = DriveApp.searchFolders(tf.query);
    if (!folders.hasNext()) {
      report.push("- " + tf.label + ": Folder tidak ditemukan di Drive");
      return;
    }
    const folder = folders.next();
    const files = folder.getFilesByName("index.html");
    if (!files.hasNext()) {
      report.push("- " + tf.label + ": index.html tidak ditemukan");
      return;
    }
    const file = files.next();
    const orig = file.getBlob().getDataAsString("UTF-8");
    const updated = replaceAbiUmiSafe_(orig);

    if (updated === orig) {
      report.push("- " + tf.label + ": Sudah pakai Abi Zainal Arifin & Umi Kasih Nusyaibah (tidak ada perubahan)");
    } else {
      // Buat cadangan sebelum menimpa
      const backupName = "ARSIP_backup_index_sebelum_AbiArifin.html";
      if (!folder.getFilesByName(backupName).hasNext()) {
        folder.createFile(backupName, orig, MimeType.HTML);
      }
      file.setContent(updated);
      totalUpdated++;
      report.push("- " + tf.label + ": BERHASIL diperbarui di Google Drive!");
    }
  });

  // Juga perbarui file Standalone HTML di folder Game Ke 1, Game Ke 2, Game Ke 3 bila ada
  const standaloneNames = [
    "Game_Jejak_Kisah_Kampung_V3.5_Standalone.html",
    "Game_Al_Muttaqin_Kids_V2.5_Standalone.html"
  ];
  standaloneNames.forEach(fname => {
    const it = DriveApp.searchFiles("title = '" + fname + "' and trashed = false");
    if (it.hasNext()) {
      const f = it.next();
      const orig = f.getBlob().getDataAsString("UTF-8");
      const updated = replaceAbiUmiSafe_(orig);
      if (updated !== orig) {
        f.setContent(updated);
        totalUpdated++;
        report.push("- Standalone (" + fname + "): BERHASIL diperbarui!");
      }
    }
  });

  safeAlert_(
    "UPDATE NAMA KARAKTER 3 GAME SELESAI!\n\n" +
    report.join("\n") +
    "\n\nTotal file diperbarui: " + totalUpdated +
    "\nLangkah akhir: Unduh 3 file index.html dari folder masing-masing game di Drive lalu unggah ke repositori GitHub masing-masing game."
  );
}

function replaceAbiUmiSafe_(html) {
  let s = String(html || "");
  // Lindungi istilah kitab & nama file aset (chr-abi, CHR_ABI, chr-umi, CHR_UMI, abi:, umi:)
  s = s.replace(/Matan Abi Syuja'/g, "__KEEP_MATAN_ABI__");
  // Ganti "Abi-Umi" menjadi "Abi Zainal Arifin & Umi Kasih Nusyaibah"
  s = s.replace(/\bAbi-Umi\b/g, "Abi Zainal Arifin & Umi Kasih Nusyaibah");
  // Ganti "Abi" (huruf kapital A, bukan lowercase 'abi' di kode/path) yang belum diikuti "Arifin"
  s = s.replace(/\bAbi\b(?!\s+Zainal\s+Arifin)/g, "Abi Zainal Arifin");
  // Ganti "Umi" (huruf kapital U, bukan lowercase 'umi' di kode/path) yang belum diikuti "Kasih"
  s = s.replace(/\bUmi\b(?!\s+Kasih\s+Nusyaibah)/g, "Umi Kasih Nusyaibah");
  s = s.replace(/__KEEP_MATAN_ABI__/g, "Matan Abi Syuja'");
  return s;
}


// ============================================================================
// BAGIAN D: AUTO-BUKA IZIN PUBLIK UNTUK LINK GAMBAR DI TAB PROFIL/KARAKTER/LOKASI
// ============================================================================
function ensurePublicLinksInTabs_(ss, tabNames) {
  (tabNames || []).forEach(tabName => {
    const sh = ss.getSheetByName(tabName);
    if (!sh) return;
    const vals = sh.getDataRange().getDisplayValues();
    for (let r = 1; r < vals.length; r++) {
      for (let c = 0; c < vals[r].length; c++) {
        const cellVal = String(vals[r][c] || "").trim();
        if (/drive\.google\.com/i.test(cellVal)) {
          const fid = extractDriveFileId_(cellVal);
          if (fid) ensurePublicViewerAccess_(fid);
        }
      }
    }
  });
}


// ============================================================================
// BAGIAN E (v8.1): AUTO-SYNC FOLDER LAGU & POSTER LIRIK GOOGLE DRIVE
// ============================================================================
const DEFAULT_LAGU_FOLDER_ID = "1-mdnBLNfxd9Z1lAOmkcA1H1W-HKHdS8s";

function syncLaguDanPosterFromDrive() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const props = PropertiesService.getScriptProperties();
  const folderId = props.getProperty("LAGU_FOLDER_ID") || DEFAULT_LAGU_FOLDER_ID;
  const sheet = ensureLaguLirikSheet_(ss);

  let folder;
  try {
    folder = DriveApp.getFolderById(folderId);
  } catch (err) {
    safeAlert_("Folder Drive Lagu (" + folderId + ") tidak dapat diakses: " + err);
    return;
  }

  const files = folder.getFiles();
  const found = { mp3: [], png: [], pdf: [], mp4: [] };
  let openedPublic = 0;

  while (files.hasNext()) {
    const f = files.next();
    if (f.isTrashed()) continue;
    const name = f.getName();
    const low = name.toLowerCase();
    // Otomatis buka izin Viewer publik agar langsung tampil & bisa diunduh di website
    try {
      const access = f.getSharingAccess();
      if (access !== DriveApp.Access.ANYONE_WITH_LINK && access !== DriveApp.Access.ANYONE) {
        f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
        openedPublic++;
      }
    } catch (_) {}

    const item = {
      id: f.getId(),
      name: name,
      url: "https://drive.google.com/file/d/" + f.getId() + "/view?usp=drivesdk",
      updated: f.getLastUpdated().getTime()
    };
    if (/\.mp3$/i.test(low)) found.mp3.push(item);
    else if (/\.(png|jpg|jpeg|webp)$/i.test(low) && /poster|lirik/i.test(low)) found.png.push(item);
    else if (/\.pdf$/i.test(low) && /poster|lirik/i.test(low)) found.pdf.push(item);
    else if (/\.mp4$/i.test(low)) found.mp4.push(item);
  }

  // Urutkan terbaru paling atas (QR poster diprioritaskan)
  const sortNewest = (a, b) => b.updated - a.updated;
  found.mp3.sort(sortNewest);
  found.png.sort((a, b) => ((/qr/i.test(b.name) ? 1 : 0) - (/qr/i.test(a.name) ? 1 : 0)) || (b.updated - a.updated));
  found.pdf.sort(sortNewest);

  // Perbarui baris LAGU-01 bila ada file lebih baru
  const values = sheet.getDataRange().getValues();
  if (values.length >= 2) {
    const headers = values[0].map(h => String(h).trim().toUpperCase());
    const idxMp3 = headers.indexOf("URL_AUDIO_MP3");
    const idxPng = headers.indexOf("URL_POSTER_PNG");
    const idxPdf = headers.indexOf("URL_POSTER_PDF");
    if (idxMp3 >= 0 && found.mp3.length > 0 && !values[1][idxMp3]) sheet.getRange(2, idxMp3 + 1).setValue(found.mp3[0].url);
    if (idxPng >= 0 && found.png.length > 0 && !values[1][idxPng]) sheet.getRange(2, idxPng + 1).setValue(found.png[0].url);
    if (idxPdf >= 0 && found.pdf.length > 0 && !values[1][idxPdf]) sheet.getRange(2, idxPdf + 1).setValue(found.pdf[0].url);
  }

  const summary = "Sync Lagu v8.1 selesai: " + found.mp3.length + " MP3, " + found.png.length + " Poster PNG, " + found.pdf.length + " Poster PDF (" + openedPublic + " file dibuka publik).";
  props.setProperty("LAST_LAGU_SYNC_SUMMARY", summary);
  safeAlert_(summary);
}

function ensureLaguLirikSheet_(ss) {
  let sh = ss.getSheetByName("LAGU_LIRIK");
  if (!sh) {
    sh = ss.insertSheet("LAGU_LIRIK");
    sh.appendRow([
      "KODE", "JUDUL", "SUBJUDUL", "TAGLINE", "TEMPO_DURASI",
      "YOUTUBE_ID_LANDSCAPE", "YOUTUBE_ID_PORTRAIT",
      "URL_AUDIO_MP3", "URL_POSTER_PNG", "URL_POSTER_PDF",
      "LIRIK_RINGKAS", "AKTIF"
    ]);
    sh.setFrozenRows(1);
  }
  return sh;
}
