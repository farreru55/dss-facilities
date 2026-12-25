const DEFAULT_PENGGUNA = [
  { id_pengguna: 1, nama: 'Kepala Bagian Sarpras', username: 'kabag', password: 'kabag123', peran: 'kabag_sarpras' },
  { id_pengguna: 2, nama: 'Staf Teknisi Pemeliharaan', username: 'staf', password: 'staf123', peran: 'staf_teknisi' }
];

const DEFAULT_KATEGORI = [
  'Lift',
  'Instalasi Listrik',
  'Toilet',
  'AC Ruang Server',
  'Perpipaan Air',
  'Penerangan'
];

const DEFAULT_GEDUNG = [
  'Lemarchant Place',
  'LSC-Psychology',
  'McCain Arts&SS',
  'Chase Building',
  'Agricultural Cox Institute',
  'Goldberg Computer Science Building'
];

const DEFAULT_PERIODE = [
  {
    id_periode: 1,
    nama_periode: 'Pemeliharaan Q1 2026 (Sampel)',
    tanggal_mulai: '2026-01-01',
    tanggal_selesai: '2026-03-31',
    pagu_anggaran: 100000000
  }
];

const DEFAULT_KRITERIA = [
  {
    id_kriteria: 'c1',
    kode: 'C1',
    nama_kriteria: 'Tingkat Kerusakan',
    jenis: 'benefit',
    tipe_input: 'rubrik',
    satuan: '',
    bobot_default: 20,
    peran_khusus: 'umum',
    aktif: true,
    rubrik: [
      { skor: 1, label: 'Sangat Ringan', deskripsi: 'Kerusakan kosmetik/minor (lecet, kotor, baut longgar); fungsi utama 100% normal.' },
      { skor: 2, label: 'Ringan', deskripsi: 'Fungsi utama masih berjalan baik, tetapi kenyamanan berkurang (misal: AC kurang dingin, suara bising).' },
      { skor: 3, label: 'Sedang', deskripsi: 'Sebagian fungsi/komponen gagal atau hanya sebagian unit berfungsi (misal: 1–2 PC mati, koneksi putus-nyambung).' },
      { skor: 4, label: 'Berat', deskripsi: 'Fungsi utama terganggu parah dan tidak layak pakai meski komponen inti masih bisa diperbaiki (misal: proyektor sangat buram, pipa bocor deras).' },
      { skor: 5, label: 'Rusak Total', deskripsi: 'Fasilitas mati total, tidak dapat digunakan sama sekali, atau memerlukan penggantian unit/komponen utama.' }
    ]
  },
  {
    id_kriteria: 'c2',
    kode: 'C2',
    nama_kriteria: 'Dampak terhadap Kegiatan Akademik',
    jenis: 'benefit',
    tipe_input: 'rubrik',
    satuan: '',
    bobot_default: 25,
    peran_khusus: 'umum',
    aktif: true,
    rubrik: [
      { skor: 1, label: 'Tidak Mengganggu', deskripsi: 'Perkuliahan/praktikum berjalan normal tanpa penyesuaian apa pun.' },
      { skor: 2, label: 'Gangguan Minimal', deskripsi: 'Kegiatan tetap berjalan di ruang yang sama dengan sedikit ketidaknyamanan.' },
      { skor: 3, label: 'Mengganggu Sebagian', deskripsi: 'Menghambat efektivitas belajar; dosen/mahasiswa perlu alternatif sementara (misal: berbagi PC atau memakai papan tulis).' },
      { skor: 4, label: 'Menghambat Signifikan', deskripsi: 'Kegiatan tidak dapat berlangsung normal di ruang tersebut sehingga kelas/praktikum harus dipindah ruang.' },
      { skor: 5, label: 'Menghentikan Kegiatan', deskripsi: 'Perkuliahan, praktikum, atau ujian terpaksa ditunda, dibatalkan, atau diliburkan.' }
    ]
  },
  {
    id_kriteria: 'c3',
    kode: 'C3',
    nama_kriteria: 'Frekuensi Penggunaan',
    jenis: 'benefit',
    tipe_input: 'rubrik',
    satuan: '',
    bobot_default: 10,
    peran_khusus: 'umum',
    aktif: true,
    rubrik: [
      { skor: 1, label: 'Sangat Jarang', deskripsi: 'Digunakan kurang dari 1 kali per minggu (fasilitas cadangan/insidental).' },
      { skor: 2, label: 'Jarang', deskripsi: 'Digunakan 1–2 kali per minggu.' },
      { skor: 3, label: 'Cukup Rutin', deskripsi: 'Digunakan 3–4 kali per minggu (sekitar 2–4 jam/hari).' },
      { skor: 4, label: 'Sering', deskripsi: 'Digunakan setiap hari kerja (5 hari/minggu) pada sebagian besar sesi.' },
      { skor: 5, label: 'Sangat Padat', deskripsi: 'Digunakan penuh setiap hari (termasuk kelas pagi–malam atau fasilitas umum aktif terus-menerus).' }
    ]
  },
  {
    id_kriteria: 'c4',
    kode: 'C4',
    nama_kriteria: 'Jumlah Pengguna Terdampak',
    jenis: 'benefit',
    tipe_input: 'rubrik',
    satuan: '',
    bobot_default: 15,
    peran_khusus: 'umum',
    aktif: true,
    rubrik: [
      { skor: 1, label: 'Sangat Sedikit', deskripsi: 'Kurang dari 20 orang/hari (skala ruang kerja kecil/staf terbatas).' },
      { skor: 2, label: 'Sedikit', deskripsi: '20–50 orang/hari (setara 1 kelas kecil/sesi tunggal).' },
      { skor: 3, label: 'Sedang', deskripsi: '51–150 orang/hari (beberapa sesi kelas/laboratorium).' },
      { skor: 4, label: 'Banyak', deskripsi: '151–300 orang/hari (area koridor/satu lantai gedung perkuliahan).' },
      { skor: 5, label: 'Sangat Banyak', deskripsi: 'Lebih dari 300 orang/hari (fasilitas vital bersama lintas prodi/gedung).' }
    ]
  },
  {
    id_kriteria: 'c5',
    kode: 'C5',
    nama_kriteria: 'Estimasi Biaya Perbaikan',
    jenis: 'cost',
    tipe_input: 'nominal',
    satuan: 'IDR',
    bobot_default: 10,
    peran_khusus: 'biaya',
    aktif: true,
    rubrik: null
  },
  {
    id_kriteria: 'c6',
    kode: 'C6',
    nama_kriteria: 'Risiko Keselamatan & Dampak Lanjutan',
    jenis: 'benefit',
    tipe_input: 'rubrik',
    satuan: '',
    bobot_default: 20,
    peran_khusus: 'keselamatan',
    aktif: true,
    rubrik: [
      { skor: 1, label: 'Tidak Berisiko', deskripsi: 'Tidak ada potensi bahaya fisik maupun perambatan kerusakan.' },
      { skor: 2, label: 'Risiko Rendah', deskripsi: 'Potensi ketidaknyamanan ringan; kerusakan bersifat statis jika ditunda 1–2 minggu.' },
      { skor: 3, label: 'Risiko Sedang', deskripsi: 'Berpotensi menurunkan umur komponen lain atau menimbulkan gangguan kebersihan/kesehatan ringan bila ditunda.' },
      { skor: 4, label: 'Risiko Tinggi', deskripsi: 'Berpotensi menimbulkan kecelakaan ringan–sedang (lantai licin, komponen menggantung) atau memperbesar biaya perbaikan secara signifikan.' },
      { skor: 5, label: 'Berbahaya / Kritis', deskripsi: 'Ancaman keselamatan langsung (korsleting listrik, percikan api, kebocoran dekat instalasi listrik, struktur rapuh) yang wajib ditangani segera.' }
    ]
  }
];

const DEFAULT_LAPORAN = [
  ['A1', 'WO326257', 'Lift', 'Lemarchant Place', 'Lift', '5 mahasiswa terjebak di dalam lift gedung Lemarchant Place', '2026-01-10', [4, 3, 5, 4, 6931297, 5]],
  ['A2', 'WO334071', 'Stopkontak Listrik', 'LSC-Psychology', 'Instalasi Listrik', 'Stopkontak listrik memercikkan api di gedung LSC-Psychology', '2026-01-12', [4, 3, 4, 3, 19069236, 5]],
  ['A3', 'WO312675', 'Toilet', 'McCain Arts&SS', 'Toilet', 'Toilet tersumbat di gedung McCain Arts&SS', '2026-01-14', [3, 2, 5, 4, 48259503, 3]],
  ['A4', 'WO331182', 'AC Ruang Server', 'Chase Building', 'AC Ruang Server', 'AC ruang server di Chase Building tidak berfungsi dengan baik', '2026-01-15', [4, 5, 5, 5, 4801703, 4]],
  ['A5', 'WO313753', 'Pipa Air', 'Agricultural Cox Institute', 'Perpipaan Air', 'Kebocoran air di ruang 42 gedung Agricultural Cox Institute', '2026-01-17', [4, 3, 3, 2, 36595418, 4]],
  ['A6', 'WO301236', 'Ballast Lampu', 'Goldberg Computer Science Building', 'Penerangan', 'Penggantian ballast lampu di lantai 2 Goldberg Computer Science Building', '2026-01-18', [2, 2, 4, 3, 34227429, 2]]
].map(([kode_alternatif, woid, komponen, gedung, kategori, deskripsi_kerusakan, tanggal_laporan, skorArr], i) => ({
  id_laporan: i + 1,
  kode_alternatif,
  id_periode: 1,
  gedung,
  kategori,
  id_pengguna_input: 2,
  woid,
  komponen,
  deskripsi_kerusakan,
  tanggal_laporan,
  status: 'Dinilai',
  catatan: '',
  terkunci: false,
  penilaian: Object.fromEntries(DEFAULT_KRITERIA.map((k, j) => [
    k.id_kriteria,
    {
      skor_rubrik: k.tipe_input === 'rubrik' ? skorArr[j] : null,
      nilai: skorArr[j]
    }
  ]))
}));

const STATUS_LIST = ['Baru', 'Dinilai', 'Disetujui', 'Dikerjakan', 'Selesai', 'Ditolak'];
const STORAGE_KEY = 'spk_fasilitas_idr_v2';

const clone = v => JSON.parse(JSON.stringify(v));
const makeDefaultDb = () => ({
  pengguna: clone(DEFAULT_PENGGUNA),
  gedung: [...DEFAULT_GEDUNG],
  kategori: [...DEFAULT_KATEGORI],
  periode: clone(DEFAULT_PERIODE),
  kriteria: clone(DEFAULT_KRITERIA),
  laporan: clone(DEFAULT_LAPORAN),
  perhitungan: []
});

function migrate(raw) {
  if (!raw || typeof raw !== 'object') return makeDefaultDb();
  const base = makeDefaultDb();

  const pengguna = Array.isArray(raw.pengguna) && raw.pengguna.length ? raw.pengguna : base.pengguna;

  const periode = Array.isArray(raw.periode) && raw.periode.length
    ? raw.periode.map((p, i) => ({
      id_periode: Number(p.id_periode) || (i + 1),
      nama_periode: String(p.nama_periode || `Periode ${i + 1}`),
      tanggal_mulai: String(p.tanggal_mulai || ''),
      tanggal_selesai: String(p.tanggal_selesai || ''),
      pagu_anggaran: Number.isFinite(Number(p.pagu_anggaran)) && Number(p.pagu_anggaran) >= 0 ? Number(p.pagu_anggaran) : 0
    }))
    : base.periode;

  const rawK = Array.isArray(raw.kriteria) && raw.kriteria.length ? raw.kriteria : base.kriteria;
  const kriteria = rawK.map((item, j) => {
    const isRub = item.tipe_input === 'rubrik' || (Array.isArray(item.rubrik) && item.rubrik.length > 0 && item.tipe_input !== 'nominal');
    const rubrik = isRub
      ? (Array.isArray(item.rubrik) && item.rubrik.length >= 2
        ? item.rubrik.map((r, ri) => (typeof r === 'object' && r !== null
          ? { skor: Number(r.skor) || (ri + 1), label: String(r.label || `Skor ${ri + 1}`), deskripsi: String(r.deskripsi || '') }
          : { skor: ri + 1, label: `Skor ${ri + 1}`, deskripsi: String(r) }))
        : [
          { skor: 1, label: 'Sangat Rendah', deskripsi: '' },
          { skor: 2, label: 'Rendah', deskripsi: '' },
          { skor: 3, label: 'Sedang', deskripsi: '' },
          { skor: 4, label: 'Tinggi', deskripsi: '' },
          { skor: 5, label: 'Sangat Tinggi', deskripsi: '' }
        ])
      : null;

    return {
      id_kriteria: String(item.id_kriteria || `c${j + 1}`),
      kode: String(item.kode || `C${j + 1}`),
      nama_kriteria: String(item.nama_kriteria || `Kriteria ${j + 1}`),
      jenis: String(item.jenis || '').toLowerCase() === 'cost' ? 'cost' : 'benefit',
      tipe_input: isRub ? 'rubrik' : 'nominal',
      satuan: String(item.satuan || (isRub ? '' : 'IDR')),
      bobot_default: Number.isFinite(Number(item.bobot_default)) ? Number(item.bobot_default) : 0,
      peran_khusus: ['biaya', 'keselamatan'].includes(item.peran_khusus) ? item.peran_khusus : 'umum',
      aktif: item.aktif !== false,
      rubrik
    };
  });

  const defaultPerId = periode[0]?.id_periode || 1;
  const rawLap = Array.isArray(raw.laporan) ? raw.laporan : [];
  const usedWoids = new Set(rawLap.map(r => r.woid ? String(r.woid).trim().toUpperCase() : '').filter(Boolean));
  const yearCounters = {};
  const allocAutoWoid = tgl => {
    const yr = String(tgl || new Date().toISOString().slice(0, 10)).slice(0, 4);
    const y = /^\d{4}$/.test(yr) ? yr : String(new Date().getFullYear());
    let seq = (yearCounters[y] || 0) + 1;
    let candidate = `WO-${y}-${String(seq).padStart(4, '0')}`;
    while (usedWoids.has(candidate)) {
      seq++;
      candidate = `WO-${y}-${String(seq).padStart(4, '0')}`;
    }
    yearCounters[y] = seq;
    usedWoids.add(candidate);
    return candidate;
  };
  const laporan = rawLap.map((r, i) => {
    const penilaian = {};
    if (r.penilaian && typeof r.penilaian === 'object') {
      Object.entries(r.penilaian).forEach(([kid, entry]) => {
        if (entry && typeof entry === 'object') {
          const val = Number(entry.nilai);
          if (Number.isFinite(val)) {
            penilaian[kid] = {
              skor_rubrik: entry.skor_rubrik !== undefined && entry.skor_rubrik !== null ? Number(entry.skor_rubrik) : null,
              nilai: val
            };
          }
        } else if (entry !== null && entry !== undefined && entry !== '') {
          const val = Number(entry);
          if (Number.isFinite(val)) penilaian[kid] = { skor_rubrik: null, nilai: val };
        }
      });
    }
    const perExists = periode.some(p => p.id_periode === Number(r.id_periode));
    const tanggal_laporan = String(r.tanggal_laporan || new Date().toISOString().slice(0, 10));
    const rawWoid = r.woid ? String(r.woid).trim() : '';
    return {
      id_laporan: Number(r.id_laporan) || (i + 1),
      kode_alternatif: String(r.kode_alternatif || `A${i + 1}`),
      id_periode: perExists ? Number(r.id_periode) : defaultPerId,
      gedung: r.gedung ? String(r.gedung) : '',
      kategori: String(r.kategori || DEFAULT_KATEGORI[0]),
      id_pengguna_input: Number(r.id_pengguna_input) || 2,
      woid: rawWoid || allocAutoWoid(tanggal_laporan),
      komponen: r.komponen ? String(r.komponen) : '',
      deskripsi_kerusakan: String(r.deskripsi_kerusakan || ''),
      tanggal_laporan,
      status: STATUS_LIST.includes(r.status) ? r.status : 'Baru',
      catatan: String(r.catatan || ''),
      terkunci: Boolean(r.terkunci),
      penilaian
    };
  });

  const katSet = new Set(Array.isArray(raw.kategori) && raw.kategori.length ? raw.kategori.map(String) : DEFAULT_KATEGORI);
  laporan.forEach(r => { if (r.kategori) katSet.add(r.kategori); });

  const gedungSet = new Set(Array.isArray(raw.gedung) ? raw.gedung.map(String) : DEFAULT_GEDUNG);
  laporan.forEach(r => { if (r.gedung) gedungSet.add(r.gedung); });

  return {
    pengguna,
    gedung: [...gedungSet].filter(Boolean),
    kategori: [...katSet].filter(Boolean),
    periode,
    kriteria,
    laporan,
    perhitungan: Array.isArray(raw.perhitungan) ? raw.perhitungan : []
  };
}

let db = makeDefaultDb();
try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) db = migrate(JSON.parse(saved));
} catch { }

let currentUser = null;
let selectedPeriodeId = db.periode[0]?.id_periode || 0;
let editNilaiId = 0;
let editAltId = 0;
let viewDetailId = 0;
let bukaRumus = false;
let fk = '';
let fg = '';
let qLap = '';
let fst = '';
let notice = null;
let whyErr = {};
let confirmDelAlt = 0;
let confirmReset = '';
let draftK = null;
let simWeights = null;
let simScenarioName = '';
let pageState = {};

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const f4 = n => (Number(n) || 0).toFixed(4);
const f6 = n => (Number(n) || 0).toFixed(6);
const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(db)); } catch { } };
const uid = prefix => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;

const isKabag = () => currentUser?.peran === 'kabag_sarpras';
const isStaf = () => currentUser?.peran === 'staf_teknisi';
const roleLabel = peran => peran === 'kabag_sarpras' ? 'Kabag Sarpras' : 'Staf Teknisi';

const activeKriteria = () => db.kriteria.filter(k => k.aktif);
const costCrit = () => activeKriteria().find(k => k.peran_khusus === 'biaya') || activeKriteria().find(k => k.tipe_input === 'nominal' && k.jenis === 'cost') || null;
const safetyCrit = () => activeKriteria().find(k => k.peran_khusus === 'keselamatan') || null;

const getPeriode = id => db.periode.find(p => p.id_periode === Number(id)) || null;
const getUser = id => db.pengguna.find(u => u.id_pengguna === Number(id)) || null;
const getCurrentPeriode = () => getPeriode(selectedPeriodeId) || db.periode[0] || null;

const fmtMoney = (n, satuan = 'IDR') => {
  const num = Number(n) || 0;
  const unit = String(satuan || 'IDR').trim();
  if (unit.toLowerCase() === 'rp' || unit.toLowerCase() === 'idr') {
    return 'Rp ' + Math.round(num).toLocaleString('id-ID');
  }
  return `${unit} ${num.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

const fmtVal = (k, v) => {
  if (v === undefined || v === null || v === '') return '-';
  const num = Number(v);
  if (!Number.isFinite(num)) return esc(v);
  if (k.tipe_input === 'nominal') return fmtMoney(num, k.satuan || 'IDR');
  return num.toLocaleString('id-ID');
};

const judulLaporan = r => {
  const head = r.komponen || r.kategori || 'Fasilitas';
  const loc = r.gedung ? r.gedung : 'Tanpa nama gedung';
  return `${r.kode_alternatif ? `${r.kode_alternatif} · ` : ''}${head} – ${loc}`;
};

const valOf = (r, k) => {
  if (!r || !r.penilaian || !k) return null;
  const entry = r.penilaian[k.id_kriteria];
  if (!entry || entry.nilai === undefined || entry.nilai === null || entry.nilai === '') return null;
  const num = Number(entry.nilai);
  return Number.isFinite(num) ? num : null;
};

const isComplete = r => {
  const ks = activeKriteria();
  if (!ks.length) return false;
  return ks.every(k => {
    const v = valOf(r, k);
    if (v === null) return false;
    if (k.tipe_input === 'nominal') return v > 0;
    return v >= 1;
  });
};

const costOf = r => {
  const c = costCrit();
  return c ? (valOf(r, c) ?? 0) : 0;
};

const isUrgent = r => {
  const c = safetyCrit();
  if (!c) return false;
  const v = valOf(r, c);
  if (v === null) return false;
  if (c.tipe_input === 'rubrik' && Array.isArray(c.rubrik) && c.rubrik.length) {
    return v >= c.rubrik.length;
  }
  return false;
};

const getSimWeights = () => {
  const ks = activeKriteria();
  if (!simWeights) {
    simWeights = Object.fromEntries(ks.map(k => [k.id_kriteria, Number(k.bobot_default) || 0]));
  } else {
    ks.forEach(k => {
      if (simWeights[k.id_kriteria] === undefined) simWeights[k.id_kriteria] = Number(k.bobot_default) || 0;
    });
  }
  return simWeights;
};

const resetSimWeights = () => {
  simWeights = Object.fromEntries(activeKriteria().map(k => [k.id_kriteria, Number(k.bobot_default) || 0]));
  simScenarioName = '';
};

const poolByPeriode = (periodeId = selectedPeriodeId) => db.laporan.filter(r =>
  r.status === 'Dinilai' &&
  isComplete(r) &&
  (!periodeId || r.id_periode === Number(periodeId))
);

const allocatedCostByPeriode = (periodeId = selectedPeriodeId) => {
  const cBiaya = costCrit();
  if (!cBiaya) return 0;
  return db.laporan
    .filter(r => (!periodeId || r.id_periode === Number(periodeId)) && ['Disetujui', 'Dikerjakan', 'Selesai'].includes(r.status))
    .reduce((s, r) => s + costOf(r), 0);
};

const remainingPaguByPeriode = periodeObj => {
  if (!periodeObj) return 0;
  return Math.max(0, Number(periodeObj.pagu_anggaran) - allocatedCostByPeriode(periodeObj.id_periode));
};

const generateWoid = (tanggal = '') => {
  const yr = String(tanggal || new Date().toISOString().slice(0, 10)).slice(0, 4);
  const year = /^\d{4}$/.test(yr) ? yr : String(new Date().getFullYear());
  const prefix = `WO-${year}-`;
  const existing = new Set(db.laporan.map(r => String(r.woid || '').trim().toUpperCase()));
  let maxSeq = 0;
  db.laporan.forEach(r => {
    const m = String(r.woid || '').trim().toUpperCase().match(new RegExp(`^WO-${year}-(\\d+)$`));
    if (m) maxSeq = Math.max(maxSeq, Number(m[1]));
  });
  let seq = maxSeq + 1;
  let code = `${prefix}${String(seq).padStart(4, '0')}`;
  while (existing.has(code)) {
    seq++;
    code = `${prefix}${String(seq).padStart(4, '0')}`;
  }
  return code;
};

const nextAltCode = () => {
  const maxN = db.laporan.reduce((m, r) => {
    const match = String(r.kode_alternatif || '').match(/^A(\d+)$/i);
    return match ? Math.max(m, Number(match[1])) : m;
  }, 0);
  return `A${maxN + 1}`;
};

const isKriteriaUsed = idKriteria =>
  db.laporan.some(r => r.penilaian && r.penilaian[idKriteria] !== undefined) ||
  db.perhitungan.some(h => (h.bobot_perhitungan || []).some(b => b.id_kriteria === idKriteria));

const incompleteCount = (list = db.laporan) => list.filter(r =>
  r.status !== 'Baru' && r.status !== 'Ditolak' && r.status !== 'Selesai' && !isComplete(r)
).length;

function topsis(list, weightsMap = null) {
  const ks = activeKriteria();
  if (!list.length || !ks.length) {
    return { ks, wRaw: [], wNorm: [], X: [], den: [], R: [], Y: [], pos: [], neg: [], res: [], sorted: [] };
  }
  const wRaw = ks.map(k => {
    const val = weightsMap && weightsMap[k.id_kriteria] !== undefined ? Number(weightsMap[k.id_kriteria]) : Number(k.bobot_default);
    return Number.isFinite(val) && val >= 0 ? val : 0;
  });
  const totalW = wRaw.reduce((s, w) => s + w, 0) || 1;
  const wNorm = wRaw.map(w => w / totalW);

  const X = list.map(r => ks.map(k => valOf(r, k) ?? 0));
  const den = ks.map((_, j) => Math.hypot(...X.map(row => row[j])) || 1);
  const R = X.map(row => row.map((v, j) => v / den[j]));
  const Y = R.map(row => row.map((v, j) => v * wNorm[j]));

  const ideal = best => ks.map((k, j) => Math[(k.jenis === 'benefit') === best ? 'max' : 'min'](...Y.map(y => y[j])));
  const pos = ideal(true);
  const neg = ideal(false);

  const res = list.map((r, i) => {
    const dp = Math.hypot(...Y[i].map((v, j) => v - pos[j]));
    const dn = Math.hypot(...Y[i].map((v, j) => v - neg[j]));
    const v = dp + dn > 0 ? dn / (dp + dn) : 0;
    return { r, dp, dn, v };
  });

  const sorted = [...res].sort((a, b) => b.v - a.v || a.r.id_laporan - b.r.id_laporan);
  return { ks, wRaw, wNorm, X, den, R, Y, pos, neg, res, sorted };
}

const badge = s => `<span class="badge ${esc(s)}">${esc(s)}</span>`;
const btn = (act, id, label, cls = 'btn btn-sm') => `<button type="button" class="${cls}" data-act="${act}" data-id="${esc(id)}">${label}</button>`;
const emptyState = (heading, text, action = '') => `<div class="empty-state"><h3>${heading}</h3><p>${text}</p>${action}</div>`;

const noticeHtml = () => {
  if (!notice) return '';
  const cls = notice.type === 'err' ? 'notice-err' : notice.type === 'warn' ? 'notice-warn' : 'notice-ok';
  const roleAttr = notice.type === 'err' ? 'alert' : 'status';
  return `<div class="notice ${cls}" role="${roleAttr}"><span>${esc(notice.text)}</span><button type="button" class="notice-close" data-act="tutupNotif" data-id="0" aria-label="Tutup pemberitahuan">Tutup</button></div>`;
};

const table = (head, rows, opts = {}) => {
  const cls = opts.compact ? ' class="table-compact"' : '';
  const headHtml = head.map(h => typeof h === 'object' ? `<th${h.cls ? ` class="${h.cls}"` : ''}>${h.label}</th>` : `<th>${h}</th>`).join('');
  const bodyHtml = rows.map((r, idx) => {
    const trCls = opts.highlightFirst && idx === 0 ? ' class="row-top"' : '';
    const cells = r.map((c, ci) => {
      const h = head[ci];
      const tdCls = typeof h === 'object' && h.cls ? ` class="${h.cls}"` : '';
      return `<td${tdCls}>${c}</td>`;
    }).join('');
    return `<tr${trCls}>${cells}</tr>`;
  }).join('');
  return `<div class="table-wrap"><table${cls}><thead><tr>${headHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`;
};

const titleCell = r => {
  const urg = isUrgent(r) ? '<span class="urgent-tag">Kritis</span>' : '';
  const lock = r.terkunci ? '<span class="badge Terkunci">Terkunci Final</span>' : '';
  const miss = r.status !== 'Baru' && r.status !== 'Ditolak' && r.status !== 'Selesai' && !isComplete(r)
    ? '<span class="badge BelumLengkap">Nilai belum lengkap</span>' : '';
  const woidTag = r.woid ? `<span class="woid-tag">${esc(r.woid)}</span>` : '';
  return `<div class="cell-title"><div class="cell-title-row"><strong>${esc(judulLaporan(r))}</strong>${woidTag}${urg}${lock}${miss}</div><span class="cell-sub">${esc(r.deskripsi_kerusakan)}</span></div>`;
};

const selectField = (id, label, list, val, allLabel = 'Semua') => {
  const opts = [...new Set(list.filter(Boolean))];
  return `<label class="field" for="${id}">${label}<select id="${id}"><option value="">${allLabel}</option>${opts.map(v => `<option value="${esc(v)}"${v === val ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select></label>`;
};

const periodeSelect = (allowAll = true) => {
  const opts = db.periode.map(p => `<option value="${p.id_periode}"${Number(selectedPeriodeId) === p.id_periode ? ' selected' : ''}>${esc(p.nama_periode)}</option>`).join('');
  return `<label class="field" for="per">Periode pemeliharaan<select id="per">${allowAll ? `<option value="0"${Number(selectedPeriodeId) === 0 ? ' selected' : ''}>Semua periode</option>` : ''}${opts}</select></label>`;
};

const bars = (heading, keys, list, get) => {
  const uniqKeys = [...new Set([...keys, ...list.map(get).filter(Boolean)])];
  const n = uniqKeys.map(k => list.filter(r => get(r) === k).length);
  const max = Math.max(1, ...n);
  return `<div class="panel"><h2>${heading}</h2><div class="bars-list">${uniqKeys.map((k, i) => `<div class="hbar"><span class="hbar-label">${esc(k)}</span><div class="hbar-track" aria-hidden="true"><i style="width:${(n[i] / max * 100).toFixed(1)}%"></i></div><span class="hbar-count">${n[i]}</span></div>`).join('')}</div></div>`;
};

const setMenu = open => {
  const drawer = $('#mobileDrawer');
  const toggle = $('#menuToggle');
  if (!drawer || !toggle) return;
  drawer.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
  const labelSpan = toggle.querySelector('span');
  if (labelSpan) labelSpan.textContent = open ? 'Tutup' : 'Menu';
};

const incompleteBanner = count => count > 0
  ? `<div class="notice notice-warn" role="status"><span>${count} laporan aktif belum memiliki nilai lengkap untuk seluruh kriteria aktif (termasuk biaya IDR &gt; 0) sehingga belum masuk perhitungan TOPSIS.</span><a class="btn btn-secondary btn-sm" href="#laporan">Lengkapi di Laporan</a></div>`
  : '';

const ensureDraftK = () => { if (!draftK) draftK = clone(db.kriteria); };

const paginate = (key, items, defaultSize = 10) => {
  const cur = pageState[key] || { page: 1, size: defaultSize };
  const size = Number(cur.size) || defaultSize;
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / size));
  const page = Math.min(Math.max(1, Number(cur.page) || 1), totalPages);
  pageState[key] = { page, size };
  const startIdx = (page - 1) * size;
  return {
    slice: items.slice(startIdx, startIdx + size),
    page,
    size,
    total,
    totalPages,
    start: total ? startIdx + 1 : 0,
    end: Math.min(total, startIdx + size)
  };
};

const pageTokens = (page, totalPages) => {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const out = [1];
  if (page > 3) out.push('...');
  for (let p = Math.max(2, page - 1); p <= Math.min(totalPages - 1, page + 1); p++) out.push(p);
  if (page < totalPages - 2) out.push('...');
  out.push(totalPages);
  return out;
};

const pagerHtml = (key, pg, sizes = [5, 10, 20, 50]) => {
  if (pg.total <= sizes[0] && pg.totalPages <= 1) return '';
  const sizeOpts = sizes.includes(pg.size) ? sizes : [...sizes, pg.size].sort((a, b) => a - b);
  const pagesBtns = pageTokens(pg.page, pg.totalPages).map(tok =>
    tok === '...'
      ? '<span class="pager-ellipsis" aria-hidden="true">...</span>'
      : `<button type="button" class="pager-btn" data-act="goPage" data-id="${key}:${tok}"${tok === pg.page ? ' aria-current="page"' : ''} aria-label="Halaman ${tok}">${tok}</button>`
  ).join('');
  return `<div class="pager">
    <div class="pager-info">
      <span>Menampilkan <strong>${pg.start}–${pg.end}</strong> dari <strong>${pg.total}</strong> data</span>
      <label class="pager-size">Per halaman
        <select data-page-size="${key}" aria-label="Jumlah data per halaman">${sizeOpts.map(s => `<option value="${s}"${s === pg.size ? ' selected' : ''}>${s}</option>`).join('')}</select>
      </label>
    </div>
    ${pg.totalPages > 1 ? `<nav class="pager-nav" aria-label="Navigasi halaman">
      <button type="button" class="pager-btn" data-act="goPage" data-id="${key}:${pg.page - 1}"${pg.page <= 1 ? ' disabled' : ''}>Sebelumnya</button>
      ${pagesBtns}
      <button type="button" class="pager-btn" data-act="goPage" data-id="${key}:${pg.page + 1}"${pg.page >= pg.totalPages ? ' disabled' : ''}>Berikutnya</button>
    </nav>` : ''}
  </div>`;
};

const syncDraftKFromDom = () => {
  if (!draftK || !$('#krit')) return;
  draftK.forEach((k, j) => {
    const codeEl = $(`#code${j}`);
    const nEl = $(`#n${j}`);
    const tEl = $(`#t${j}`);
    const wEl = $(`#w${j}`);
    const sEl = $(`#sat${j}`);
    const pEl = $(`#peran${j}`);
    const aEl = $(`#aktif${j}`);
    if (codeEl) k.kode = codeEl.value.trim().toUpperCase();
    if (nEl) k.nama_kriteria = nEl.value;
    if (tEl) k.jenis = tEl.value;
    if (wEl) k.bobot_default = Number(wEl.value);
    if (sEl) k.satuan = sEl.value;
    if (pEl) k.peran_khusus = pEl.value;
    if (aEl) k.aktif = aEl.checked;
    if (k.tipe_input === 'rubrik' && Array.isArray(k.rubrik)) {
      k.rubrik = k.rubrik.map((old, i) => {
        const lblEl = $(`#rl${j}_${i}`);
        const dscEl = $(`#rd${j}_${i}`);
        return {
          skor: i + 1,
          label: lblEl ? lblEl.value : old.label,
          deskripsi: dscEl ? dscEl.value : old.deskripsi
        };
      });
    }
  });
};

const recordCalculation = ({ status, periodeObj, list, t, weightsMap, namaSkenario = '', catatan = '', decisionsMap = null, mode = 'batch' }) => {
  const cBiaya = costCrit();
  const pagu = periodeObj ? Number(periodeObj.pagu_anggaran) : 0;
  const teralokasiSebelum = periodeObj ? allocatedCostByPeriode(periodeObj.id_periode) : 0;
  let left = Math.max(0, pagu - teralokasiSebelum);
  const nowStr = new Date().toLocaleString('id-ID');

  const hasil_perhitungan = t.sorted.map(({ r, dp, dn, v }, idx) => {
    const biaya = cBiaya ? costOf(r) : 0;
    const masuk_pagu = cBiaya ? biaya <= left : true;
    if (cBiaya && masuk_pagu) left -= biaya;
    const dec = decisionsMap ? decisionsMap[r.id_laporan] : null;
    const fallbackKeputusan = mode === 'individual'
      ? 'Simulasi'
      : (status === 'final' ? (masuk_pagu ? 'Disetujui' : 'Ditunda') : 'Simulasi');
    const fallbackAlasan = mode === 'individual' && !dec ? 'Belum diputuskan pada pengesahan individual ini' : '';
    return {
      id_laporan: r.id_laporan,
      kode_alternatif: r.kode_alternatif,
      woid: r.woid || '-',
      judul: judulLaporan(r),
      biaya,
      biaya_estimasi: biaya,
      d_positif: dp,
      d_negatif: dn,
      nilai_preferensi: v,
      peringkat: idx + 1,
      masuk_pagu,
      keputusan: dec?.keputusan || fallbackKeputusan,
      alasan: dec?.alasan || fallbackAlasan
    };
  });

  const bobot_perhitungan = t.ks.map((k, j) => ({
    id_kriteria: k.id_kriteria,
    kode: k.kode,
    nama_kriteria: k.nama_kriteria,
    bobot_persen: t.wRaw[j],
    bobot_desimal: t.wNorm[j],
    jenis: k.jenis,
    tipe_input: k.tipe_input,
    satuan: k.satuan
  }));

  const entry = {
    id_perhitungan: Date.now(),
    id_periode: periodeObj ? periodeObj.id_periode : 0,
    nama_periode: periodeObj ? periodeObj.nama_periode : 'Semua periode',
    nama_skenario: namaSkenario || (status === 'final' ? 'Pengesahan Final TOPSIS' : 'Simulasi Penyesuaian Bobot'),
    dibuat_oleh: currentUser?.nama || 'Kabag Sarpras',
    disahkan_oleh: status === 'final' ? (currentUser?.nama || 'Kabag Sarpras') : null,
    waktu_hitung: nowStr,
    waktu_disahkan: status === 'final' ? nowStr : null,
    status,
    pagu_anggaran: pagu,
    sisa_pagu_awal: Math.max(0, pagu - teralokasiSebelum),
    satuan_biaya: cBiaya?.satuan || 'IDR',
    catatan,
    bobot_perhitungan,
    hasil_perhitungan
  };

  db.perhitungan.unshift(entry);
  return entry;
};

const pageMeta = {
  dashboard: 'Ringkasan status laporan kerusakan, peringatan keselamatan kritis, dan realisasi pagu periode.',
  peringkat: 'Pemeringkatan TOPSIS dinamis dengan simulasi penyesuaian bobot terhadap pagu anggaran periode.',
  laporan: 'Kelola alternatif laporan kerusakan fasilitas (nomor WOID otomatis, gedung, kategori, komponen, deskripsi) beserta statusnya.',
  nilai: 'Pilih indikator kondisi lapangan sesuai rubrik standar (konversi otomatis skor 1–5) dan estimasi biaya nominal (IDR).',
  kriteria: 'Kelola kriteria C1–C6 secara dinamis: status aktif, jenis Benefit/Cost, bobot default, dan rubrik indikator.',
  pengesahan: 'Tinjau rincian matriks TOPSIS lalu sahkan daftar final prioritas perbaikan per periode.',
  riwayat: 'Rekam jejak seluruh perhitungan Simulasi dan Final lengkap dengan bobot, D+, D−, nilai preferensi Vi, dan status pagu.',
  pengaturan: 'Kelola periode pemeliharaan & pagu IDR, master gedung, kategori fasilitas, serta ekspor/impor data.'
};

const pages = {
  dashboard: ['Dashboard', () => {
    const activePer = Number(selectedPeriodeId) ? getPeriode(selectedPeriodeId) : null;
    const list = db.laporan.filter(r =>
      (!Number(selectedPeriodeId) || r.id_periode === Number(selectedPeriodeId)) &&
      (!fk || r.kategori === fk) &&
      (!fg || r.gedung === fg)
    );
    const hasFilter = Boolean(fk || fg);
    const count = st => list.filter(r => r.status === st).length;
    const darurat = list.filter(r => isUrgent(r) && !['Selesai', 'Ditolak'].includes(r.status));
    const dinilai = list.filter(r => r.status === 'Dinilai' && isComplete(r));
    const top = dinilai.length ? topsis(dinilai).sorted.slice(0, 5) : [];
    const cBiaya = costCrit();
    const paguAktif = activePer
      ? activePer.pagu_anggaran
      : db.periode.reduce((s, p) => s + (Number(p.pagu_anggaran) || 0), 0);
    const totalDisetujui = cBiaya
      ? list.filter(r => ['Disetujui', 'Dikerjakan', 'Selesai'].includes(r.status)).reduce((s, r) => s + costOf(r), 0)
      : 0;
    const sisa = paguAktif - totalDisetujui;
    const usedPct = paguAktif > 0 ? Math.min(100, Math.max(0, totalDisetujui / paguAktif * 100)) : (totalDisetujui > 0 ? 100 : 0);
    const antre = list.filter(r => r.status === (isStaf() ? 'Baru' : 'Dinilai'));
    const inc = incompleteCount(list);

    const filterHtml = `<div class="filter-bar">${periodeSelect(true)}${selectField('fk', 'Kategori fasilitas', [...db.kategori, ...db.laporan.map(r => r.kategori)], fk)}${selectField('fg', 'Gedung', [...db.gedung, ...db.laporan.map(r => r.gedung)], fg)}${hasFilter ? `<div class="filter-actions">${btn('resetFilter', 0, 'Reset filter', 'btn btn-secondary btn-sm')}</div>` : ''}</div>`;

    const alarmHtml = darurat.length
      ? `<div class="alarm" role="alert"><div class="alarm-title">${darurat.length} laporan keselamatan kritis belum selesai</div><ul class="alarm-list">${darurat.map(r => `<li><strong>${esc(judulLaporan(r))}</strong>: ${esc(r.deskripsi_kerusakan)} (${esc(r.status)})</li>`).join('')}</ul></div>`
      : '';

    const metricsHtml = `<div class="metrics-strip" aria-label="Ringkasan jumlah laporan">${[
      ['Total laporan', list.length],
      ['Belum dinilai', count('Baru')],
      ['Menunggu pengesahan', count('Dinilai')],
      ['Dikerjakan', count('Dikerjakan')],
      ['Selesai', count('Selesai')]
    ].map(([l, n]) => `<div class="metric-cell"><span class="metric-value">${n}</span><span class="metric-label">${l}</span></div>`).join('')}</div>`;

    const queueTitle = isStaf() ? 'Laporan baru menunggu inspeksi & penilaian' : 'Laporan dinilai menunggu pengesahan';
    const pgQueue = paginate('dashQueue', antre, 5);
    const queueHtml = antre.length
      ? table(
        ['Kasus kerusakan', { label: 'Aksi', cls: 'num-col' }],
        pgQueue.slice.map(r => [titleCell(r), isStaf() ? btn('nilai', r.id_laporan, 'Nilai') : btn('sahkan', r.id_laporan, 'Tinjau & Sahkan')]),
        { compact: true }
      ) + pagerHtml('dashQueue', pgQueue, [5, 10, 20])
      : emptyState(
        isStaf() ? 'Tidak ada laporan baru menunggu penilaian' : 'Tidak ada laporan menunggu pengesahan',
        isStaf()
          ? 'Semua laporan masuk sudah dinilai. Tambahkan laporan baru di menu Laporan jika ada kerusakan fasilitas.'
          : 'Laporan akan muncul di sini setelah Staf Teknisi melengkapi penilaian rubrik dan estimasi biaya.',
        '<a class="btn btn-secondary btn-sm" href="#laporan">Buka Laporan</a>'
      );

    const topHead = ['Peringkat', 'Alternatif', 'Gedung', { label: 'Nilai Vi', cls: 'num-col' }];
    if (cBiaya) topHead.push({ label: `Estimasi Biaya (${cBiaya.satuan || 'IDR'})`, cls: 'num-col' });
    topHead.push('Status');

    const topHtml = top.length
      ? table(
        topHead,
        top.map(({ r, v }, n) => {
          const row = [`<span class="rank-num">${n + 1}</span>`, esc(`${r.kode_alternatif} · ${r.komponen || r.kategori}`), esc(r.gedung || 'Tanpa gedung'), f4(v)];
          if (cBiaya) row.push(fmtVal(cBiaya, valOf(r, cBiaya)));
          row.push(badge(r.status));
          return row;
        }),
        { highlightFirst: true }
      )
      : emptyState(
        'Belum ada peringkat prioritas',
        'Tambahkan dan lengkapi penilaian kriteria minimal satu laporan agar urutan TOPSIS dapat ditampilkan.',
        '<a class="btn btn-secondary btn-sm" href="#laporan">Buka Laporan</a>'
      );

    const budgetHtml = isKabag() ? `<section class="content-block" aria-labelledby="anggaran-title">
      <h2 id="anggaran-title">Pagu &amp; Realisasi Anggaran (${activePer ? esc(activePer.nama_periode) : 'Gabungan Semua Periode'})</h2>
      ${cBiaya ? `<div class="budget-panel">
        <div class="budget-top">
          <div>
            <h3>Realisasi terhadap pagu pemeliharaan</h3>
            <p class="block-meta">Menjumlahkan <strong>${esc(cBiaya.kode)} – ${esc(cBiaya.nama_kriteria)}</strong> dari laporan berstatus Disetujui, Dikerjakan, dan Selesai.</p>
          </div>
          ${activePer ? `<div class="budget-input-wrap">
            <label class="field" for="pagu">Pagu periode (${esc(cBiaya.satuan || 'IDR')})<input id="pagu" type="number" min="0" step="100000" value="${activePer.pagu_anggaran}"></label>
          </div>` : `<span class="block-meta">Pilih satu periode tertentu untuk mengubah pagu anggarannya.</span>`}
        </div>
        <div class="budget-meter">
          <div class="meter-track" aria-hidden="true"><i class="meter-fill${sisa < 0 ? ' is-over' : ''}" style="width:${usedPct.toFixed(1)}%"></i></div>
          <span class="block-meta">${sisa < 0 ? `Melebihi pagu sebesar ${fmtMoney(Math.abs(sisa), cBiaya.satuan)}` : `${usedPct.toFixed(1)}% dari pagu telah teralokasi`}</span>
        </div>
        <div class="budget-grid">
          <div class="budget-item"><span class="metric-label">Pagu Anggaran</span><span class="budget-value">${fmtMoney(paguAktif, cBiaya.satuan)}</span></div>
          <div class="budget-item"><span class="metric-label">Teralokasi</span><span class="budget-value">${fmtMoney(totalDisetujui, cBiaya.satuan)}</span></div>
          <div class="budget-item"><span class="metric-label">Sisa Pagu</span><span class="budget-value${sisa < 0 ? ' is-over' : ''}">${fmtMoney(sisa, cBiaya.satuan)}</span></div>
        </div>
      </div>` : emptyState('Belum ada kriteria berjenis peran Biaya', 'Atur salah satu kriteria nominal di menu Kriteria dengan peran "Biaya" untuk mengaktifkan pelacakan anggaran.', '<a class="btn btn-secondary btn-sm" href="#kriteria">Buka Kriteria</a>')}
    </section>` : '';

    return filterHtml + incompleteBanner(inc) + alarmHtml + metricsHtml +
      `<section class="content-block"><div class="block-head"><h2>${queueTitle}</h2><a class="btn-link" href="#laporan">${isStaf() ? 'Tambah laporan' : 'Lihat semua laporan'}</a></div>${queueHtml}</section>` +
      `<section class="content-block"><div class="block-head"><h2>5 prioritas teratas menunggu pengesahan (TOPSIS)</h2>${isKabag() ? '<a class="btn-link" href="#peringkat">Simulasi &amp; semua peringkat</a>' : ''}</div>${topHtml}</section>` +
      budgetHtml +
      `<div class="charts-grid">${bars('Distribusi laporan per status', STATUS_LIST, list, r => r.status)}${bars('Distribusi laporan per kategori', db.kategori, list, r => r.kategori)}</div>`;
  }],

  peringkat: ['Peringkat & Simulasi', () => {
    if (!Number(selectedPeriodeId) && db.periode.length) selectedPeriodeId = db.periode[0].id_periode;
    const activePer = getCurrentPeriode();
    const list = poolByPeriode(activePer?.id_periode);
    const ks = activeKriteria();
    const sw = getSimWeights();
    const cBiaya = costCrit();
    const inc = incompleteCount(db.laporan.filter(r => !activePer || r.id_periode === activePer.id_periode));

    const totalSim = ks.reduce((s, k) => s + (Number(sw[k.id_kriteria]) || 0), 0);
    const roundedSim = Math.round(totalSim * 1000) / 1000;
    const validSim = Math.abs(totalSim - 100) <= 0.001;
    const isModified = ks.some(k => Math.abs((Number(sw[k.id_kriteria]) || 0) - Number(k.bobot_default)) > 0.001);

    const filterHtml = `<div class="filter-bar">
      ${periodeSelect(false)}
      ${cBiaya && activePer ? `<label class="field" for="pagu">Pagu periode (${esc(cBiaya.satuan || 'IDR')})<input id="pagu" type="number" min="0" step="100000" value="${activePer.pagu_anggaran}"></label>` : ''}
    </div>`;

    const simPanel = `<section class="panel" aria-labelledby="sim-title">
      <div class="block-head">
        <div>
          <h2 id="sim-title">Simulasi Penyesuaian Bobot Kriteria</h2>
          <p class="block-meta">Uji dampak perubahan bobot terhadap peringkat TOPSIS dan kecukupan pagu anggaran tanpa mengubah bobot default.</p>
        </div>
        <span class="badge ${validSim ? 'fit-ok' : 'fit-no'}">Total: ${roundedSim}%</span>
      </div>
      <div class="sim-weights-grid">
        ${ks.map(k => `<label class="field" for="simw_${esc(k.id_kriteria)}">${esc(k.kode)} · ${esc(k.nama_kriteria)} <span class="field-hint">(${k.jenis === 'cost' ? 'Cost' : 'Benefit'} · default ${k.bobot_default}%)</span>
          <input id="simw_${esc(k.id_kriteria)}" data-sim-weight="${esc(k.id_kriteria)}" type="number" min="0" max="100" step="1" value="${sw[k.id_kriteria]}">
        </label>`).join('')}
      </div>
      <div class="sim-actions-row">
        <label class="field" for="simScenario" style="flex:1;min-width:220px">Nama skenario simulasi (opsional)
          <input id="simScenario" type="text" value="${esc(simScenarioName)}" placeholder="Contoh: Prioritas Keselamatan 35%">
        </label>
        <div class="form-actions-inline" style="align-self:flex-end">
          ${btn('ratakanSim', 0, 'Ratakan ke 100%', 'btn btn-secondary btn-sm')}
          ${isModified ? btn('resetSim', 0, 'Reset ke default', 'btn btn-secondary btn-sm') : ''}
          ${isModified && validSim ? btn('terapkanSim', 0, 'Jadikan bobot default', 'btn btn-secondary btn-sm') : ''}
          ${list.length && validSim ? btn('simpanSimulasi', 0, 'Simpan ke Riwayat Simulasi', 'btn btn-sm') : ''}
        </div>
      </div>
    </section>`;

    if (!list.length) {
      return filterHtml + simPanel + incompleteBanner(inc) + emptyState(
        'Belum ada laporan siap diperingkatkan',
        `Tidak ada laporan berstatus Dinilai dengan nilai kriteria lengkap pada periode "${activePer?.nama_periode || '-'}".`,
        '<a class="btn btn-secondary btn-sm" href="#laporan">Buka Laporan</a>'
      );
    }

    const t = topsis(list, validSim ? sw : null);
    const teralokasi = activePer ? allocatedCostByPeriode(activePer.id_periode) : 0;
    const sisaAwal = activePer ? remainingPaguByPeriode(activePer) : 0;
    let left = sisaAwal;
    let totalFit = 0;
    let countFit = 0;
    const fitSet = new Set();
    t.sorted.forEach(({ r }) => {
      if (!cBiaya) { fitSet.add(r.id_laporan); return; }
      const cVal = costOf(r);
      if (cVal <= left) {
        left -= cVal;
        totalFit += cVal;
        countFit++;
        fitSet.add(r.id_laporan);
      }
    });

    const head = ['Peringkat', 'Kasus kerusakan', { label: 'D+', cls: 'num-col' }, { label: 'D−', cls: 'num-col' }, 'Nilai Preferensi (Vi)'];
    if (cBiaya) head.push({ label: `Estimasi Biaya (${cBiaya.satuan || 'IDR'})`, cls: 'num-col' }, 'Status Pagu');

    const pgRank = paginate('peringkat', t.sorted, 10);
    const rows = pgRank.slice.map(({ r, dp, dn, v }, idx) => {
      const n = (pgRank.page - 1) * pgRank.size + idx;
      const fit = fitSet.has(r.id_laporan);
      const row = [
        `<span class="rank-num">${n + 1}</span>`,
        titleCell(r),
        f4(dp),
        f4(dn),
        `<div class="score-cell"><span class="score-val">${f4(v)}</span><div class="score-track" aria-hidden="true"><i style="width:${(v * 100).toFixed(1)}%"></i></div></div>`
      ];
      if (cBiaya) {
        const cVal = costOf(r);
        row.push(fmtVal(cBiaya, cVal), `<span class="badge ${fit ? 'fit-ok' : 'fit-no'}">${fit ? 'Masuk Pagu' : 'Melebihi Pagu'}</span>`);
      }
      return row;
    });

    const summaryBar = cBiaya && activePer
      ? `<div class="notice ${countFit === list.length ? 'notice-ok' : 'notice-warn'}" role="status">
          <span>Pagu periode <strong>${fmtMoney(activePer.pagu_anggaran, cBiaya.satuan)}</strong>${teralokasi > 0 ? ` (sudah teralokasi <strong>${fmtMoney(teralokasi, cBiaya.satuan)}</strong>, sisa tersedia <strong>${fmtMoney(sisaAwal, cBiaya.satuan)}</strong>)` : ''}: sebanyak <strong>${countFit} dari ${list.length}</strong> alternatif masuk alokasi perbaikan (total <strong>${fmtMoney(totalFit, cBiaya.satuan)}</strong>, sisa akhir <strong>${fmtMoney(left, cBiaya.satuan)}</strong>).</span>
          <a class="btn btn-secondary btn-sm" href="#pengesahan">Lanjut ke Pengesahan</a>
        </div>`
      : '';

    const oneAltWarn = list.length === 1
      ? `<div class="notice notice-warn" role="status"><span>Hanya terdapat 1 laporan pada periode ini. Tambahkan minimal 2 alternatif agar jarak terhadap solusi ideal A+ dan A− dapat dibandingkan.</span></div>`
      : '';

    return filterHtml + simPanel + incompleteBanner(inc) + oneAltWarn + summaryBar + table(head, rows, { highlightFirst: pgRank.page === 1 }) + pagerHtml('peringkat', pgRank);
  }, 'kabag_sarpras'],

  laporan: ['Laporan', () => {
    const editing = editAltId ? db.laporan.find(r => r.id_laporan === editAltId) : null;
    const katOpts = [...new Set([...db.kategori, editing?.kategori].filter(Boolean))];
    const gedungOpts = [...new Set([...db.gedung, ...db.laporan.map(r => r.gedung)].filter(Boolean))];
    const defaultPerId = editing?.id_periode || (Number(selectedPeriodeId) || db.periode[0]?.id_periode || 1);

    const formTitle = editing ? `Edit laporan: ${esc(judulLaporan(editing))}` : 'Tambah laporan kerusakan / alternatif baru';
    const formHtml = isStaf() ? `<section class="content-block">
      <h2>${formTitle}</h2>
      <form id="lapor" class="form-card">
        <div class="form-grid">
          <label class="field" for="lap-per">Periode pemeliharaan
            <select id="lap-per" name="id_periode" required>${db.periode.map(p => `<option value="${p.id_periode}"${p.id_periode === defaultPerId ? ' selected' : ''}>${esc(p.nama_periode)}</option>`).join('')}</select>
          </label>
          <label class="field" for="lap-woid">Nomor Work Order / WOID (otomatis)
            <input id="lap-woid" name="woid_display" value="${esc(editing?.woid || generateWoid(new Date().toISOString().slice(0, 10)))}" readonly disabled aria-describedby="woid-hint">
            <span id="woid-hint" class="field-hint">${editing ? 'Nomor Work Order ditetapkan sistem dan tidak dapat diubah.' : 'Dibuat otomatis oleh sistem saat laporan disimpan.'}</span>
          </label>
          <label class="field" for="lap-komp">Komponen / Fasilitas
            <input id="lap-komp" name="komponen" value="${esc(editing?.komponen || '')}" placeholder="Contoh: Lift, Stopkontak Listrik, AC Ruang Server" required>
          </label>
          <label class="field" for="lap-ged">Gedung (BuildingName, opsional)
            <input id="lap-ged" name="gedung" list="gedung-list" value="${esc(editing?.gedung || '')}" placeholder="Pilih atau ketik nama gedung">
          </label>
          <label class="field" for="lap-kat">Kategori fasilitas
            <select id="lap-kat" name="kategori">${katOpts.map(k => `<option value="${esc(k)}"${editing?.kategori === k ? ' selected' : ''}>${esc(k)}</option>`).join('')}</select>
          </label>
          <label class="field" for="lap-tgl">Tanggal laporan
            <input id="lap-tgl" name="tanggal_laporan" type="date" value="${esc(editing?.tanggal_laporan || new Date().toISOString().slice(0, 10))}" required>
          </label>
          <label class="field form-wide" for="lap-desk">Deskripsi kerusakan (WODescription)
            <input id="lap-desk" name="deskripsi_kerusakan" value="${esc(editing?.deskripsi_kerusakan || '')}" placeholder="Jelaskan kondisi riil hasil inspeksi lapangan dan lokasi ruang" required>
          </label>
        </div>
        <datalist id="gedung-list">${gedungOpts.map(v => `<option value="${esc(v)}">`).join('')}</datalist>
        <div class="form-footer">
          <span class="field-hint">${editing ? 'Mengubah detail laporan tidak menghapus penilaian yang sudah diisi.' : 'Pilih Simpan Laporan untuk menyimpan draf, atau Nilai untuk langsung menilai indikator.'}</span>
          <div class="form-actions-inline">
            ${editing ? btn('batalEditAlt', 0, 'Batal', 'btn btn-secondary') : ''}
            <button type="submit" class="btn btn-secondary" data-after="simpan">${editing ? 'Simpan perubahan' : 'Simpan Laporan'}</button>
            <button type="submit" class="btn" data-after="nilai">Nilai</button>
          </div>
        </div>
      </form>
    </section>` : '';

    const detailReport = viewDetailId ? db.laporan.find(r => r.id_laporan === viewDetailId) : null;
    const detailModalHtml = detailReport ? `<div class="modal-backdrop" data-modal-backdrop="1" role="dialog" aria-modal="true" aria-labelledby="detail-title">
      <div class="modal-dialog">
        <div class="modal-head">
          <div>
            <h2 id="detail-title">Rincian Penilaian: ${esc(judulLaporan(detailReport))}</h2>
            <p class="block-meta">WOID: ${esc(detailReport.woid || '—')} · Kategori: ${esc(detailReport.kategori)} · Tanggal: ${esc(detailReport.tanggal_laporan)} · Penginput: ${esc(getUser(detailReport.id_pengguna_input)?.nama || 'Staf')}</p>
          </div>
          <button type="button" class="modal-close" data-act="tutupDetail" data-id="0" aria-label="Tutup rincian">&times;</button>
        </div>
        <div class="modal-body">
          <div class="modal-desc-box">
            <div class="actions-cell" style="margin-bottom:6px">${badge(detailReport.status)}${detailReport.terkunci ? '<span class="badge Terkunci">Terkunci Final</span>' : ''}${isUrgent(detailReport) ? '<span class="urgent-tag">Kritis</span>' : ''}</div>
            <p>${esc(detailReport.deskripsi_kerusakan)}</p>
            ${detailReport.catatan ? `<p class="block-meta" style="margin-top:6px">Catatan: ${esc(detailReport.catatan)}</p>` : ''}
          </div>
          ${table(
      ['Kode', 'Kriteria', 'Indikator / Nilai', { label: 'Nilai Matriks X', cls: 'num-col' }],
      activeKriteria().map(k => {
        const val = valOf(detailReport, k);
        let desc = 'Belum diisi';
        if (val !== null) {
          if (k.tipe_input === 'rubrik' && Array.isArray(k.rubrik)) {
            const found = k.rubrik.find(o => o.skor === val) || k.rubrik[val - 1];
            desc = found ? `<strong>${esc(found.label)}</strong> — ${esc(found.deskripsi)}` : `Skor ${val}`;
          } else {
            desc = fmtMoney(val, k.satuan || 'IDR');
          }
        }
        return [esc(k.kode), esc(k.nama_kriteria), desc, fmtVal(k, val)];
      })
    )}
        </div>
        <div class="modal-foot">
          ${btn('tutupDetail', 0, 'Tutup', 'btn btn-secondary btn-sm')}
        </div>
      </div>
    </div>` : '';

    const q = qLap.trim().toLowerCase();
    const filtered = db.laporan.filter(r => {
      if (Number(selectedPeriodeId) && r.id_periode !== Number(selectedPeriodeId)) return false;
      if (fst && r.status !== fst) return false;
      if (!q) return true;
      return `${r.kode_alternatif} ${r.woid} ${r.komponen} ${r.gedung} ${r.kategori} ${r.deskripsi_kerusakan}`.toLowerCase().includes(q);
    });
    const hasFilter = Boolean(q || fst);

    const searchBar = `<div class="filter-bar">
      ${periodeSelect(true)}
      <label class="field" for="qLap">Cari laporan<input id="qLap" type="text" value="${esc(qLap)}" placeholder="Kode, WOID, komponen, gedung, deskripsi"></label>
      ${selectField('fst', 'Filter status', STATUS_LIST, fst)}
      ${hasFilter ? `<div class="filter-actions">${btn('resetLapFilter', 0, 'Reset', 'btn btn-secondary btn-sm')}</div>` : ''}
    </div>`;

    const pgLap = paginate('laporan', filtered, 10);
    const listHtml = filtered.length
      ? table(
        ['Kasus kerusakan', 'Kategori & Periode', 'Status & Catatan', { label: 'Aksi', cls: 'num-col' }],
        pgLap.slice.map(r => {
          const pObj = getPeriode(r.id_periode);
          const needScore = r.status === 'Baru' || (r.status !== 'Ditolak' && r.status !== 'Selesai' && !isComplete(r));
          const meta = `<div>${esc(r.kategori || '-')}</div><span class="cell-sub">${esc(pObj?.nama_periode || '-')}${r.tanggal_laporan ? ' · ' + esc(r.tanggal_laporan) : ''}</span>`;
          const info = `${badge(r.status)}<div class="cell-sub" style="margin-top:4px">${r.catatan ? esc(r.catatan) : (r.status === 'Baru' ? 'Menunggu inspeksi & penilaian' : r.status === 'Dinilai' ? 'Siap diperingkatkan & disahkan Kabag' : 'Tidak ada catatan tambahan')}</div>`;

          let mainAct = '';
          if (confirmDelAlt === r.id_laporan) {
            mainAct = `<span class="confirm-inline">Hapus? ${btn('yaHapusAlt', r.id_laporan, 'Ya, hapus', 'btn btn-danger btn-sm')}${btn('batalHapusAlt', 0, 'Batal', 'btn btn-secondary btn-sm')}</span>`;
          } else {
            const acts = [btn('lihatDetail', r.id_laporan, 'Rincian', 'btn btn-secondary btn-sm')];
            if (isStaf()) {
              if (!r.terkunci && (needScore || r.status === 'Dinilai')) {
                acts.push(btn('nilai', r.id_laporan, needScore && r.status !== 'Baru' ? 'Lengkapi nilai' : 'Nilai'));
              }
              if (r.status === 'Disetujui') acts.push(btn('kerja', r.id_laporan, 'Mulai kerjakan', 'btn btn-secondary btn-sm'));
              if (r.status === 'Dikerjakan') acts.push(btn('selesai', r.id_laporan, 'Tandai selesai'));
              if (!r.terkunci) {
                acts.push(btn('editAlt', r.id_laporan, 'Edit', 'btn btn-secondary btn-sm'));
                acts.push(btn('mintaHapusAlt', r.id_laporan, 'Hapus', 'btn btn-danger btn-sm'));
              }
            }
            mainAct = acts.join('');
          }
          return [titleCell(r), meta, info, `<div class="actions-cell" style="justify-content:flex-end">${mainAct}</div>`];
        })
      ) + pagerHtml('laporan', pgLap)
      : emptyState(
        hasFilter ? 'Tidak ada laporan yang cocok' : 'Belum ada laporan kerusakan',
        hasFilter ? 'Ubah kata kunci pencarian atau filter status untuk melihat laporan lain.' : 'Tambahkan laporan kerusakan fasilitas pertama melalui formulir di atas.',
        hasFilter ? btn('resetLapFilter', 0, 'Tampilkan semua laporan', 'btn btn-secondary btn-sm') : ''
      );

    return formHtml + `<section class="content-block"><div class="block-head"><h2>Daftar laporan kerusakan (Alternatif)</h2><span class="block-meta">${filtered.length} dari ${db.laporan.length} laporan</span></div>${searchBar}${listHtml}</section>` + detailModalHtml;
  }],

  nilai: ['', () => {
    const r = db.laporan.find(x => x.id_laporan === editNilaiId);
    if (!r) {
      return emptyState(
        'Belum ada laporan yang dipilih',
        'Pilih salah satu laporan dari menu Laporan untuk mengisi atau memperbarui penilaian indikator.',
        '<a class="btn btn-sm" href="#laporan">Buka Laporan</a>'
      );
    }
    if (r.terkunci) {
      return emptyState(
        'Penilaian terkunci oleh hasil Final',
        'Sesuai aturan audit basis data, penilaian laporan yang sudah disahkan pada perhitungan Final tidak dapat diubah agar hasil TOPSIS tetap dapat ditelusuri.',
        '<a class="btn btn-sm" href="#laporan">Kembali ke Laporan</a>'
      );
    }
    const ks = activeKriteria();
    if (!ks.length) {
      return emptyState('Belum ada kriteria aktif', 'Aktifkan minimal satu kriteria terlebih dahulu di menu Kriteria.');
    }
    return `<form id="skor" class="narrow-form">
      <div class="target-summary">${titleCell(r)}</div>
      ${ks.map(k => {
      const cur = valOf(r, k);
      return `<fieldset class="criterion-card">
          <legend>${esc(k.kode)}. ${esc(k.nama_kriteria)} (${k.jenis === 'cost' ? 'Cost' : 'Benefit'}, bobot ${k.bobot_default}%)</legend>
          ${k.tipe_input === 'rubrik' && Array.isArray(k.rubrik)
          ? `<div class="radio-list">${k.rubrik.map(o => `<label class="radio-option">
                <input type="radio" name="k_${esc(k.id_kriteria)}" value="${o.skor}"${cur === o.skor ? ' checked' : ''} required>
                <span class="radio-copy"><strong>Skor ${o.skor} — ${esc(o.label)}</strong>${o.deskripsi ? `<span class="radio-desc">${esc(o.deskripsi)}</span>` : ''}</span>
              </label>`).join('')}</div>`
          : `<label class="field" for="k_${esc(k.id_kriteria)}">Nominal ${k.satuan ? `(${esc(k.satuan)})` : '(angka)'} — wajib &gt; 0
                <input id="k_${esc(k.id_kriteria)}" name="k_${esc(k.id_kriteria)}" type="number" step="any" min="0.01" value="${cur ?? ''}" placeholder="Masukkan estimasi biaya${k.satuan ? ' dalam ' + esc(k.satuan) : ''}" required>
              </label>
              <p class="field-hint">Nilai nominal diinput langsung tanpa konversi skala dan harus lebih besar dari 0.</p>`}
        </fieldset>`;
    }).join('')}
      <div class="form-footer">
        <a class="btn btn-secondary" href="#laporan">Batal</a>
        <button type="submit">Simpan penilaian</button>
      </div>
    </form>`;
  }],

  kriteria: ['Kriteria', () => {
    ensureDraftK();
    const activeList = draftK.filter(k => k.aktif);
    const total = activeList.reduce((s, k) => s + (Number(k.bobot_default) || 0), 0);
    const rounded = Math.round(total * 1000) / 1000;
    const valid = activeList.length > 0 && Math.abs(total - 100) <= 0.001;
    const barPct = Math.min(100, Math.max(0, total));

    return `<form id="krit" class="narrow-form">
      <div id="weightSummary" class="weight-summary ${valid ? 'is-valid' : 'is-invalid'}" role="status" aria-live="polite">
        <div style="flex:1;min-width:180px;display:flex;flex-direction:column;gap:6px">
          <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
            <span>Total bobot kriteria aktif (<span id="weightActiveCount">${activeList.length}</span> dari ${draftK.length})</span>
            <strong id="weightTotal">${valid ? `${rounded}%` : `${rounded}% (harus 100%)`}</strong>
          </div>
          <div class="weight-bar" aria-hidden="true"><i id="weightBarFill" style="width:${barPct}%"></i></div>
        </div>
        ${btn('ratakanBobot', 0, 'Ratakan bobot', 'btn btn-secondary btn-sm')}
      </div>

      <div class="kriteria-toolbar">
        <span class="block-meta">Kelola kriteria C1–C6, status aktif, bobot default, dan rubrik konversi skor lalu tekan <strong>Simpan kriteria</strong>.</span>
        ${btn('tambahKrit', 0, 'Tambah kriteria', 'btn btn-sm')}
      </div>

      ${draftK.map((k, j) => {
        const used = isKriteriaUsed(k.id_kriteria);
        return `<div class="criterion-card${k.aktif ? '' : ' is-inactive'}">
        <div class="criterion-head">
          <div class="actions-cell">
            <span class="criterion-code">${esc(k.kode || `C${j + 1}`)}</span>
            <label class="toggle-inline"><input type="checkbox" id="aktif${j}" data-aktif-idx="${j}"${k.aktif ? ' checked' : ''}><span>Aktif</span></label>
          </div>
          <div class="criterion-actions">
            ${j > 0 ? btn('naikKrit', j, 'Naik', 'btn btn-secondary btn-sm') : ''}
            ${j < draftK.length - 1 ? btn('turunKrit', j, 'Turun', 'btn btn-secondary btn-sm') : ''}
            ${draftK.length > 1 ? (used ? `<button type="button" class="btn btn-secondary btn-sm" disabled title="Sudah dipakai pada penilaian/riwayat; nonaktifkan centang Aktif alih-alih menghapus">Terpakai</button>` : btn('hapusKrit', j, 'Hapus', 'btn btn-danger btn-sm')) : ''}
          </div>
        </div>
        <div class="kriteria-meta-grid">
          <label class="field" for="code${j}">Kode<input id="code${j}" name="code${j}" value="${esc(k.kode)}" maxlength="10" required></label>
          <label class="field" for="n${j}">Nama kriteria<input id="n${j}" name="n${j}" value="${esc(k.nama_kriteria)}" placeholder="Contoh: Tingkat Kerusakan" required></label>
        </div>
        <div class="kriteria-meta-grid-4">
          <label class="field" for="t${j}">Jenis<select id="t${j}" name="t${j}">
            <option value="benefit"${k.jenis === 'benefit' ? ' selected' : ''}>Benefit</option>
            <option value="cost"${k.jenis === 'cost' ? ' selected' : ''}>Cost</option>
          </select></label>
          <label class="field" for="w${j}">Bobot default (%)<input id="w${j}" name="w${j}" type="number" min="0" step="any" value="${k.bobot_default}" data-weight="1" required></label>
          <label class="field" for="tipe${j}">Tipe input<select id="tipe${j}" name="tipe${j}" data-tipe-idx="${j}">
            <option value="rubrik"${k.tipe_input === 'rubrik' ? ' selected' : ''}>Rubrik indikator (1–N)</option>
            <option value="nominal"${k.tipe_input === 'nominal' ? ' selected' : ''}>Nominal langsung</option>
          </select></label>
          <label class="field" for="peran${j}">Peran khusus<select id="peran${j}" name="peran${j}" data-peran-idx="${j}">
            <option value="umum"${k.peran_khusus === 'umum' ? ' selected' : ''}>Umum</option>
            <option value="biaya"${k.peran_khusus === 'biaya' ? ' selected' : ''}>Biaya (pagu anggaran)</option>
            <option value="keselamatan"${k.peran_khusus === 'keselamatan' ? ' selected' : ''}>Keselamatan (peringatan kritis)</option>
          </select></label>
        </div>
        ${k.tipe_input === 'rubrik' && Array.isArray(k.rubrik)
        ? `<div class="rubric-list">${k.rubrik.map((o, i) => `<div class="rubric-row-edit-2">
              <span class="rubric-score"><span class="rubric-dot" aria-hidden="true"></span>Skor ${i + 1}</span>
              <input id="rl${j}_${i}" name="rl${j}_${i}" value="${esc(o.label)}" aria-label="Label skor ${i + 1} ${esc(k.kode)}" placeholder="Label singkat (mis. Rusak Total)" required>
              <input id="rd${j}_${i}" name="rd${j}_${i}" value="${esc(o.deskripsi)}" aria-label="Deskripsi skor ${i + 1} ${esc(k.kode)}" placeholder="Deskripsi kondisi lapangan">
              ${k.rubrik.length > 2 ? `<button type="button" class="rubric-remove" data-act="hapusOpsi" data-id="${j}:${i}" aria-label="Hapus skor ${i + 1}">Hapus</button>` : '<span></span>'}
            </div>`).join('')}</div>
            <div class="rubric-footer">${btn('tambahOpsi', j, 'Tambah level skor', 'btn btn-secondary btn-sm')}</div>`
        : `<label class="field" for="sat${j}">Satuan nominal<input id="sat${j}" name="sat${j}" value="${esc(k.satuan)}" placeholder="Contoh: IDR, Rp, jam"></label>
             <p class="field-hint">Tipe nominal menerima angka positif (&gt; 0) langsung tanpa konversi rubrik.</p>`}
      </div>`;
      }).join('')}

      <div class="form-footer">
        ${btn('batalKrit', 0, 'Batal perubahan', 'btn btn-secondary')}
        <button type="submit">Simpan kriteria</button>
      </div>
    </form>`;
  }, 'kabag_sarpras'],

  pengesahan: ['Pengesahan', () => {
    if (!Number(selectedPeriodeId) && db.periode.length) selectedPeriodeId = db.periode[0].id_periode;
    const activePer = getCurrentPeriode();
    const list = poolByPeriode(activePer?.id_periode);
    const inc = incompleteCount(db.laporan.filter(r => !activePer || r.id_periode === activePer.id_periode));
    const cBiaya = costCrit();

    const topBar = `<div class="filter-bar">
      ${periodeSelect(false)}
      <div class="filter-actions">
        ${btn('buka', 0, bukaRumus ? 'Sembunyikan perhitungan TOPSIS' : 'Lihat 6 tahap perhitungan TOPSIS', 'btn btn-secondary btn-sm')}
      </div>
    </div>`;

    const calcHtml = bukaRumus ? hitung(list) : '';
    if (!list.length) {
      return topBar + incompleteBanner(inc) + calcHtml + emptyState(
        'Belum ada laporan siap disahkan pada periode ini',
        `Seluruh laporan berstatus Dinilai pada periode "${activePer?.nama_periode || '-'}" sudah diputuskan atau belum dilengkapi nilainya.`,
        '<a class="btn btn-secondary btn-sm" href="#riwayat">Buka Riwayat Perhitungan</a>'
      );
    }

    const t = topsis(list);
    const teralokasi = activePer ? allocatedCostByPeriode(activePer.id_periode) : 0;
    const sisaAwal = activePer ? remainingPaguByPeriode(activePer) : 0;
    let left = sisaAwal;
    const fitIds = [];
    const fitSet = new Set();
    t.sorted.forEach(({ r }) => {
      const cVal = cBiaya ? costOf(r) : 0;
      const fit = cBiaya ? cVal <= left : true;
      if (cBiaya && fit) { left -= cVal; fitIds.push(r.id_laporan); fitSet.add(r.id_laporan); }
      else if (!cBiaya) { fitIds.push(r.id_laporan); fitSet.add(r.id_laporan); }
    });

    const pgPeng = paginate('pengesahan', t.sorted, 10);
    const rows = pgPeng.slice.map(({ r, dp, dn, v }, idx) => {
      const n = (pgPeng.page - 1) * pgPeng.size + idx;
      const cVal = cBiaya ? costOf(r) : 0;
      const fit = fitSet.has(r.id_laporan);

      const errMsg = whyErr[r.id_laporan] || '';
      return [
        `<span class="rank-num">${n + 1}</span>`,
        titleCell(r),
        cBiaya ? `${fmtVal(cBiaya, cVal)}<div style="margin-top:4px"><span class="badge ${fit ? 'fit-ok' : 'fit-no'}">${fit ? 'Masuk Pagu' : 'Di Luar Pagu'}</span></div>` : '-',
        `<div class="score-stack"><span class="score-val">${f4(v)}</span><span class="cell-sub">D+: ${f4(dp)}</span><span class="cell-sub">D−: ${f4(dn)}</span></div>`,
        `<div class="decision-cell">
          <div class="actions-cell">
            ${btn('Setuju', r.id_laporan, 'Setujui', 'btn btn-sm')}
            ${btn('Tunda', r.id_laporan, 'Tunda', 'btn btn-secondary btn-sm')}
            ${btn('Tolak', r.id_laporan, 'Tolak', 'btn btn-danger btn-sm')}
          </div>
          <label class="sr-only" for="why${r.id_laporan}">Alasan keputusan untuk ${esc(judulLaporan(r))}</label>
          <input id="why${r.id_laporan}" placeholder="Alasan (wajib jika tunda/tolak)"${errMsg ? ' aria-invalid="true"' : ''}>
          ${errMsg ? `<span class="inline-error" role="alert">${esc(errMsg)}</span>` : ''}
        </div>`
      ];
    });

    const batchPanel = `<div class="panel">
      <div class="block-head">
        <div>
          <h2>Pengesahan Daftar Final Periode (Batch)</h2>
          <p class="block-meta">Mengesahkan <strong>${fitIds.length} alternatif teratas</strong> yang masuk sisa pagu tersedia (<strong>${fmtMoney(sisaAwal, cBiaya?.satuan)}</strong>${teralokasi > 0 ? ` dari pagu ${fmtMoney(activePer?.pagu_anggaran || 0, cBiaya?.satuan)}, teralokasi ${fmtMoney(teralokasi, cBiaya?.satuan)}` : ''}) menjadi berstatus <strong>Disetujui</strong>, menyimpan catatan <code>perhitungan (final)</code>, dan mengunci penilaian agar tetap dapat ditelusuri.</p>
        </div>
        ${btn('sahkanBatch', activePer?.id_periode || 0, `Sahkan Daftar Final (${fitIds.length} laporan)`, 'btn btn-sm')}
      </div>
    </div>`;

    return topBar + incompleteBanner(inc) + calcHtml + batchPanel +
      `<section class="content-block"><h2>Atau putuskan per laporan</h2>${table(['Peringkat', 'Kasus kerusakan', 'Estimasi & Pagu', 'Skor TOPSIS', 'Keputusan Individual'], rows, { highlightFirst: pgPeng.page === 1 })}${pagerHtml('pengesahan', pgPeng)}</section>`;
  }, 'kabag_sarpras'],

  riwayat: ['Riwayat', () => {
    if (!db.perhitungan.length) {
      return emptyState(
        'Belum ada riwayat perhitungan TOPSIS',
        'Simpan skenario simulasi bobot di menu Peringkat & Simulasi atau sahkan hasil di menu Pengesahan untuk merekam riwayat perhitungan.',
        '<a class="btn btn-sm" href="#peringkat">Buka Peringkat &amp; Simulasi</a>'
      );
    }

    const pgRiw = paginate('riwayat', db.perhitungan, 5);
    return `<div class="history-list">${pgRiw.slice.map(h => {
      const statusBadge = h.status === 'final'
        ? '<span class="badge Disetujui">Final (Disahkan)</span>'
        : '<span class="badge Dinilai">Simulasi</span>';

      const chipHtml = (h.bobot_perhitungan || []).map(b =>
        `<span class="chip">${esc(b.kode)} ${esc(b.nama_kriteria)} <b>${b.bobot_persen}%</b> (${f4(b.bobot_desimal)} · ${b.jenis === 'cost' ? 'Cost' : 'Benefit'})</span>`
      ).join('');

      const rankHead = [
        'Peringkat',
        'Alternatif',
        'WOID',
        { label: `Estimasi Biaya (${h.satuan_biaya || 'IDR'})`, cls: 'num-col' },
        { label: 'D+', cls: 'num-col' },
        { label: 'D−', cls: 'num-col' },
        { label: 'Nilai Vi', cls: 'num-col' },
        'Pagu & Keputusan'
      ];

      const rankRows = (h.hasil_perhitungan || []).map(x => [
        `<span class="rank-num">${x.peringkat}</span>`,
        esc(x.judul),
        esc(x.woid || '-'),
        fmtMoney(x.biaya, h.satuan_biaya || 'IDR'),
        f4(x.d_positif),
        f4(x.d_negatif),
        `<strong>${f4(x.nilai_preferensi)}</strong>`,
        `<div class="actions-cell">${x.masuk_pagu ? '<span class="badge fit-ok">Masuk Pagu</span>' : '<span class="badge fit-no">Di Luar Pagu</span>'}${badge(x.keputusan)}</div>${x.alasan ? `<div class="cell-sub">${esc(x.alasan)}</div>` : ''}`
      ]);

      return `<article class="history-card">
        <header class="history-header">
          ${statusBadge}
          <h2>${esc(h.nama_skenario)} — ${esc(h.nama_periode)}</h2>
          <time class="history-time">${esc(h.waktu_hitung)}</time>
        </header>
        <p class="history-reason">
          Dibuat oleh: <strong>${esc(h.dibuat_oleh)}</strong>
          ${h.disahkan_oleh ? ` · Disahkan oleh: <strong>${esc(h.disahkan_oleh)}</strong> (${esc(h.waktu_disahkan)})` : ''}
          · Pagu periode: <strong>${fmtMoney(h.pagu_anggaran, h.satuan_biaya || 'IDR')}</strong>${h.sisa_pagu_awal !== undefined && h.sisa_pagu_awal < h.pagu_anggaran ? ` (sisa tersedia saat hitung: <strong>${fmtMoney(h.sisa_pagu_awal, h.satuan_biaya || 'IDR')}</strong>)` : ''}
          ${h.catatan ? `<br>Catatan: ${esc(h.catatan)}` : ''}
        </p>
        <div class="chips">${chipHtml}</div>
        <details${h.status === 'final' ? ' open' : ''}>
          <summary>Lihat hasil perhitungan TOPSIS (${(h.hasil_perhitungan || []).length} alternatif)</summary>
          ${table(rankHead, rankRows, { highlightFirst: true })}
        </details>
      </article>`;
    }).join('')}</div>${pagerHtml('riwayat', pgRiw, [5, 10, 20])}`;
  }, 'kabag_sarpras'],

  pengaturan: ['Pengaturan', () => {
    const cBiaya = costCrit();
    const satuanBiaya = cBiaya?.satuan || 'IDR';

    const periodeRows = db.periode.map(p => {
      const jmlLap = db.laporan.filter(r => r.id_periode === p.id_periode).length;
      return [
        `<strong>${esc(p.nama_periode)}</strong>`,
        `${esc(p.tanggal_mulai || '-')} s/d ${esc(p.tanggal_selesai || '-')}`,
        fmtMoney(p.pagu_anggaran, satuanBiaya),
        `${jmlLap} laporan`,
        `<div class="actions-cell" style="justify-content:flex-end">${db.periode.length > 1 && jmlLap === 0 ? btn('hapusPeriode', p.id_periode, 'Hapus', 'btn btn-danger btn-sm') : '<span class="field-hint">Aktif / terpakai</span>'}</div>`
      ];
    });

    const katTags = db.kategori.map(k => `<span class="tag-item">${esc(k)}<button type="button" class="tag-del" data-act="hapusKat" data-id="${esc(k)}" aria-label="Hapus kategori ${esc(k)}">&times;</button></span>`).join('');
    const gedungTags = db.gedung.map(g => `<span class="tag-item">${esc(g)}<button type="button" class="tag-del" data-act="hapusGedung" data-id="${esc(g)}" aria-label="Hapus gedung ${esc(g)}">&times;</button></span>`).join('');

    const resetBtn = confirmReset === 'reset'
      ? `<span class="confirm-inline">Kembalikan data sampel proposal? ${btn('yaReset', 0, 'Ya, reset', 'btn btn-danger btn-sm')}${btn('batalReset', 0, 'Batal', 'btn btn-secondary btn-sm')}</span>`
      : btn('mintaReset', 0, 'Reset ke data sampel Proposal', 'btn btn-secondary btn-sm');

    const clearBtn = confirmReset === 'clear'
      ? `<span class="confirm-inline">Hapus semua laporan &amp; riwayat? ${btn('yaKosongkan', 0, 'Ya, kosongkan', 'btn btn-danger btn-sm')}${btn('batalReset', 0, 'Batal', 'btn btn-secondary btn-sm')}</span>`
      : btn('mintaKosongkan', 0, 'Kosongkan semua laporan', 'btn btn-danger btn-sm');

    return `<section class="panel">
      <div>
        <h2>Periode Pemeliharaan &amp; Pagu Anggaran (${esc(satuanBiaya)})</h2>
        <p class="block-meta">Sesuai tabel <code>periode_pemeliharaan</code> pada ERD: setiap periode memiliki rentang tanggal dan pagu anggarannya sendiri.</p>
      </div>
      <form id="formPeriode" class="form-grid">
        <label class="field" for="per-nama">Nama periode<input id="per-nama" name="nama_periode" placeholder="Contoh: Pemeliharaan Q2 2026" required></label>
        <label class="field" for="per-pagu">Pagu anggaran (${esc(satuanBiaya)})<input id="per-pagu" name="pagu_anggaran" type="number" min="0" step="100000" value="100000000" required></label>
        <label class="field" for="per-mulai">Tanggal mulai<input id="per-mulai" name="tanggal_mulai" type="date" required></label>
        <label class="field" for="per-selesai">Tanggal selesai<input id="per-selesai" name="tanggal_selesai" type="date" required></label>
        <div class="form-wide" style="display:flex;justify-content:flex-end">
          <button type="submit">Tambah periode</button>
        </div>
      </form>
      ${table(['Nama Periode', 'Rentang Tanggal', { label: 'Pagu Anggaran', cls: 'num-col' }, 'Jumlah Laporan', { label: 'Aksi', cls: 'num-col' }], periodeRows)}
    </section>

    <div class="settings-grid">
      <section class="panel">
        <div>
          <h2>Kategori Fasilitas</h2>
          <p class="block-meta">Tabel master <code>kategori_fasilitas</code> (Subbab 2.5 proposal).</p>
        </div>
        <form id="formKat" class="inline-add">
          <label class="sr-only" for="newKat">Nama kategori baru</label>
          <input id="newKat" name="kat" placeholder="Tambah kategori baru (mis. Proteksi Kebakaran)" required>
          <button type="submit">Tambah</button>
        </form>
        <div class="tag-list">${katTags || '<span class="field-hint">Belum ada kategori.</span>'}</div>
      </section>

      <section class="panel">
        <div>
          <h2>Master Gedung (BuildingName)</h2>
          <p class="block-meta">Tabel master <code>gedung</code> sebagai saran lokasi pada formulir laporan.</p>
        </div>
        <form id="formGedung" class="inline-add">
          <label class="sr-only" for="newGedung">Nama gedung baru</label>
          <input id="newGedung" name="gedung" placeholder="Tambah gedung baru (mis. Killam Library)" required>
          <button type="submit">Tambah</button>
        </form>
        <div class="tag-list">${gedungTags || '<span class="field-hint">Belum ada gedung tersimpan.</span>'}</div>
      </section>
    </div>

    <section class="panel">
      <div>
        <h2>Cadangan &amp; Manajemen Data</h2>
        <p class="block-meta">Ekspor seluruh entitas (periode, gedung, kategori, kriteria, laporan, dan riwayat perhitungan) ke file JSON.</p>
      </div>
      <div class="data-actions">
        ${btn('eksporJson', 0, 'Ekspor data (JSON)', 'btn btn-sm')}
        <label class="file-btn">Impor data (JSON)<input id="imporFile" type="file" accept="application/json,.json" aria-label="Pilih file JSON untuk diimpor"></label>
        ${resetBtn}
        ${clearBtn}
      </div>
    </section>`;
  }, 'kabag_sarpras']
};

function hitung(list) {
  if (!list.length) {
    return emptyState('Perhitungan belum tersedia', 'Tambahkan minimal satu laporan berstatus Dinilai dengan nilai kriteria lengkap agar matriks TOPSIS dapat dihitung.');
  }
  const t = topsis(list);
  const head = ['Alternatif', ...t.ks.map(k => `${k.kode} (${k.jenis === 'cost' ? 'Cost' : 'Ben'})`)];
  const renderMatrix = (heading, M, fmtFn) => `<div class="calc-block"><h3>${heading}</h3>${table(head, M.map((row, i) => [esc(judulLaporan(list[i])), ...row.map(fmtFn)]))}</div>`;

  return `<div class="calc-stack">
    ${renderMatrix('1. Matriks Keputusan (X)', t.X, (v, j) => fmtVal(t.ks[j], v))}
    <div class="calc-block"><h3>2. Vektor Pembagi Normalisasi &amp; Matriks Ternormalisasi (R)</h3>
      ${table(head, [
    ['<strong>Pembagi √(Σx²)</strong>', ...t.den.map(v => `<strong>${f4(v)}</strong>`)],
    ...t.R.map((row, i) => [esc(judulLaporan(list[i])), ...row.map(f4)])
  ])}
    </div>
    <div class="calc-block"><h3>3. Bobot (w) &amp; Matriks Ternormalisasi Terbobot (Y)</h3>
      ${table(head, [
    ['<strong>Bobot wj (Σw = 1)</strong>', ...t.wNorm.map((w, j) => `<strong>${f4(w)} (${t.wRaw[j]}%)</strong>`)],
    ...t.Y.map((row, i) => [esc(judulLaporan(list[i])), ...row.map(f4)])
  ])}
    </div>
    <div class="calc-block"><h3>4. Solusi Ideal Positif (A+) dan Solusi Ideal Negatif (A−)</h3>
      ${table(head, [['A+ (Ideal Positif)', ...t.pos.map(f4)], ['A− (Ideal Negatif)', ...t.neg.map(f4)]])}
    </div>
    <div class="calc-block"><h3>5 &amp; 6. Jarak Euclidean (D+, D−) dan Nilai Preferensi (Vi)</h3>
      ${table(['Peringkat', 'Alternatif', { label: 'D+', cls: 'num-col' }, { label: 'D−', cls: 'num-col' }, { label: 'Nilai Vi', cls: 'num-col' }], t.sorted.map((x, idx) => [idx + 1, esc(judulLaporan(x.r)), f6(x.dp), f6(x.dn), `<strong>${f6(x.v)}</strong>`]), { highlightFirst: true })}
    </div>
  </div>`;
}

function updateWeightSummary() {
  const el = $('#weightSummary');
  const totEl = $('#weightTotal');
  const actEl = $('#weightActiveCount');
  const barEl = $('#weightBarFill');
  if (!el || !totEl || !draftK) return;
  let sum = 0;
  let activeCount = 0;
  draftK.forEach((_, j) => {
    const isAct = $(`#aktif${j}`)?.checked ?? true;
    if (isAct) {
      activeCount++;
      sum += Number($(`#w${j}`)?.value || 0);
    }
  });
  const rounded = Math.round(sum * 1000) / 1000;
  const valid = activeCount > 0 && Math.abs(sum - 100) <= 0.001;
  totEl.textContent = valid ? `${rounded}%` : `${rounded}% (harus 100%)`;
  if (actEl) actEl.textContent = String(activeCount);
  if (barEl) barEl.style.width = `${Math.min(100, Math.max(0, sum))}%`;
  el.classList.toggle('is-valid', valid);
  el.classList.toggle('is-invalid', !valid);
}

const EYE_OPEN_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.4 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"/><path d="M6.61 6.61A18.5 18.5 0 0 0 2 12s3.6 7 10 7a10.4 10.4 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>';

function render() {
  document.body.classList.toggle('out', !currentUser);
  if (!currentUser) {
    document.body.classList.remove('modal-open');
    setMenu(false);
    $('#main').innerHTML = `<div class="auth-shell">
      <div class="auth-head">
        <span class="auth-brand">SPK Prioritas Perbaikan Fasilitas Kampus</span>
        <h1>Masuk ke sistem</h1>
        <p class="page-subtitle">Sistem Pendukung Keputusan metode TOPSIS — Kelompok JoFaMi.</p>
      </div>
      <div class="auth-card">
        <form id="login" class="auth-form">
          <label class="field" for="login-user">Username
            <input id="login-user" name="username" type="text" autocomplete="username" placeholder="staf atau kabag" required>
          </label>
          <label class="field" for="pw">Password
            <span class="pw-group">
              <input id="pw" name="pw" type="password" autocomplete="current-password" placeholder="Masukkan password" required>
              <button type="button" class="pw-toggle" data-act="mata" data-id="0" aria-pressed="false" aria-label="Tampilkan password">${EYE_OPEN_SVG}</button>
            </span>
          </label>
          <p id="err" class="auth-error" role="alert"></p>
          <button type="submit" class="btn-block">Masuk</button>
        </form>
        <div class="auth-divider"><span>atau masuk cepat</span></div>
        <div class="auth-quick">
          ${btn('cepat', 'staf', 'Staf Teknisi', 'btn btn-secondary')}
          ${btn('cepat', 'kabag', 'Kabag Sarpras', 'btn btn-secondary')}
        </div>
      </div>
      <p class="auth-note">Akun demo<br>Staf Teknisi: <code>staf</code> / <code>staf123</code> &middot; Kabag Sarpras: <code>kabag</code> / <code>kabag123</code></p>
    </div>`;
    return;
  }

  let id = location.hash.slice(1);
  let p = pages[id];
  if (!p || (p[2] && p[2] !== currentUser.peran)) p = pages[id = 'dashboard'];
  if (id !== 'kriteria') draftK = null;
  if (id !== 'laporan') viewDetailId = 0;

  const navItems = Object.entries(pages)
    .filter(([, pg]) => pg[0] && (!pg[2] || pg[2] === currentUser.peran))
    .map(([k, pg]) => `<a href="#${k}"${k === id ? ' aria-current="page"' : ''}>${pg[0]}</a>`)
    .join('');

  $('#nav').innerHTML = navItems;
  $('#navMobile').innerHTML = navItems;
  $('#who').innerHTML = `<span class="role-chip">${esc(roleLabel(currentUser.peran))}</span>${btn('keluar', 0, 'Keluar', 'btn btn-quiet btn-sm')}`;
  $('#whoMobile').innerHTML = `<span>Masuk sebagai <strong>${esc(currentUser.nama)}</strong> (${esc(roleLabel(currentUser.peran))})</span>${btn('keluar', 0, 'Keluar', 'btn btn-secondary btn-sm')}`;

  const heading = p[0] || 'Penilaian Kondisi Lapangan';
  const subtitle = pageMeta[id] || '';
  $('#main').innerHTML = `<section class="page-section">
    <header class="page-header">
      <div class="page-header-top">
        <div>
          <h1>${heading}</h1>
          ${subtitle ? `<p class="page-subtitle">${subtitle}</p>` : ''}
        </div>
      </div>
    </header>
    ${noticeHtml()}
    ${p[1]()}
  </section>`;
  document.body.classList.toggle('modal-open', Boolean(viewDetailId && id === 'laporan'));
}

document.addEventListener('change', e => {
  if (e.target.id === 'per') {
    selectedPeriodeId = Number(e.target.value) || 0;
  } else if (e.target.id === 'lap-tgl' && !editAltId) {
    const wEl = $('#lap-woid');
    if (wEl) wEl.value = generateWoid(e.target.value);
    return;
  } else if (e.target.id === 'fk') {
    fk = e.target.value;
    if (pageState.dashQueue) pageState.dashQueue.page = 1;
  } else if (e.target.id === 'fg') {
    fg = e.target.value;
    if (pageState.dashQueue) pageState.dashQueue.page = 1;
  } else if (e.target.id === 'fst') {
    fst = e.target.value;
    if (pageState.laporan) pageState.laporan.page = 1;
  } else if (e.target.dataset.pageSize) {
    const pKey = e.target.dataset.pageSize;
    pageState[pKey] = { page: 1, size: Math.max(1, Number(e.target.value) || 10) };
  } else if (e.target.id === 'pagu') {
    const activePer = getCurrentPeriode();
    if (activePer) {
      activePer.pagu_anggaran = Math.max(0, Number(e.target.value) || 0);
      save();
    }
  } else if (e.target.dataset.aktifIdx !== undefined) {
    syncDraftKFromDom();
    updateWeightSummary();
    return render();
  } else if (e.target.dataset.tipeIdx !== undefined) {
    syncDraftKFromDom();
    const idx = Number(e.target.dataset.tipeIdx);
    const k = draftK[idx];
    if (k) {
      k.tipe_input = e.target.value;
      if (k.tipe_input === 'rubrik') {
        k.rubrik = Array.isArray(k.rubrik) && k.rubrik.length >= 2 ? k.rubrik : [
          { skor: 1, label: 'Sangat Rendah', deskripsi: '' },
          { skor: 2, label: 'Rendah', deskripsi: '' },
          { skor: 3, label: 'Sedang', deskripsi: '' },
          { skor: 4, label: 'Tinggi', deskripsi: '' },
          { skor: 5, label: 'Sangat Tinggi', deskripsi: '' }
        ];
        k.satuan = '';
      } else {
        k.rubrik = null;
        if (!k.satuan) k.satuan = 'IDR';
      }
    }
  } else if (e.target.dataset.peranIdx !== undefined) {
    syncDraftKFromDom();
    const idx = Number(e.target.dataset.peranIdx);
    const newRole = e.target.value;
    if (newRole !== 'umum') {
      draftK.forEach((k, i) => { if (i !== idx && k.peran_khusus === newRole) k.peran_khusus = 'umum'; });
    }
    draftK[idx].peran_khusus = newRole;
  } else if (e.target.dataset.simWeight !== undefined) {
    const kid = e.target.dataset.simWeight;
    const sw = getSimWeights();
    sw[kid] = Math.max(0, Number(e.target.value) || 0);
  } else if (e.target.id === 'imporFile') {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.kriteria) || !parsed.kriteria.length || !Array.isArray(parsed.laporan)) {
          throw new Error('Struktur JSON tidak sesuai.');
        }
        db = migrate(parsed);
        draftK = null;
        simWeights = null;
        selectedPeriodeId = db.periode[0]?.id_periode || 0;
        fk = ''; fg = ''; fst = ''; qLap = ''; viewDetailId = 0;
        save();
        notice = { type: 'ok', text: `Data berhasil diimpor (${db.kriteria.length} kriteria, ${db.laporan.length} laporan, ${db.periode.length} periode).` };
      } catch {
        notice = { type: 'err', text: 'Gagal mengimpor file JSON. Pastikan file berasal dari ekspor SPK versi ini.' };
      }
      render();
    };
    reader.readAsText(file);
    return;
  } else return;
  render();
});

document.addEventListener('input', e => {
  if (e.target.dataset.weight) updateWeightSummary();
  if (e.target.id === 'simScenario') {
    simScenarioName = e.target.value;
    return;
  }
  if (e.target.id === 'qLap') {
    qLap = e.target.value;
    if (pageState.laporan) pageState.laporan.page = 1;
    const caret = e.target.selectionStart;
    render();
    const inp = $('#qLap');
    if (inp) { inp.focus(); try { inp.setSelectionRange(caret, caret); } catch { } }
    return;
  }
  if (e.target.id && e.target.id.startsWith('why')) {
    const wid = e.target.id.slice(3);
    if (whyErr[wid] && e.target.value.trim()) {
      delete whyErr[wid];
      e.target.removeAttribute('aria-invalid');
      const errSpan = e.target.parentElement.querySelector('.inline-error');
      if (errSpan) errSpan.remove();
    }
  }
});

document.addEventListener('click', e => {
  const toggle = e.target.closest('#menuToggle');
  if (toggle) {
    setMenu($('#mobileDrawer').hidden);
    return;
  }

  if (e.target.closest('#navMobile a') || e.target.closest('#nav a') || e.target.closest('.brand')) {
    notice = null;
    confirmDelAlt = 0;
    confirmReset = '';
    viewDetailId = 0;
    setMenu(false);
    return;
  }

  if (e.target.matches('[data-modal-backdrop]')) {
    viewDetailId = 0;
    return render();
  }

  const trigger = e.target.closest('[data-act]');
  if (!trigger) return;
  const { act, id } = trigger.dataset;

  if (act === 'tutupNotif') { notice = null; return render(); }
  if (act === 'tutupDetail') { viewDetailId = 0; return render(); }
  if (act === 'lihatDetail') { viewDetailId = Number(id); return render(); }
  if (act === 'goPage') {
    const [pKey, pNum] = String(id).split(':');
    const cur = pageState[pKey] || { page: 1, size: 10 };
    pageState[pKey] = { ...cur, page: Math.max(1, Number(pNum) || 1) };
    render();
    return;
  }

  if (act === 'mata') {
    const i = $('#pw');
    const show = i.type === 'password';
    i.type = show ? 'text' : 'password';
    trigger.innerHTML = show ? EYE_OFF_SVG : EYE_OPEN_SVG;
    trigger.setAttribute('aria-pressed', String(show));
    trigger.setAttribute('aria-label', show ? 'Sembunyikan password' : 'Tampilkan password');
    return;
  }

  if (act === 'cepat') {
    currentUser = db.pengguna.find(u => u.username === id) || db.pengguna[0];
    notice = null; whyErr = {}; editAltId = 0; viewDetailId = 0; confirmDelAlt = 0; confirmReset = ''; draftK = null; simWeights = null;
    location.hash = 'dashboard';
    return render();
  }

  if (act === 'resetFilter') { fk = ''; fg = ''; return render(); }
  if (act === 'resetLapFilter') { qLap = ''; fst = ''; return render(); }
  if (act === 'sahkan') { notice = null; location.hash = 'pengesahan'; return; }
  if (act === 'buka') { bukaRumus = !bukaRumus; return render(); }

  if (act === 'keluar') {
    currentUser = null; bukaRumus = false; fk = ''; fg = ''; qLap = ''; fst = '';
    notice = null; whyErr = {}; editAltId = 0; viewDetailId = 0; confirmDelAlt = 0; confirmReset = ''; draftK = null; simWeights = null;
    setMenu(false); location.hash = '';
    return render();
  }

  /* Simulasi bobot actions (Peringkat) */
  if (act === 'ratakanSim') {
    const ks = activeKriteria();
    const sw = getSimWeights();
    const n = ks.length;
    if (n) {
      const each = Math.floor((100 / n) * 100) / 100;
      let acc = 0;
      ks.forEach((k, i) => {
        if (i === n - 1) sw[k.id_kriteria] = Math.round((100 - acc) * 100) / 100;
        else { sw[k.id_kriteria] = each; acc += each; }
      });
    }
    return render();
  }

  if (act === 'resetSim') {
    resetSimWeights();
    notice = { type: 'ok', text: 'Bobot simulasi dikembalikan ke bobot default.' };
    return render();
  }

  if (act === 'terapkanSim') {
    const ks = activeKriteria();
    const sw = getSimWeights();
    const sum = ks.reduce((s, k) => s + (Number(sw[k.id_kriteria]) || 0), 0);
    if (Math.abs(sum - 100) > 0.001) {
      notice = { type: 'err', text: 'Total bobot simulasi harus tepat 100% sebelum diterapkan.' };
      return render();
    }
    ks.forEach(k => { k.bobot_default = Number(sw[k.id_kriteria]); });
    save();
    notice = { type: 'ok', text: 'Bobot simulasi berhasil diterapkan sebagai bobot default kriteria.' };
    return render();
  }

  if (act === 'simpanSimulasi') {
    const activePer = getCurrentPeriode();
    const list = poolByPeriode(activePer?.id_periode);
    const ks = activeKriteria();
    const sw = getSimWeights();
    const sum = ks.reduce((s, k) => s + (Number(sw[k.id_kriteria]) || 0), 0);
    if (!list.length) {
      notice = { type: 'err', text: 'Tidak ada laporan lengkap pada periode ini untuk disimulasikan.' };
      return render();
    }
    if (Math.abs(sum - 100) > 0.001) {
      notice = { type: 'err', text: 'Total bobot simulasi harus tepat 100%.' };
      return render();
    }
    const t = topsis(list, sw);
    recordCalculation({
      status: 'simulasi',
      periodeObj: activePer,
      list,
      t,
      weightsMap: sw,
      namaSkenario: simScenarioName.trim() || 'Simulasi Penyesuaian Bobot'
    });
    simScenarioName = '';
    save();
    notice = { type: 'ok', text: 'Hasil simulasi TOPSIS berhasil disimpan ke Riwayat Perhitungan.' };
    return render();
  }

  /* Pengesahan batch (Final sesuai ERD) */
  if (act === 'sahkanBatch') {
    const activePer = getPeriode(Number(id)) || getCurrentPeriode();
    const list = poolByPeriode(activePer?.id_periode);
    if (!list.length) {
      notice = { type: 'err', text: 'Tidak ada laporan siap disahkan pada periode ini.' };
      return render();
    }
    const t = topsis(list);
    const cBiaya = costCrit();
    const sisaAwal = activePer ? remainingPaguByPeriode(activePer) : 0;
    let left = sisaAwal;
    const decisionsMap = {};
    let approvedCount = 0;

    t.sorted.forEach(({ r }) => {
      const biaya = cBiaya ? costOf(r) : 0;
      const fit = cBiaya ? biaya <= left : true;
      if (cBiaya && fit) left -= biaya;
      if (fit) {
        r.status = 'Disetujui';
        r.terkunci = true;
        r.catatan = `Disahkan pada daftar final periode ${activePer?.nama_periode || ''}`.trim();
        decisionsMap[r.id_laporan] = { keputusan: 'Disetujui', alasan: 'Masuk alokasi sisa pagu periode' };
        approvedCount++;
      } else {
        r.catatan = 'Belum masuk sisa pagu anggaran periode saat pengesahan final.';
        decisionsMap[r.id_laporan] = { keputusan: 'Ditunda', alasan: 'Melebihi sisa pagu periode' };
      }
    });

    recordCalculation({
      status: 'final',
      periodeObj: activePer,
      list,
      t,
      namaSkenario: 'Pengesahan Daftar Final Periode',
      catatan: `${approvedCount} dari ${list.length} laporan disetujui dalam batas sisa pagu.`,
      decisionsMap,
      mode: 'batch'
    });
    save();
    notice = { type: 'ok', text: `Pengesahan Final tersimpan: ${approvedCount} laporan disetujui & penilaiannya dikunci. Lihat jejak lengkap di menu Riwayat.` };
    return render();
  }

  /* Dynamic Kriteria Builder actions */
  if (act === 'tambahKrit') {
    syncDraftKFromDom();
    const nextNum = draftK.length + 1;
    draftK.push({
      id_kriteria: uid('c'),
      kode: `C${nextNum}`,
      nama_kriteria: '',
      jenis: 'benefit',
      tipe_input: 'rubrik',
      satuan: '',
      bobot_default: 0,
      peran_khusus: 'umum',
      aktif: true,
      rubrik: [
        { skor: 1, label: 'Sangat Rendah', deskripsi: '' },
        { skor: 2, label: 'Rendah', deskripsi: '' },
        { skor: 3, label: 'Sedang', deskripsi: '' },
        { skor: 4, label: 'Tinggi', deskripsi: '' },
        { skor: 5, label: 'Sangat Tinggi', deskripsi: '' }
      ]
    });
    render();
    $(`#n${draftK.length - 1}`)?.focus();
    return;
  }

  if (act === 'hapusKrit') {
    syncDraftKFromDom();
    const target = draftK[Number(id)];
    if (target && isKriteriaUsed(target.id_kriteria)) {
      notice = { type: 'err', text: `Kriteria ${target.kode} sudah digunakan pada penilaian/riwayat perhitungan. Nonaktifkan centang "Aktif" alih-alih menghapusnya.` };
      return render();
    }
    if (draftK.length > 1) draftK.splice(Number(id), 1);
    return render();
  }

  if (act === 'naikKrit') {
    syncDraftKFromDom();
    const idx = Number(id);
    if (idx > 0) [draftK[idx - 1], draftK[idx]] = [draftK[idx], draftK[idx - 1]];
    return render();
  }

  if (act === 'turunKrit') {
    syncDraftKFromDom();
    const idx = Number(id);
    if (idx < draftK.length - 1) [draftK[idx], draftK[idx + 1]] = [draftK[idx + 1], draftK[idx]];
    return render();
  }

  if (act === 'tambahOpsi') {
    syncDraftKFromDom();
    const k = draftK[Number(id)];
    if (k && Array.isArray(k.rubrik)) {
      k.rubrik.push({ skor: k.rubrik.length + 1, label: '', deskripsi: '' });
    }
    render();
    $(`#rl${id}_${k.rubrik.length - 1}`)?.focus();
    return;
  }

  if (act === 'hapusOpsi') {
    syncDraftKFromDom();
    const [kj, oi] = id.split(':').map(Number);
    const k = draftK[kj];
    if (k && Array.isArray(k.rubrik) && k.rubrik.length > 2) {
      k.rubrik.splice(oi, 1);
      k.rubrik.forEach((o, i) => { o.skor = i + 1; });
    }
    return render();
  }

  if (act === 'ratakanBobot') {
    syncDraftKFromDom();
    const active = draftK.filter(k => k.aktif);
    const n = active.length;
    if (n) {
      const each = Math.floor((100 / n) * 100) / 100;
      let acc = 0;
      active.forEach((k, i) => {
        if (i === n - 1) k.bobot_default = Math.round((100 - acc) * 100) / 100;
        else { k.bobot_default = each; acc += each; }
      });
    }
    return render();
  }

  if (act === 'batalKrit') {
    draftK = clone(db.kriteria);
    notice = { type: 'ok', text: 'Perubahan kriteria dibatalkan.' };
    return render();
  }

  /* Dynamic Settings actions */
  if (act === 'hapusPeriode') {
    const pid = Number(id);
    const used = db.laporan.some(r => r.id_periode === pid);
    if (used || db.periode.length <= 1) {
      notice = { type: 'err', text: 'Periode tidak dapat dihapus karena masih memiliki laporan atau merupakan satu-satunya periode.' };
    } else {
      db.periode = db.periode.filter(p => p.id_periode !== pid);
      if (selectedPeriodeId === pid) selectedPeriodeId = db.periode[0]?.id_periode || 0;
      save();
      notice = { type: 'ok', text: 'Periode pemeliharaan berhasil dihapus.' };
    }
    return render();
  }

  if (act === 'hapusKat') {
    if (db.kategori.length <= 1) {
      notice = { type: 'err', text: 'Sisakan minimal satu kategori fasilitas.' };
    } else {
      db.kategori = db.kategori.filter(k => k !== id);
      save();
      notice = { type: 'ok', text: `Kategori "${id}" dihapus.` };
    }
    return render();
  }

  if (act === 'hapusGedung') {
    db.gedung = db.gedung.filter(g => g !== id);
    save();
    notice = { type: 'ok', text: `Gedung "${id}" dihapus dari daftar saran.` };
    return render();
  }

  if (act === 'eksporJson') {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `spk-fasilitas-topsis-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    notice = { type: 'ok', text: 'File JSON data berhasil diunduh.' };
    return render();
  }

  if (act === 'mintaReset') { confirmReset = 'reset'; return render(); }
  if (act === 'mintaKosongkan') { confirmReset = 'clear'; return render(); }
  if (act === 'batalReset') { confirmReset = ''; return render(); }

  if (act === 'yaReset') {
    db = makeDefaultDb();
    draftK = null; simWeights = null; confirmReset = '';
    selectedPeriodeId = db.periode[0]?.id_periode || 0;
    fk = ''; fg = ''; qLap = ''; fst = ''; editAltId = 0; viewDetailId = 0;
    save();
    notice = { type: 'ok', text: 'Seluruh data dikembalikan ke 6 kasus sampel Proposal v2 (IDR).' };
    return render();
  }

  if (act === 'yaKosongkan') {
    db.laporan = [];
    db.perhitungan = [];
    confirmReset = ''; fk = ''; fg = ''; qLap = ''; fst = ''; editAltId = 0; viewDetailId = 0;
    save();
    notice = { type: 'ok', text: 'Seluruh laporan dan riwayat perhitungan telah dikosongkan.' };
    return render();
  }

  /* Alternative edit/delete */
  if (act === 'editAlt') {
    const target = db.laporan.find(x => x.id_laporan === Number(id));
    if (target?.terkunci) {
      notice = { type: 'err', text: 'Laporan ini sudah terkunci oleh pengesahan Final.' };
      return render();
    }
    editAltId = Number(id);
    confirmDelAlt = 0;
    notice = null;
    render();
    $('#lap-komp')?.focus();
    window.scrollTo({ top: 0, behavior: 'auto' });
    return;
  }

  if (act === 'batalEditAlt') { editAltId = 0; return render(); }
  if (act === 'mintaHapusAlt') { confirmDelAlt = Number(id); return render(); }
  if (act === 'batalHapusAlt') { confirmDelAlt = 0; return render(); }

  if (act === 'yaHapusAlt') {
    const target = db.laporan.find(x => x.id_laporan === Number(id));
    if (target?.terkunci) {
      notice = { type: 'err', text: 'Laporan yang sudah disahkan pada hasil Final tidak dapat dihapus.' };
      confirmDelAlt = 0;
      return render();
    }
    db.laporan = db.laporan.filter(x => x.id_laporan !== Number(id));
    confirmDelAlt = 0;
    if (editAltId === Number(id)) editAltId = 0;
    if (viewDetailId === Number(id)) viewDetailId = 0;
    save();
    notice = { type: 'ok', text: `Laporan "${target ? judulLaporan(target) : ''}" berhasil dihapus.` };
    return render();
  }

  /* Alternative workflow actions */
  const r = db.laporan.find(x => x.id_laporan === Number(id));
  if (!r) return;

  if (act === 'nilai') {
    if (r.terkunci) {
      notice = { type: 'err', text: 'Penilaian laporan ini sudah dikunci oleh hasil Final.' };
      return render();
    }
    editNilaiId = r.id_laporan;
    notice = null;
    location.hash = 'nilai';
    return;
  }

  if (act === 'kerja') {
    r.status = 'Dikerjakan';
    notice = { type: 'ok', text: `Laporan "${judulLaporan(r)}" mulai dikerjakan.` };
  } else if (act === 'selesai') {
    r.status = 'Selesai';
    notice = { type: 'ok', text: `Laporan "${judulLaporan(r)}" ditandai selesai.` };
  } else if (['Setuju', 'Tunda', 'Tolak'].includes(act)) {
    const input = $('#why' + id);
    const alasan = input ? input.value.trim() : '';
    if (act !== 'Setuju' && !alasan) {
      whyErr[id] = `Isi alasan terlebih dahulu untuk ${act.toLowerCase()} laporan ini.`;
      render();
      $('#why' + id)?.focus();
      return;
    }
    delete whyErr[id];
    const activePer = getPeriode(r.id_periode) || getCurrentPeriode();
    const cBiaya = costCrit();
    if (act === 'Setuju' && cBiaya && activePer) {
      const sisa = remainingPaguByPeriode(activePer);
      const biaya = costOf(r);
      if (biaya > sisa && !alasan) {
        whyErr[id] = `Biaya (${fmtMoney(biaya, cBiaya.satuan)}) melebihi sisa pagu (${fmtMoney(sisa, cBiaya.satuan)}). Isi alasan persetujuan khusus jika tetap ingin menyetujui.`;
        render();
        $('#why' + id)?.focus();
        return;
      }
    }
    const snapPool = poolByPeriode(activePer?.id_periode);
    const t = topsis(snapPool);
    const statusMap = { Setuju: 'Disetujui', Tunda: 'Dinilai', Tolak: 'Ditolak' };
    const keputusanLabel = { Setuju: 'Disetujui', Tunda: 'Ditunda', Tolak: 'Ditolak' }[act];

    recordCalculation({
      status: act === 'Setuju' ? 'final' : 'simulasi',
      periodeObj: activePer,
      list: snapPool,
      t,
      namaSkenario: `Keputusan Individual (${keputusanLabel}): ${r.kode_alternatif}`,
      catatan: alasan || `Keputusan ${keputusanLabel} untuk ${judulLaporan(r)}`,
      decisionsMap: { [r.id_laporan]: { keputusan: keputusanLabel, alasan: alasan || `Keputusan individual ${keputusanLabel}` } },
      mode: 'individual'
    });

    r.status = statusMap[act];
    if (act === 'Setuju') r.terkunci = true;
    r.catatan = act === 'Tunda' ? 'Ditunda: ' + alasan : alasan;
    notice = { type: 'ok', text: `Keputusan untuk "${judulLaporan(r)}" dicatat sebagai ${keputusanLabel.toLowerCase()}.` };
  }
  save();
  render();
});

document.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const id = e.target.id;

  if (id === 'login') {
    const rawUser = String(d.username || '').trim().toLowerCase();
    const shortUser = rawUser.includes('@') ? rawUser.split('@')[0] : rawUser;
    const found = db.pengguna.find(u => u.username.toLowerCase() === rawUser || u.username.toLowerCase() === shortUser);
    if (!found || found.password !== d.pw) {
      $('#err').textContent = 'Username atau password salah.';
      return;
    }
    currentUser = found;
    notice = null; whyErr = {}; draftK = null; simWeights = null;
    location.hash = 'dashboard';
    return render();
  }

  if (id === 'lapor') {
    const id_periode = Number(d.id_periode) || db.periode[0]?.id_periode || 1;
    const komponen = String(d.komponen || '').trim();
    const gedung = String(d.gedung || '').trim();
    const kategori = String(d.kategori || '').trim();
    const tanggal_laporan = String(d.tanggal_laporan || '').trim();
    const deskripsi_kerusakan = String(d.deskripsi_kerusakan || '').trim();
    const goNilai = e.submitter?.dataset?.after === 'nilai';

    if (gedung && !db.gedung.includes(gedung)) db.gedung.push(gedung);
    if (kategori && !db.kategori.includes(kategori)) db.kategori.push(kategori);

    let savedId = editAltId;
    let savedTitle = '';

    if (editAltId) {
      const target = db.laporan.find(x => x.id_laporan === editAltId);
      if (target && !target.terkunci) {
        Object.assign(target, { id_periode, komponen, gedung, kategori, tanggal_laporan, deskripsi_kerusakan });
        savedTitle = judulLaporan(target);
        notice = {
          type: 'ok',
          text: goNilai
            ? `Perubahan laporan "${savedTitle}" disimpan. Lanjutkan mengisi penilaian indikator.`
            : `Perubahan laporan "${savedTitle}" berhasil disimpan.`
        };
      }
      editAltId = 0;
    } else {
      const autoWoid = generateWoid(tanggal_laporan);
      const newLap = {
        id_laporan: Date.now(),
        kode_alternatif: nextAltCode(),
        id_periode,
        gedung,
        kategori,
        id_pengguna_input: currentUser?.id_pengguna || 2,
        woid: autoWoid,
        komponen,
        deskripsi_kerusakan,
        tanggal_laporan,
        status: 'Baru',
        catatan: '',
        terkunci: false,
        penilaian: {}
      };
      db.laporan.push(newLap);
      savedId = newLap.id_laporan;
      savedTitle = judulLaporan(newLap);
      notice = {
        type: 'ok',
        text: goNilai
          ? `Laporan "${savedTitle}" (${autoWoid}) tersimpan. Silakan lengkapi penilaian indikator.`
          : `Laporan "${savedTitle}" (${autoWoid}) berhasil ditambahkan. Lanjutkan dengan mengisi penilaian indikator.`
      };
    }
    save();
    if (goNilai && savedId) {
      editNilaiId = savedId;
      location.hash = 'nilai';
    }
    return render();
  }

  if (id === 'skor') {
    const r = db.laporan.find(x => x.id_laporan === editNilaiId);
    if (!r || r.terkunci) return;
    const ks = activeKriteria();
    for (const k of ks) {
      const num = Number(d['k_' + k.id_kriteria]);
      if (!Number.isFinite(num) || (k.tipe_input === 'nominal' && num <= 0)) {
        notice = { type: 'err', text: `Nilai untuk ${k.kode} (${k.nama_kriteria}) harus berupa angka lebih besar dari 0.` };
        return render();
      }
    }
    r.penilaian = r.penilaian || {};
    ks.forEach(k => {
      const num = Number(d['k_' + k.id_kriteria]);
      r.penilaian[k.id_kriteria] = {
        skor_rubrik: k.tipe_input === 'rubrik' ? num : null,
        nilai: num
      };
    });
    if (r.status === 'Baru') r.status = 'Dinilai';
    notice = { type: 'ok', text: `Penilaian untuk "${judulLaporan(r)}" berhasil disimpan.` };
    save();
    location.hash = 'laporan';
    return render();
  }

  if (id === 'krit') {
    syncDraftKFromDom();
    if (draftK.some(k => !k.kode.trim() || !k.nama_kriteria.trim())) {
      notice = { type: 'err', text: 'Kode dan nama seluruh kriteria wajib diisi.' };
      render(); window.scrollTo({ top: 0, behavior: 'auto' }); return;
    }
    const codes = draftK.map(k => k.kode.trim().toUpperCase());
    if (new Set(codes).size !== codes.length) {
      notice = { type: 'err', text: 'Kode kriteria harus unik (tidak boleh duplikat).' };
      render(); window.scrollTo({ top: 0, behavior: 'auto' }); return;
    }
    const activeList = draftK.filter(k => k.aktif);
    if (!activeList.length) {
      notice = { type: 'err', text: 'Minimal satu kriteria harus berstatus Aktif.' };
      render(); window.scrollTo({ top: 0, behavior: 'auto' }); return;
    }
    const sum = activeList.reduce((s, k) => s + (Number(k.bobot_default) || 0), 0);
    if (Math.abs(sum - 100) > 0.001) {
      notice = { type: 'err', text: `Total bobot kriteria aktif saat ini ${Math.round(sum * 1000) / 1000}%. Sesuaikan atau tekan "Ratakan bobot".` };
      render(); window.scrollTo({ top: 0, behavior: 'auto' }); return;
    }
    if (draftK.some(k => k.tipe_input === 'rubrik' && (!Array.isArray(k.rubrik) || k.rubrik.length < 2 || k.rubrik.some(o => !o.label.trim())))) {
      notice = { type: 'err', text: 'Setiap kriteria rubrik wajib memiliki minimal 2 level skor dengan label terisi.' };
      render(); window.scrollTo({ top: 0, behavior: 'auto' }); return;
    }
    db.kriteria = draftK.map(k => ({
      ...k,
      kode: k.kode.trim().toUpperCase(),
      nama_kriteria: k.nama_kriteria.trim(),
      satuan: (k.satuan || '').trim(),
      bobot_default: Number(k.bobot_default),
      rubrik: k.tipe_input === 'rubrik'
        ? k.rubrik.map((o, i) => ({ skor: i + 1, label: o.label.trim(), deskripsi: (o.deskripsi || '').trim() }))
        : null
    }));
    draftK = null;
    simWeights = null;
    save();
    const inc = incompleteCount(db.laporan);
    notice = inc > 0
      ? { type: 'warn', text: `Kriteria disimpan (${activeList.length} aktif). Ada ${inc} laporan yang perlu dilengkapi nilainya.` }
      : { type: 'ok', text: `Kriteria dan bobot TOPSIS berhasil disimpan (${activeList.length} kriteria aktif).` };
    render(); window.scrollTo({ top: 0, behavior: 'auto' });
    return;
  }

  if (id === 'formPeriode') {
    const nama_periode = String(d.nama_periode || '').trim();
    const tanggal_mulai = String(d.tanggal_mulai || '').trim();
    const tanggal_selesai = String(d.tanggal_selesai || '').trim();
    const pagu_anggaran = Math.max(0, Number(d.pagu_anggaran) || 0);
    if (!nama_periode) return;
    if (tanggal_mulai && tanggal_selesai && tanggal_selesai < tanggal_mulai) {
      notice = { type: 'err', text: 'Tanggal selesai tidak boleh lebih awal dari tanggal mulai.' };
      return render();
    }
    const newPer = {
      id_periode: Date.now(),
      nama_periode,
      tanggal_mulai,
      tanggal_selesai,
      pagu_anggaran
    };
    db.periode.push(newPer);
    selectedPeriodeId = newPer.id_periode;
    save();
    notice = { type: 'ok', text: `Periode "${nama_periode}" berhasil ditambahkan.` };
    return render();
  }

  if (id === 'formKat') {
    const val = String(d.kat || '').trim();
    if (!val) return;
    if (db.kategori.some(k => k.toLowerCase() === val.toLowerCase())) {
      notice = { type: 'err', text: `Kategori "${val}" sudah ada.` };
    } else {
      db.kategori.push(val);
      save();
      notice = { type: 'ok', text: `Kategori "${val}" ditambahkan.` };
    }
    return render();
  }

  if (id === 'formGedung') {
    const val = String(d.gedung || '').trim();
    if (!val) return;
    if (db.gedung.some(g => g.toLowerCase() === val.toLowerCase())) {
      notice = { type: 'err', text: `Gedung "${val}" sudah ada.` };
    } else {
      db.gedung.push(val);
      save();
      notice = { type: 'ok', text: `Gedung "${val}" ditambahkan.` };
    }
    return render();
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (viewDetailId) {
      viewDetailId = 0;
      render();
      return;
    }
    const drawer = $('#mobileDrawer');
    if (drawer && !drawer.hidden) {
      setMenu(false);
      $('#menuToggle')?.focus();
    }
  }
});

addEventListener('resize', () => {
  if (window.innerWidth >= 960) setMenu(false);
});

addEventListener('hashchange', () => {
  setMenu(false);
  render();
});

render();
