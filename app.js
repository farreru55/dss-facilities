const rub = s => s.split('|');

const DEFAULT_KAT = ['Lift','Listrik','Perpipaan & toilet','AC','Penerangan','Lainnya'];
const DEFAULT_K = [
  { id:'c1', nama:'Tingkat kerusakan', jenis:'Benefit', bobot:20, tipe:'rubrik', satuan:'', peran:'umum', rubrik:rub('Kosmetik, fungsi normal|Kurang nyaman|Sebagian fungsi gagal|Fungsi utama terganggu parah|Rusak total') },
  { id:'c2', nama:'Dampak akademik', jenis:'Benefit', bobot:25, tipe:'rubrik', satuan:'', peran:'umum', rubrik:rub('Tidak mengganggu|Gangguan minimal|Perlu alternatif sementara|Kelas harus dipindah|Kegiatan dihentikan') },
  { id:'c3', nama:'Frekuensi penggunaan', jenis:'Benefit', bobot:10, tipe:'rubrik', satuan:'', peran:'umum', rubrik:rub('< 1x per minggu|1–2x per minggu|3–4x per minggu|Setiap hari kerja|Penuh setiap hari') },
  { id:'c4', nama:'Pengguna terdampak', jenis:'Benefit', bobot:15, tipe:'rubrik', satuan:'', peran:'umum', rubrik:rub('< 20 orang/hari|20–50 orang/hari|51–150 orang/hari|151–300 orang/hari|> 300 orang/hari') },
  { id:'c5', nama:'Estimasi biaya (Rp)', jenis:'Cost', bobot:10, tipe:'angka', satuan:'Rp', peran:'biaya', rubrik:null },
  { id:'c6', nama:'Risiko keselamatan', jenis:'Benefit', bobot:20, tipe:'rubrik', satuan:'', peran:'darurat', rubrik:rub('Tidak berisiko|Risiko rendah|Risiko sedang|Risiko tinggi|Berbahaya / kritis') }
];

const DEFAULT_SEED = [
  ['Lift','Lemarchant Place','Lift macet, 5 mahasiswa terjebak',[4,3,5,4,6931297,5],'Lift'],
  ['Stopkontak','LSC-Psychology','Stopkontak memercikkan api',[3,3,4,3,19069236,5],'Listrik'],
  ['Toilet','McCain Arts&SS','Toilet tersumbat',[3,2,5,4,48259503,3],'Perpipaan & toilet'],
  ['AC ruang server','Chase Building','AC ruang server bermasalah',[3,4,5,4,4801703,4],'AC'],
  ['Pipa air','Cox Institute, ruang 42','Kebocoran air',[4,3,3,2,36595418,4],'Perpipaan & toilet'],
  ['Ballast lampu','Goldberg lantai 2','Ganti ballast lampu',[2,2,4,3,34227429,2],'Penerangan']
].map(([fas,lok,desk,x,kat],i)=>({
  id: i + 1,
  fas, lok, desk, kat,
  vals: Object.fromEntries(DEFAULT_K.map((k,j) => [k.id, x[j]])),
  pelapor: '', tgl: '', per: 'Contoh', status: 'Dinilai', note: ''
}));

const DEFAULT_LOK = [...new Set(DEFAULT_SEED.map(r => r.lok))];
const DEFAULT_PAGU = 100000000;
const STATUS = ['Baru','Dinilai','Disetujui','Dikerjakan','Selesai','Ditolak'];
const AKUN = {'staf@kampus.test':['staf123','Staf'], 'kabag@kampus.test':['kabag123','Kabag']};

const clone = v => JSON.parse(JSON.stringify(v));
const makeDefaultDb = () => ({
  k: clone(DEFAULT_K),
  a: clone(DEFAULT_SEED),
  h: [],
  kat: [...DEFAULT_KAT],
  lok: [...DEFAULT_LOK],
  pagu: DEFAULT_PAGU
});

function migrate(raw) {
  if (!raw || typeof raw !== 'object') return makeDefaultDb();
  const base = makeDefaultDb();
  const rawK = Array.isArray(raw.k) && raw.k.length ? raw.k : base.k;
  const k = rawK.map((item, j) => {
    if (Array.isArray(item)) {
      const hasRub = Array.isArray(item[3]) && item[3].length > 0;
      return {
        id: 'c' + (j + 1),
        nama: String(item[0] || `Kriteria ${j + 1}`),
        jenis: item[1] === 'Cost' ? 'Cost' : 'Benefit',
        bobot: Number(item[2]) || 0,
        tipe: hasRub ? 'rubrik' : 'angka',
        satuan: !hasRub && j === 4 ? 'Rp' : '',
        peran: j === 4 ? 'biaya' : j === 5 ? 'darurat' : 'umum',
        rubrik: hasRub ? item[3].map(String) : null
      };
    }
    const isRub = item.tipe === 'rubrik' || (Array.isArray(item.rubrik) && item.rubrik.length > 0 && item.tipe !== 'angka');
    return {
      id: String(item.id || ('c' + (j + 1))),
      nama: String(item.nama || `Kriteria ${j + 1}`),
      jenis: item.jenis === 'Cost' ? 'Cost' : 'Benefit',
      bobot: Number(item.bobot) || 0,
      tipe: isRub ? 'rubrik' : 'angka',
      satuan: String(item.satuan || ''),
      peran: ['biaya','darurat'].includes(item.peran) ? item.peran : 'umum',
      rubrik: isRub ? (Array.isArray(item.rubrik) && item.rubrik.length >= 2 ? item.rubrik.map(String) : ['Sangat rendah','Rendah','Sedang','Tinggi','Sangat tinggi']) : null
    };
  });

  const rawA = Array.isArray(raw.a) ? raw.a : [];
  const a = rawA.map((r, i) => {
    let vals = null;
    if (r.vals && typeof r.vals === 'object') {
      vals = { ...r.vals };
    } else if (Array.isArray(r.x)) {
      vals = {};
      r.x.forEach((v, j) => { if (k[j]) vals[k[j].id] = Number(v); });
    }
    return {
      id: Number(r.id) || (i + 1),
      fas: String(r.fas || ''),
      lok: String(r.lok || ''),
      desk: String(r.desk || ''),
      kat: String(r.kat || 'Lainnya'),
      pelapor: String(r.pelapor || ''),
      tgl: String(r.tgl || ''),
      per: String(r.per || (r.tgl ? r.tgl.slice(0, 7) : 'Umum')),
      status: STATUS.includes(r.status) ? r.status : 'Baru',
      note: String(r.note || ''),
      vals
    };
  });

  const katSet = new Set(Array.isArray(raw.kat) && raw.kat.length ? raw.kat.map(String) : DEFAULT_KAT);
  a.forEach(r => { if (r.kat) katSet.add(r.kat); });

  const lokSet = new Set(Array.isArray(raw.lok) ? raw.lok.map(String) : []);
  a.forEach(r => { if (r.lok) lokSet.add(r.lok); });

  return {
    k,
    a,
    h: Array.isArray(raw.h) ? raw.h : [],
    kat: [...katSet].filter(Boolean),
    lok: [...lokSet].filter(Boolean),
    pagu: Number.isFinite(Number(raw.pagu)) && Number(raw.pagu) >= 0 ? Number(raw.pagu) : DEFAULT_PAGU
  };
}

let db = makeDefaultDb();
try {
  const saved = localStorage.getItem('spk4');
  if (saved) db = migrate(JSON.parse(saved));
} catch {}

let role = '', per = '', edit = 0, editAlt = 0, buka = false, fk = '', fl = '';
let qLap = '', fst = '';
let notice = null;
let whyErr = {};
let confirmDelAlt = 0;
let confirmReset = '';
let draftK = null;

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rp = n => 'Rp' + Math.round(Number(n) || 0).toLocaleString('id-ID');
const f = n => (Number(n) || 0).toFixed(4);
const nama = r => `${r.fas} – ${r.lok}`;
const save = () => { try { localStorage.setItem('spk4', JSON.stringify(db)); } catch {} };
const uid = prefix => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,6)}`;

const costCrit = () => db.k.find(k => k.peran === 'biaya') || null;
const emergencyCrit = () => db.k.find(k => k.peran === 'darurat') || null;

const valOf = (r, k) => {
  if (!r || !r.vals || !k) return null;
  const raw = r.vals[k.id];
  if (raw === undefined || raw === null || raw === '') return null;
  const num = Number(raw);
  return Number.isFinite(num) ? num : null;
};

const isComplete = r => db.k.length > 0 && db.k.every(k => valOf(r, k) !== null);
const costOf = r => {
  const c = costCrit();
  return c ? (valOf(r, c) ?? 0) : 0;
};
const isUrgent = r => {
  const c = emergencyCrit();
  if (!c) return false;
  const v = valOf(r, c);
  if (v === null) return false;
  if (c.tipe === 'rubrik' && c.rubrik?.length) return v >= c.rubrik.length;
  return false;
};

const fmtVal = (k, v) => {
  if (v === undefined || v === null || v === '') return '-';
  const num = Number(v);
  if (!Number.isFinite(num)) return esc(v);
  if (k.tipe === 'angka' && (k.satuan || '').trim().toLowerCase() === 'rp') return rp(num);
  if (k.tipe === 'angka' && k.satuan) return `${num.toLocaleString('id-ID')} ${esc(k.satuan)}`;
  return num.toLocaleString('id-ID');
};

const pool = () => db.a.filter(r => r.status === 'Dinilai' && isComplete(r) && (!per || r.per === per));
const incompleteCount = (list = db.a) => list.filter(r => r.status !== 'Baru' && r.status !== 'Ditolak' && r.status !== 'Selesai' && !isComplete(r)).length;

function topsis(list) {
  if (!list.length || !db.k.length) return { X:[], R:[], Y:[], pos:[], neg:[], res:[], sorted:[] };
  const total = db.k.reduce((s, k) => s + (Number(k.bobot) || 0), 0) || 1;
  const X = list.map(r => db.k.map(k => valOf(r, k) ?? 0));
  const den = db.k.map((_, j) => Math.hypot(...X.map(x => x[j])) || 1);
  const R = X.map(x => x.map((v, j) => v / den[j]));
  const Y = R.map(x => x.map((v, j) => v * ((Number(db.k[j].bobot) || 0) / total)));
  const ideal = best => db.k.map((k, j) => Math[(k.jenis === 'Benefit') === best ? 'max' : 'min'](...Y.map(y => y[j])));
  const pos = ideal(true), neg = ideal(false);
  const res = list.map((r, i) => {
    const dp = Math.hypot(...Y[i].map((v, j) => v - pos[j]));
    const dn = Math.hypot(...Y[i].map((v, j) => v - neg[j]));
    return { r, dp, dn, v: dp + dn ? dn / (dp + dn) : 0 };
  });
  return { X, R, Y, pos, neg, res, sorted: [...res].sort((a, b) => b.v - a.v) };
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

const title = r => {
  const urg = isUrgent(r) ? '<span class="urgent-tag">Darurat</span>' : '';
  const miss = r.status !== 'Baru' && r.status !== 'Ditolak' && r.status !== 'Selesai' && !isComplete(r)
    ? '<span class="badge BelumLengkap">Nilai belum lengkap</span>' : '';
  return `<div class="cell-title"><div class="cell-title-row"><strong>${esc(nama(r))}</strong>${urg}${miss}</div><span class="cell-sub">${esc(r.desk)}</span></div>`;
};

const selectField = (id, label, list, val, allLabel = 'Semua') => {
  const opts = [...new Set(list.filter(Boolean))];
  return `<label class="field" for="${id}">${label}<select id="${id}"><option value="">${allLabel}</option>${opts.map(v => `<option value="${esc(v)}"${v === val ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select></label>`;
};

const periode = () => selectField('per', 'Periode', db.a.map(r => r.per), per);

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

const incompleteBanner = (count) => count > 0
  ? `<div class="notice notice-warn" role="status"><span>${count} laporan aktif belum memiliki nilai untuk seluruh kriteria saat ini sehingga tidak masuk perhitungan TOPSIS.</span><a class="btn btn-secondary btn-sm" href="#laporan">Lengkapi di Laporan</a></div>`
  : '';

const ensureDraftK = () => { if (!draftK) draftK = clone(db.k); };

const syncDraftKFromDom = () => {
  if (!draftK || !$('#krit')) return;
  draftK.forEach((k, j) => {
    const nEl = $(`#n${j}`);
    const tEl = $(`#t${j}`);
    const wEl = $(`#w${j}`);
    const sEl = $(`#sat${j}`);
    const pEl = $(`#peran${j}`);
    if (nEl) k.nama = nEl.value;
    if (tEl) k.jenis = tEl.value;
    if (wEl) k.bobot = Number(wEl.value);
    if (sEl) k.satuan = sEl.value;
    if (pEl) k.peran = pEl.value;
    if (k.tipe === 'rubrik' && Array.isArray(k.rubrik)) {
      k.rubrik = k.rubrik.map((old, i) => {
        const rEl = $(`#r${j}_${i}`);
        return rEl ? rEl.value : old;
      });
    }
  });
};

const pageMeta = {
  dashboard: 'Ringkasan status laporan, antrean tindakan, dan prioritas perbaikan.',
  peringkat: 'Urutan prioritas berdasarkan skor preferensi TOPSIS dan simulasi kecukupan pagu.',
  laporan: 'Kelola alternatif laporan kerusakan fasilitas: tambah, ubah, hapus, dan nilai.',
  nilai: 'Isi skor untuk seluruh kriteria aktif sesuai rubrik atau nominal angka.',
  kriteria: 'Tambah, ubah, urutkan, atau hapus kriteria beserta bobot dan level rubriknya.',
  pengesahan: 'Tinjau perhitungan TOPSIS lalu sahkan, tunda, atau tolak laporan yang telah dinilai.',
  riwayat: 'Jejak setiap keputusan pengesahan beserta bobot dan cuplikan peringkat saat itu.',
  pengaturan: 'Kelola daftar kategori, lokasi, pagu default, serta ekspor/impor data lokal.'
};

const pages = {
  dashboard: ['Dashboard', () => {
    const list = db.a.filter(r => (!per || r.per === per) && (!fk || r.kat === fk) && (!fl || r.lok === fl));
    const hasFilter = Boolean(per || fk || fl);
    const count = st => list.filter(r => r.status === st).length;
    const darurat = list.filter(r => isUrgent(r) && !['Selesai','Ditolak'].includes(r.status));
    const dinilai = list.filter(r => isComplete(r) && r.status !== 'Ditolak' && r.status !== 'Selesai');
    const top = dinilai.length ? topsis(dinilai).sorted.slice(0, 5) : [];
    const cBiaya = costCrit();
    const total = cBiaya ? list.filter(r => ['Disetujui','Dikerjakan','Selesai'].includes(r.status)).reduce((s, r) => s + costOf(r), 0) : 0;
    const sisa = db.pagu - total;
    const usedPct = db.pagu > 0 ? Math.min(100, Math.max(0, total / db.pagu * 100)) : (total > 0 ? 100 : 0);
    const antre = list.filter(r => r.status === (role === 'Staf' ? 'Baru' : 'Dinilai'));
    const inc = incompleteCount(list);

    const filterHtml = `<div class="filter-bar">${periode()}${selectField('fk', 'Kategori', [...db.kat, ...db.a.map(r => r.kat)], fk)}${selectField('fl', 'Lokasi', [...db.lok, ...db.a.map(r => r.lok)], fl)}${hasFilter ? `<div class="filter-actions">${btn('resetFilter', 0, 'Reset filter', 'btn btn-secondary btn-sm')}</div>` : ''}</div>`;

    const alarmHtml = darurat.length
      ? `<div class="alarm" role="alert"><div class="alarm-title">${darurat.length} laporan darurat belum selesai</div><ul class="alarm-list">${darurat.map(r => `<li><strong>${esc(nama(r))}</strong>: ${esc(r.desk)} (${esc(r.status)})</li>`).join('')}</ul></div>`
      : '';

    const metricsHtml = `<div class="metrics-strip" aria-label="Ringkasan jumlah laporan">${[
      ['Total laporan', list.length],
      ['Belum dinilai', count('Baru')],
      ['Menunggu pengesahan', count('Dinilai')],
      ['Dikerjakan', count('Dikerjakan')],
      ['Selesai', count('Selesai')]
    ].map(([l, n]) => `<div class="metric-cell"><span class="metric-value">${n}</span><span class="metric-label">${l}</span></div>`).join('')}</div>`;

    const queueTitle = role === 'Staf' ? 'Belum dinilai' : 'Menunggu pengesahan';
    const queueHtml = antre.length
      ? table(
          ['Kerusakan', { label: 'Aksi', cls: 'num-col' }],
          antre.map(r => [title(r), role === 'Staf' ? btn('nilai', r.id, 'Nilai') : btn('sahkan', r.id, 'Sahkan')]),
          { compact: true }
        )
      : emptyState(
          role === 'Staf' ? 'Tidak ada laporan baru menunggu penilaian' : 'Tidak ada laporan menunggu pengesahan',
          role === 'Staf'
            ? (hasFilter ? 'Ubah filter atau tambahkan laporan kerusakan baru melalui menu Laporan.' : 'Semua laporan yang masuk sudah dinilai. Tambahkan laporan baru jika ada kerusakan fasilitas.')
            : (hasFilter ? 'Ubah filter di atas untuk melihat laporan dari periode atau lokasi lain.' : 'Laporan akan muncul di sini setelah penilaian kriteria dilengkapi.'),
          '<a class="btn btn-secondary btn-sm" href="#laporan">Buka Laporan</a>'
        );

    const topHead = ['Peringkat', 'Fasilitas', 'Lokasi', { label: 'Nilai V', cls: 'num-col' }];
    if (cBiaya) topHead.push({ label: cBiaya.nama, cls: 'num-col' });
    topHead.push('Status');

    const topHtml = top.length
      ? table(
          topHead,
          top.map(({ r, v }, n) => {
            const row = [`<span class="rank-num">${n + 1}</span>`, esc(r.fas), esc(r.lok), f(v)];
            if (cBiaya) row.push(fmtVal(cBiaya, valOf(r, cBiaya)));
            row.push(badge(r.status));
            return row;
          }),
          { highlightFirst: true }
        )
      : emptyState(
          'Belum ada peringkat prioritas',
          hasFilter ? 'Tidak ada laporan dengan nilai lengkap pada kombinasi filter ini.' : 'Tambahkan dan nilai minimal satu laporan agar urutan TOPSIS dapat ditampilkan.',
          '<a class="btn btn-secondary btn-sm" href="#laporan">Buka Laporan</a>'
        );

    const budgetHtml = role === 'Kabag' ? `<section class="content-block" aria-labelledby="anggaran-title">
      <h2 id="anggaran-title">Anggaran</h2>
      ${cBiaya ? `<div class="budget-panel">
        <div class="budget-top">
          <div>
            <h3>Realisasi terhadap pagu</h3>
            <p class="block-meta">Menjumlahkan kriteria <strong>${esc(cBiaya.nama)}</strong> dari laporan berstatus Disetujui, Dikerjakan, dan Selesai.</p>
          </div>
          <div class="budget-input-wrap">
            <label class="field" for="pagu">Pagu (${esc(cBiaya.satuan || 'Rp')})<input id="pagu" type="number" min="0" step="100000" value="${db.pagu}"></label>
          </div>
        </div>
        <div class="budget-meter">
          <div class="meter-track" aria-hidden="true"><i class="meter-fill${sisa < 0 ? ' is-over' : ''}" style="width:${usedPct.toFixed(1)}%"></i></div>
          <span class="block-meta">${sisa < 0 ? `Melebihi pagu sebesar ${rp(Math.abs(sisa))}` : `${usedPct.toFixed(1)}% dari pagu telah teralokasi`}</span>
        </div>
        <div class="budget-grid">
          <div class="budget-item"><span class="metric-label">Pagu</span><span class="budget-value">${rp(db.pagu)}</span></div>
          <div class="budget-item"><span class="metric-label">Disetujui</span><span class="budget-value">${rp(total)}</span></div>
          <div class="budget-item"><span class="metric-label">Sisa</span><span class="budget-value${sisa < 0 ? ' is-over' : ''}">${rp(sisa)}</span></div>
        </div>
      </div>` : emptyState('Belum ada kriteria berjenis peran Biaya', 'Atur salah satu kriteria numerik di menu Kriteria dengan peran "Biaya" untuk mengaktifkan pelacakan anggaran.', '<a class="btn btn-secondary btn-sm" href="#kriteria">Buka Kriteria</a>')}
    </section>` : '';

    return filterHtml + incompleteBanner(inc) + alarmHtml + metricsHtml +
      `<section class="content-block"><div class="block-head"><h2>${queueTitle}</h2><a class="btn-link" href="#laporan">Tambah laporan</a></div>${queueHtml}</section>` +
      `<section class="content-block"><div class="block-head"><h2>5 prioritas teratas</h2>${role === 'Kabag' ? '<a class="btn-link" href="#peringkat">Lihat semua peringkat</a>' : ''}</div>${topHtml}</section>` +
      budgetHtml +
      `<div class="charts-grid">${bars('Distribusi laporan per status', STATUS, list, r => r.status)}${bars('Distribusi laporan per kategori', db.kat, list, r => r.kat)}</div>`;
  }],

  peringkat: ['Peringkat', () => {
    const list = pool();
    const cBiaya = costCrit();
    const inc = incompleteCount(db.a.filter(r => !per || r.per === per));
    const filterHtml = `<div class="filter-bar">${periode()}${cBiaya ? `<label class="field" for="pagu">Pagu (${esc(cBiaya.satuan || 'Rp')})<input id="pagu" type="number" min="0" step="100000" value="${db.pagu}"></label>` : ''}</div>`;
    if (!list.length) {
      return filterHtml + incompleteBanner(inc) + emptyState(
        'Belum ada laporan siap diperingkatkan',
        per ? `Tidak ada laporan berstatus Dinilai dengan nilai lengkap pada periode "${per}".` : 'Belum ada laporan berstatus Dinilai dengan nilai kriteria lengkap. Lengkapi penilaian di menu Laporan.',
        per ? btn('resetFilter', 0, 'Tampilkan semua periode', 'btn btn-secondary btn-sm') : '<a class="btn btn-secondary btn-sm" href="#laporan">Buka Laporan</a>'
      );
    }
    let left = db.pagu;
    const head = ['Urutan', 'Kerusakan', 'Skor V'];
    if (cBiaya) head.push({ label: cBiaya.nama, cls: 'num-col' }, 'Simulasi pagu');

    const rows = topsis(list).sorted.map(({ r, v }, n) => {
      const row = [
        `<span class="rank-num">${n + 1}</span>`,
        title(r),
        `<div class="score-cell"><span class="score-val">${f(v)}</span><div class="score-track" aria-hidden="true"><i style="width:${(v * 100).toFixed(1)}%"></i></div></div>`
      ];
      if (cBiaya) {
        const cVal = costOf(r);
        const fit = cVal <= left;
        if (fit) left -= cVal;
        row.push(fmtVal(cBiaya, cVal), `<span class="badge ${fit ? 'fit-ok' : 'fit-no'}">${fit ? 'Cukup' : 'Tidak cukup'}</span>`);
      }
      return row;
    });

    return filterHtml + incompleteBanner(inc) + table(head, rows, { highlightFirst: true });
  }, 'Kabag'],

  laporan: ['Laporan', () => {
    const editing = editAlt ? db.a.find(r => r.id === editAlt) : null;
    const katOpts = [...new Set([...db.kat, editing?.kat].filter(Boolean))];
    const lokOpts = [...new Set([...db.lok, ...db.a.map(r => r.lok)].filter(Boolean))];
    const perOpts = [...new Set(db.a.map(r => r.per).filter(Boolean))];

    const formTitle = editing ? `Edit laporan: ${esc(nama(editing))}` : 'Tambah laporan / alternatif baru';
    const formHtml = `<section class="content-block">
      <h2>${formTitle}</h2>
      <form id="lapor" class="form-card">
        <div class="form-grid">
          <label class="field" for="lap-fas">Fasilitas<input id="lap-fas" name="fas" value="${esc(editing?.fas || '')}" placeholder="Contoh: Lift, AC, Stopkontak" required></label>
          <label class="field" for="lap-lok">Lokasi<input id="lap-lok" name="lok" list="lok-list" value="${esc(editing?.lok || '')}" placeholder="Pilih atau ketik lokasi baru" required></label>
          <label class="field" for="lap-kat">Kategori<select id="lap-kat" name="kat">${katOpts.map(k => `<option value="${esc(k)}"${editing?.kat === k ? ' selected' : ''}>${esc(k)}</option>`).join('')}</select></label>
          <label class="field" for="lap-pelapor">Pelapor<input id="lap-pelapor" name="pelapor" value="${esc(editing?.pelapor || '')}" placeholder="Nama pelapor (opsional)"></label>
          <label class="field" for="lap-tgl">Tanggal<input id="lap-tgl" name="tgl" type="date" value="${esc(editing?.tgl || '')}"></label>
          <label class="field" for="lap-per">Periode<input id="lap-per" name="per" list="per-list" value="${esc(editing?.per || '')}" placeholder="Kosongkan untuk ikut tanggal"></label>
          <label class="field form-wide" for="lap-desk">Deskripsi<input id="lap-desk" name="desk" value="${esc(editing?.desk || '')}" placeholder="Jelaskan kondisi kerusakan dan dampaknya" required></label>
        </div>
        <datalist id="lok-list">${lokOpts.map(v => `<option value="${esc(v)}">`).join('')}</datalist>
        <datalist id="per-list">${perOpts.map(v => `<option value="${esc(v)}">`).join('')}</datalist>
        <div class="form-footer">
          <span class="field-hint">${editing ? 'Mengubah detail laporan tidak menghapus nilai kriteria yang sudah ada.' : 'Laporan baru berstatus Baru hingga nilai kriterianya diisi.'}</span>
          <div class="form-actions-inline">
            ${editing ? btn('batalEditAlt', 0, 'Batal', 'btn btn-secondary') : ''}
            <button type="submit">${editing ? 'Simpan perubahan' : 'Simpan laporan'}</button>
          </div>
        </div>
      </form>
    </section>`;

    const q = qLap.trim().toLowerCase();
    const filtered = db.a.filter(r => {
      if (fst && r.status !== fst) return false;
      if (!q) return true;
      return `${r.fas} ${r.lok} ${r.kat} ${r.desk} ${r.pelapor} ${r.per}`.toLowerCase().includes(q);
    });
    const hasFilter = Boolean(q || fst);

    const searchBar = `<div class="filter-bar">
      <label class="field" for="qLap">Cari laporan<input id="qLap" type="text" value="${esc(qLap)}" placeholder="Fasilitas, lokasi, kategori, deskripsi"></label>
      ${selectField('fst', 'Filter status', STATUS, fst)}
      ${hasFilter ? `<div class="filter-actions">${btn('resetLapFilter', 0, 'Reset', 'btn btn-secondary btn-sm')}</div>` : ''}
    </div>`;

    const listHtml = filtered.length
      ? table(
          ['Kerusakan', 'Kategori / periode', 'Status dan keputusan', { label: 'Aksi', cls: 'num-col' }],
          filtered.map(r => {
            const needScore = r.status === 'Baru' || (r.status !== 'Ditolak' && r.status !== 'Selesai' && !isComplete(r));
            const meta = `<div>${esc(r.kat || '-')}</div><span class="cell-sub">${esc(r.per || '-')}${r.tgl ? ' · ' + esc(r.tgl) : ''}</span>`;
            const info = `${badge(r.status)}<div class="cell-sub" style="margin-top:4px">${r.note ? esc(r.note) : (r.status === 'Baru' ? 'Menunggu penilaian' : r.status === 'Dinilai' ? 'Menunggu keputusan Kabag' : 'Tidak ada catatan tambahan')}</div>`;

            let mainAct = '';
            if (confirmDelAlt === r.id) {
              mainAct = `<span class="confirm-inline">Hapus? ${btn('yaHapusAlt', r.id, 'Ya, hapus', 'btn btn-danger btn-sm')}${btn('batalHapusAlt', 0, 'Batal', 'btn btn-secondary btn-sm')}</span>`;
            } else {
              const acts = [];
              if (needScore || r.status === 'Dinilai') acts.push(btn('nilai', r.id, needScore && r.status !== 'Baru' ? 'Lengkapi nilai' : 'Nilai'));
              if (role === 'Staf' && r.status === 'Disetujui') acts.push(btn('kerja', r.id, 'Mulai kerjakan', 'btn btn-secondary btn-sm'));
              if (role === 'Staf' && r.status === 'Dikerjakan') acts.push(btn('selesai', r.id, 'Tandai selesai'));
              acts.push(btn('editAlt', r.id, 'Edit', 'btn btn-secondary btn-sm'));
              acts.push(btn('mintaHapusAlt', r.id, 'Hapus', 'btn btn-danger btn-sm'));
              mainAct = acts.join('');
            }
            return [title(r), meta, info, `<div class="actions-cell" style="justify-content:flex-end">${mainAct}</div>`];
          })
        )
      : emptyState(
          hasFilter ? 'Tidak ada laporan yang cocok' : 'Belum ada laporan kerusakan',
          hasFilter ? 'Ubah kata kunci pencarian atau filter status untuk melihat laporan lain.' : 'Isi formulir di atas untuk menambahkan laporan / alternatif pertama.',
          hasFilter ? btn('resetLapFilter', 0, 'Tampilkan semua laporan', 'btn btn-secondary btn-sm') : ''
        );

    return formHtml + `<section class="content-block"><div class="block-head"><h2>Daftar laporan</h2><span class="block-meta">${filtered.length} dari ${db.a.length} laporan</span></div>${searchBar}${listHtml}</section>`;
  }],

  nilai: ['', () => {
    const r = db.a.find(x => x.id === edit);
    if (!r) {
      return emptyState(
        'Belum ada laporan yang dipilih',
        'Pilih salah satu laporan dari menu Laporan untuk mengisi atau memperbarui nilai kriteria.',
        '<a class="btn btn-sm" href="#laporan">Buka Laporan</a>'
      );
    }
    if (!db.k.length) {
      return emptyState('Belum ada kriteria aktif', 'Tambahkan minimal satu kriteria terlebih dahulu di menu Kriteria.', role === 'Kabag' ? '<a class="btn btn-sm" href="#kriteria">Buka Kriteria</a>' : '');
    }
    return `<form id="skor" class="narrow-form">
      <div class="target-summary">${title(r)}</div>
      ${db.k.map((k, j) => {
        const cur = valOf(r, k);
        return `<fieldset class="criterion-card">
          <legend>C${j + 1}. ${esc(k.nama)} (${esc(k.jenis)}, bobot ${k.bobot}%)</legend>
          ${k.tipe === 'rubrik' && Array.isArray(k.rubrik)
            ? `<div class="radio-list">${k.rubrik.map((o, i) => `<label class="radio-option"><input type="radio" name="k_${esc(k.id)}" value="${i + 1}"${cur === i + 1 ? ' checked' : ''} required><span>Skor ${i + 1}: ${esc(o)}</span></label>`).join('')}</div>`
            : `<label class="field" for="k_${esc(k.id)}">Nilai ${k.satuan ? `(${esc(k.satuan)})` : '(angka)'}<input id="k_${esc(k.id)}" name="k_${esc(k.id)}" type="number" step="any" min="0" value="${cur ?? ''}" placeholder="Masukkan angka${k.satuan ? ' dalam ' + esc(k.satuan) : ''}" required></label>`}
        </fieldset>`;
      }).join('')}
      <div class="form-footer">
        <a class="btn btn-secondary" href="#laporan">Batal</a>
        <button type="submit">Kirim penilaian</button>
      </div>
    </form>`;
  }],

  kriteria: ['Kriteria', () => {
    ensureDraftK();
    const total = draftK.reduce((s, k) => s + (Number(k.bobot) || 0), 0);
    const rounded = Math.round(total * 1000) / 1000;
    const valid = Math.abs(total - 100) <= 0.001;
    const barPct = Math.min(100, Math.max(0, total));

    return `<form id="krit" class="narrow-form">
      <div id="weightSummary" class="weight-summary ${valid ? 'is-valid' : 'is-invalid'}" role="status" aria-live="polite">
        <div style="flex:1;min-width:180px;display:flex;flex-direction:column;gap:6px">
          <div style="display:flex;justify-content:space-between;gap:12px">
            <span>Total bobot (${draftK.length} kriteria) harus tepat <strong>100%</strong></span>
            <strong id="weightTotal">${rounded}%</strong>
          </div>
          <div class="weight-bar" aria-hidden="true"><i id="weightBarFill" style="width:${barPct}%"></i></div>
        </div>
        ${btn('ratakanBobot', 0, 'Ratakan ke 100%', 'btn btn-secondary btn-sm')}
      </div>

      <div class="kriteria-toolbar">
        <span class="block-meta">Ubah, tambah, hapus, atau atur urutan kriteria lalu tekan <strong>Simpan kriteria</strong>.</span>
        ${btn('tambahKrit', 0, 'Tambah kriteria', 'btn btn-sm')}
      </div>

      ${draftK.map((k, j) => `<div class="criterion-card">
        <div class="criterion-head">
          <span class="criterion-code">C${j + 1}</span>
          <div class="criterion-actions">
            ${j > 0 ? btn('naikKrit', j, 'Naik', 'btn btn-secondary btn-sm') : ''}
            ${j < draftK.length - 1 ? btn('turunKrit', j, 'Turun', 'btn btn-secondary btn-sm') : ''}
            ${draftK.length > 1 ? btn('hapusKrit', j, 'Hapus', 'btn btn-danger btn-sm') : ''}
          </div>
        </div>
        <label class="field" for="n${j}">Nama kriteria<input id="n${j}" name="n${j}" value="${esc(k.nama)}" placeholder="Contoh: Kemudahan akses suku cadang" required></label>
        <div class="kriteria-meta-grid-4">
          <label class="field" for="t${j}">Jenis<select id="t${j}" name="t${j}">${['Benefit','Cost'].map(t => `<option value="${t}"${t === k.jenis ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
          <label class="field" for="w${j}">Bobot (%)<input id="w${j}" name="w${j}" type="number" min="0" step="any" value="${k.bobot}" data-weight="1" required></label>
          <label class="field" for="tipe${j}">Tipe input<select id="tipe${j}" name="tipe${j}" data-tipe-idx="${j}"><option value="rubrik"${k.tipe === 'rubrik' ? ' selected' : ''}>Rubrik bertingkat</option><option value="angka"${k.tipe === 'angka' ? ' selected' : ''}>Angka bebas</option></select></label>
          <label class="field" for="peran${j}">Peran khusus<select id="peran${j}" name="peran${j}" data-peran-idx="${j}">
            <option value="umum"${k.peran === 'umum' ? ' selected' : ''}>Umum</option>
            <option value="biaya"${k.peran === 'biaya' ? ' selected' : ''}>Biaya (anggaran &amp; pagu)</option>
            <option value="darurat"${k.peran === 'darurat' ? ' selected' : ''}>Keselamatan (tanda Darurat)</option>
          </select></label>
        </div>
        ${k.tipe === 'rubrik' && Array.isArray(k.rubrik)
          ? `<div class="rubric-list">${k.rubrik.map((o, i) => `<div class="rubric-row-edit">
              <span class="rubric-score"><span class="rubric-dot" aria-hidden="true"></span>Skor ${i + 1}</span>
              <input id="r${j}_${i}" name="r${j}_${i}" value="${esc(o)}" aria-label="Deskripsi skor ${i + 1} kriteria C${j + 1}" placeholder="Deskripsi level skor ${i + 1}" required>
              ${k.rubrik.length > 2 ? `<button type="button" class="rubric-remove" data-act="hapusOpsi" data-id="${j}:${i}" aria-label="Hapus skor ${i + 1} pada C${j + 1}">Hapus</button>` : '<span></span>'}
            </div>`).join('')}</div>
            <div class="rubric-footer">${btn('tambahOpsi', j, 'Tambah level skor', 'btn btn-secondary btn-sm')}</div>`
          : `<label class="field" for="sat${j}">Satuan angka (opsional)<input id="sat${j}" name="sat${j}" value="${esc(k.satuan)}" placeholder="Contoh: Rp, hari, orang, meter"></label>
             <p class="field-hint">Tipe angka menerima nilai numerik bebas. Isi satuan "Rp" agar otomatis diformat sebagai rupiah.</p>`}
      </div>`).join('')}

      <div class="form-footer">
        ${btn('batalKrit', 0, 'Batal perubahan', 'btn btn-secondary')}
        <button type="submit">Simpan kriteria</button>
      </div>
    </form>`;
  }, 'Kabag'],

  pengesahan: ['Pengesahan', () => {
    const list = pool();
    const inc = incompleteCount(db.a.filter(r => !per || r.per === per));
    const topBar = `<div class="filter-bar">${periode()}<div class="filter-actions">${btn('buka', 0, buka ? 'Sembunyikan perhitungan' : 'Lihat perhitungan TOPSIS', 'btn btn-secondary btn-sm')}</div></div>`;
    const calcHtml = buka ? hitung() : '';
    if (!list.length) {
      return topBar + incompleteBanner(inc) + calcHtml + emptyState(
        'Belum ada laporan untuk disahkan',
        per ? `Tidak ada laporan berstatus Dinilai dengan nilai lengkap pada periode "${per}".` : 'Seluruh laporan siap sah sudah diputuskan. Lihat hasil sebelumnya di menu Riwayat.',
        per ? btn('resetFilter', 0, 'Tampilkan semua periode', 'btn btn-secondary btn-sm') : '<a class="btn btn-secondary btn-sm" href="#riwayat">Buka Riwayat</a>'
      );
    }
    const rows = topsis(list).sorted.map(({ r, v }, n) => {
      const errMsg = whyErr[r.id] || '';
      return [
        `<span class="rank-num">${n + 1}</span>`,
        title(r),
        `<span class="score-val">${f(v)}</span>`,
        `<div class="decision-cell">
          <div class="actions-cell">
            ${btn('Setuju', r.id, 'Setujui', 'btn btn-sm')}
            ${btn('Tunda', r.id, 'Tunda', 'btn btn-secondary btn-sm')}
            ${btn('Tolak', r.id, 'Tolak', 'btn btn-danger btn-sm')}
          </div>
          <label class="sr-only" for="why${r.id}">Alasan keputusan untuk ${esc(nama(r))}</label>
          <input id="why${r.id}" placeholder="Alasan (wajib untuk tunda atau tolak)"${errMsg ? ' aria-invalid="true"' : ''}>
          ${errMsg ? `<span class="inline-error" role="alert">${esc(errMsg)}</span>` : ''}
        </div>`
      ];
    });
    return topBar + incompleteBanner(inc) + calcHtml + `<section class="content-block"><h2>Antrean pengesahan</h2>${table(['Urutan', 'Kerusakan', 'Skor V', 'Keputusan'], rows, { highlightFirst: true })}</section>`;
  }, 'Kabag'],

  riwayat: ['Riwayat', () => {
    if (!db.h.length) {
      return emptyState(
        'Belum ada riwayat keputusan',
        'Setiap keputusan Setujui, Tunda, atau Tolak di menu Pengesahan akan terekam beserta bobot dan cuplikan peringkatnya.',
        '<a class="btn btn-sm" href="#pengesahan">Buka Pengesahan</a>'
      );
    }
    return `<div class="history-list">${db.h.map(h => {
      const snapK = Array.isArray(h.kriteria) && h.kriteria.length ? h.kriteria : null;
      const chipHtml = snapK
        ? snapK.map(k => `<span class="chip">${esc(k.nama)} <b>${k.bobot}%</b></span>`).join('')
        : (h.bobot || []).map((b, j) => `<span class="chip">${esc(db.k[j]?.nama || ('C' + (j + 1)))} <b>${esc(b)}</b></span>`).join('');

      const rankHead = snapK
        ? ['Urutan', 'Kerusakan', ...snapK.map((k, j) => k.tipe === 'angka' && k.satuan ? `${k.nama}` : `C${j + 1}`), 'Skor V']
        : ['Urutan', 'Kerusakan', ...((h.rank[0]?.x || []).map((_, j) => 'C' + (j + 1))), 'Skor V'];

      const rankRows = (h.rank || []).map((x, n) => {
        const valsCells = snapK
          ? snapK.map(k => fmtVal(k, x.vals ? x.vals[k.id] : null))
          : (x.x || []).map(v => v > 1000 ? rp(v) : v);
        return [n + 1, x.nama === h.target ? `<strong>${esc(x.nama)}</strong>` : esc(x.nama), ...valsCells, f(x.v)];
      });

      return `<article class="history-card">
        <header class="history-header">
          ${badge({ Setuju:'Disetujui', Tunda:'Ditunda', Tolak:'Ditolak' }[h.aksi] || h.aksi)}
          <h2>${esc(h.target)}</h2>
          <time class="history-time">${esc(h.waktu)}</time>
        </header>
        <p class="history-reason">${h.alasan ? 'Alasan: ' + esc(h.alasan) : 'Tanpa catatan tambahan.'}</p>
        <div class="chips">${chipHtml}</div>
        <details>
          <summary>Lihat peringkat saat keputusan dibuat (${(h.rank || []).length} laporan)</summary>
          ${table(rankHead, rankRows)}
        </details>
      </article>`;
    }).join('')}</div>`;
  }, 'Kabag'],

  pengaturan: ['Pengaturan', () => {
    const katTags = db.kat.map(k => `<span class="tag-item">${esc(k)}<button type="button" class="tag-del" data-act="hapusKat" data-id="${esc(k)}" aria-label="Hapus kategori ${esc(k)}">&times;</button></span>`).join('');
    const lokTags = db.lok.map(l => `<span class="tag-item">${esc(l)}<button type="button" class="tag-del" data-act="hapusLok" data-id="${esc(l)}" aria-label="Hapus lokasi ${esc(l)}">&times;</button></span>`).join('');

    const resetBtn = confirmReset === 'reset'
      ? `<span class="confirm-inline">Kembalikan data awal? ${btn('yaReset', 0, 'Ya, reset', 'btn btn-danger btn-sm')}${btn('batalReset', 0, 'Batal', 'btn btn-secondary btn-sm')}</span>`
      : btn('mintaReset', 0, 'Reset ke data awal', 'btn btn-secondary btn-sm');

    const clearBtn = confirmReset === 'clear'
      ? `<span class="confirm-inline">Hapus semua laporan? ${btn('yaKosongkan', 0, 'Ya, kosongkan', 'btn btn-danger btn-sm')}${btn('batalReset', 0, 'Batal', 'btn btn-secondary btn-sm')}</span>`
      : btn('mintaKosongkan', 0, 'Kosongkan semua laporan', 'btn btn-danger btn-sm');

    return `<div class="settings-grid">
      <section class="panel">
        <div>
          <h2>Kategori fasilitas</h2>
          <p class="block-meta">Digunakan pada formulir laporan, filter Dashboard, dan grafik distribusi.</p>
        </div>
        <form id="formKat" class="inline-add">
          <label class="sr-only" for="newKat">Nama kategori baru</label>
          <input id="newKat" name="kat" placeholder="Tambah kategori baru (mis. Jaringan)" required>
          <button type="submit">Tambah</button>
        </form>
        <div class="tag-list">${katTags || '<span class="field-hint">Belum ada kategori.</span>'}</div>
      </section>

      <section class="panel">
        <div>
          <h2>Daftar lokasi</h2>
          <p class="block-meta">Menjadi saran otomatis saat mengisi lokasi pada laporan baru.</p>
        </div>
        <form id="formLok" class="inline-add">
          <label class="sr-only" for="newLok">Nama lokasi baru</label>
          <input id="newLok" name="lok" placeholder="Tambah lokasi baru (mis. Lab Komputer)" required>
          <button type="submit">Tambah</button>
        </form>
        <div class="tag-list">${lokTags || '<span class="field-hint">Belum ada lokasi tersimpan.</span>'}</div>
      </section>
    </div>

    <section class="panel">
      <div>
        <h2>Pagu anggaran default</h2>
        <p class="block-meta">Nilai ini tersimpan otomatis di peramban dan dipakai pada Dashboard serta simulasi Peringkat.</p>
      </div>
      <div class="inline-add" style="max-width:420px">
        <label class="field" for="pagu" style="flex:1">Pagu default (Rp)<input id="pagu" type="number" min="0" step="100000" value="${db.pagu}"></label>
      </div>
    </section>

    <section class="panel">
      <div>
        <h2>Cadangan &amp; manajemen data</h2>
        <p class="block-meta">Ekspor seluruh kriteria, laporan, kategori, lokasi, dan riwayat ke file JSON, atau mulai dari data kosong.</p>
      </div>
      <div class="data-actions">
        ${btn('eksporJson', 0, 'Ekspor data (JSON)', 'btn btn-sm')}
        <label class="file-btn">Impor data (JSON)<input id="imporFile" type="file" accept="application/json,.json" aria-label="Pilih file JSON untuk diimpor"></label>
        ${resetBtn}
        ${clearBtn}
      </div>
    </section>`;
  }, 'Kabag']
};

function hitung() {
  const list = pool();
  if (!list.length) return emptyState('Perhitungan belum tersedia', 'Tambahkan minimal satu laporan berstatus Dinilai dengan nilai kriteria lengkap agar matriks TOPSIS dapat dihitung.');
  const t = topsis(list);
  const head = ['Alternatif', ...db.k.map((_, j) => 'C' + (j + 1))];
  const m = (h, M, fmt) => `<div class="calc-block"><h3>${h}</h3>${table(head, M.map((x, i) => [esc(nama(list[i])), ...x.map(fmt)]))}</div>`;
  return `<div class="calc-stack">
    ${m('Matriks keputusan (X)', t.X, (v, j) => fmtVal(db.k[j], v))}
    ${m('Ternormalisasi (R)', t.R, f)}
    ${m('Terbobot (Y)', t.Y, f)}
    <div class="calc-block"><h3>Solusi ideal</h3>${table(head, [['A+', ...t.pos.map(f)], ['A−', ...t.neg.map(f)]])}</div>
    <div class="calc-block"><h3>Jarak dan preferensi</h3>${table(['Alternatif', 'D+', 'D−', 'V'], t.res.map(x => [esc(nama(x.r)), f(x.dp), f(x.dn), f(x.v)]))}</div>
  </div>`;
}

function updateWeightSummary() {
  const el = $('#weightSummary');
  const totEl = $('#weightTotal');
  const barEl = $('#weightBarFill');
  if (!el || !totEl || !draftK) return;
  const sum = draftK.reduce((s, _, j) => s + Number($(`#w${j}`)?.value || 0), 0);
  const rounded = Math.round(sum * 1000) / 1000;
  const valid = Math.abs(sum - 100) <= 0.001;
  totEl.textContent = `${rounded}%`;
  if (barEl) barEl.style.width = `${Math.min(100, Math.max(0, sum))}%`;
  el.classList.toggle('is-valid', valid);
  el.classList.toggle('is-invalid', !valid);
}

function render() {
  document.body.classList.toggle('out', !role);
  if (!role) {
    setMenu(false);
    $('#main').innerHTML = `<div class="auth-shell">
      <div class="auth-head">
        <span class="auth-brand">SPK Fasilitas</span>
        <h1>Masuk ke sistem</h1>
        <p class="page-subtitle">Prioritas perbaikan fasilitas kampus berbasis metode TOPSIS yang dinamis.</p>
      </div>
      <div class="auth-card">
        <form id="login" class="auth-form">
          <label class="field" for="login-email">Email
            <input id="login-email" name="email" type="email" autocomplete="username" placeholder="nama@kampus.test" required>
          </label>
          <label class="field" for="pw">Password
            <span class="pw-group">
              <input id="pw" name="pw" type="password" autocomplete="current-password" placeholder="Masukkan password" required>
              <button type="button" class="pw-toggle" data-act="mata" data-id="0" aria-pressed="false" aria-label="Tampilkan password">Tampilkan</button>
            </span>
          </label>
          <p id="err" class="auth-error" role="alert"></p>
          <button type="submit" class="btn-block">Masuk</button>
        </form>
        <div class="auth-divider"><span>atau masuk cepat</span></div>
        <div class="auth-quick">
          ${btn('cepat', 'Staf', 'Masuk sebagai Staf', 'btn btn-secondary')}
          ${btn('cepat', 'Kabag', 'Masuk sebagai Kabag', 'btn btn-secondary')}
        </div>
      </div>
      <p class="auth-note">Akun simulasi<br>Staf: staf@kampus.test / staf123 &middot; Kabag: kabag@kampus.test / kabag123</p>
    </div>`;
    return;
  }

  let id = location.hash.slice(1);
  let p = pages[id];
  if (!p || (p[2] && p[2] !== role)) p = pages[id = 'dashboard'];
  if (id !== 'kriteria') draftK = null;

  const navItems = Object.entries(pages)
    .filter(([, pg]) => pg[0] && (!pg[2] || pg[2] === role))
    .map(([k, pg]) => `<a href="#${k}"${k === id ? ' aria-current="page"' : ''}>${pg[0]}</a>`)
    .join('');

  $('#nav').innerHTML = navItems;
  $('#navMobile').innerHTML = navItems;
  $('#who').innerHTML = `<span class="role-chip">${esc(role)}</span>${btn('keluar', 0, 'Keluar', 'btn btn-quiet btn-sm')}`;
  $('#whoMobile').innerHTML = `<span>Masuk sebagai <strong>${esc(role)}</strong></span>${btn('keluar', 0, 'Keluar', 'btn btn-secondary btn-sm')}`;

  const heading = p[0] || 'Penilaian';
  const subtitle = pageMeta[id] || '';
  $('#main').innerHTML = `<section class="page-section">
    <header class="page-header">
      <div class="page-header-top">
        <div>
          <h1>${heading}</h1>
          ${subtitle ? `<p class="page-subtitle">${subtitle}</p>` : ''}
        </div>
      </div>
      <p class="data-note">Data awal biaya: konversi nominal ke IDR dari sampel work order. Skor lain dan bobot awal: simulasi yang dapat Anda ubah sepenuhnya.</p>
    </header>
    ${noticeHtml()}
    ${p[1]()}
  </section>`;
}

document.addEventListener('change', e => {
  if (e.target.id === 'per') per = e.target.value;
  else if (e.target.id === 'fk') fk = e.target.value;
  else if (e.target.id === 'fl') fl = e.target.value;
  else if (e.target.id === 'fst') fst = e.target.value;
  else if (e.target.id === 'pagu') {
    db.pagu = Math.max(0, Number(e.target.value) || 0);
    save();
  } else if (e.target.dataset.tipeIdx !== undefined) {
    syncDraftKFromDom();
    const idx = Number(e.target.dataset.tipeIdx);
    const k = draftK[idx];
    if (k) {
      k.tipe = e.target.value;
      if (k.tipe === 'rubrik') {
        k.rubrik = Array.isArray(k.rubrik) && k.rubrik.length >= 2 ? k.rubrik : ['Sangat rendah','Rendah','Sedang','Tinggi','Sangat tinggi'];
        k.satuan = '';
      } else {
        k.rubrik = null;
      }
    }
  } else if (e.target.dataset.peranIdx !== undefined) {
    syncDraftKFromDom();
    const idx = Number(e.target.dataset.peranIdx);
    const newRole = e.target.value;
    if (newRole !== 'umum') {
      draftK.forEach((k, i) => { if (i !== idx && k.peran === newRole) k.peran = 'umum'; });
    }
    draftK[idx].peran = newRole;
  } else if (e.target.id === 'imporFile') {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.k) || !parsed.k.length || !Array.isArray(parsed.a)) {
          throw new Error('Struktur JSON tidak sesuai.');
        }
        db = migrate(parsed);
        draftK = null;
        per = ''; fk = ''; fl = ''; fst = ''; qLap = '';
        save();
        notice = { type:'ok', text:`Data berhasil diimpor (${db.k.length} kriteria, ${db.a.length} laporan).` };
      } catch (err) {
        notice = { type:'err', text:'Gagal mengimpor file JSON. Pastikan file berasal dari ekspor SPK ini.' };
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
  if (e.target.id === 'qLap') {
    qLap = e.target.value;
    const caret = e.target.selectionStart;
    render();
    const inp = $('#qLap');
    if (inp) { inp.focus(); try { inp.setSelectionRange(caret, caret); } catch {} }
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
    setMenu(false);
    return;
  }

  const trigger = e.target.closest('[data-act]');
  if (!trigger) return;
  const { act, id } = trigger.dataset;

  if (act === 'tutupNotif') { notice = null; return render(); }

  if (act === 'mata') {
    const i = $('#pw');
    const show = i.type === 'password';
    i.type = show ? 'text' : 'password';
    trigger.textContent = show ? 'Sembunyikan' : 'Tampilkan';
    trigger.setAttribute('aria-pressed', String(show));
    trigger.setAttribute('aria-label', show ? 'Sembunyikan password' : 'Tampilkan password');
    return;
  }

  if (act === 'cepat') {
    role = id; notice = null; whyErr = {}; editAlt = 0; confirmDelAlt = 0; confirmReset = ''; draftK = null;
    location.hash = 'dashboard';
    return render();
  }

  if (act === 'resetFilter') { per = ''; fk = ''; fl = ''; return render(); }
  if (act === 'resetLapFilter') { qLap = ''; fst = ''; return render(); }
  if (act === 'sahkan') { notice = null; location.hash = 'pengesahan'; return; }
  if (act === 'buka') { buka = !buka; return render(); }

  if (act === 'keluar') {
    role = ''; buka = false; per = ''; fk = ''; fl = ''; qLap = ''; fst = '';
    notice = null; whyErr = {}; editAlt = 0; confirmDelAlt = 0; confirmReset = ''; draftK = null;
    setMenu(false); location.hash = '';
    return render();
  }

  /* Dynamic Kriteria Builder actions */
  if (act === 'tambahKrit') {
    syncDraftKFromDom();
    draftK.push({
      id: uid('c'),
      nama: '',
      jenis: 'Benefit',
      bobot: 0,
      tipe: 'rubrik',
      satuan: '',
      peran: 'umum',
      rubrik: ['Sangat rendah','Rendah','Sedang','Tinggi','Sangat tinggi']
    });
    render();
    $(`#n${draftK.length - 1}`)?.focus();
    return;
  }

  if (act === 'hapusKrit') {
    syncDraftKFromDom();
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
    if (k && Array.isArray(k.rubrik)) k.rubrik.push('');
    render();
    $(`#r${id}_${k.rubrik.length - 1}`)?.focus();
    return;
  }

  if (act === 'hapusOpsi') {
    syncDraftKFromDom();
    const [kj, oi] = id.split(':').map(Number);
    const k = draftK[kj];
    if (k && Array.isArray(k.rubrik) && k.rubrik.length > 2) k.rubrik.splice(oi, 1);
    return render();
  }

  if (act === 'ratakanBobot') {
    syncDraftKFromDom();
    const n = draftK.length;
    if (n) {
      const each = Math.floor((100 / n) * 100) / 100;
      let acc = 0;
      draftK.forEach((k, i) => {
        if (i === n - 1) k.bobot = Math.round((100 - acc) * 100) / 100;
        else { k.bobot = each; acc += each; }
      });
    }
    return render();
  }

  if (act === 'batalKrit') {
    draftK = clone(db.k);
    notice = { type:'ok', text:'Perubahan kriteria dibatalkan.' };
    return render();
  }

  /* Dynamic Settings actions */
  if (act === 'hapusKat') {
    if (db.kat.length <= 1) {
      notice = { type:'err', text:'Sisakan minimal satu kategori fasilitas.' };
    } else {
      db.kat = db.kat.filter(k => k !== id);
      save();
      notice = { type:'ok', text:`Kategori "${id}" dihapus.` };
    }
    return render();
  }

  if (act === 'hapusLok') {
    db.lok = db.lok.filter(l => l !== id);
    save();
    notice = { type:'ok', text:`Lokasi "${id}" dihapus dari daftar saran.` };
    return render();
  }

  if (act === 'eksporJson') {
    const blob = new Blob([JSON.stringify(db, null, 2)], { type:'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `spk-topsis-data-${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    notice = { type:'ok', text:'File JSON data berhasil diunduh.' };
    return render();
  }

  if (act === 'mintaReset') { confirmReset = 'reset'; return render(); }
  if (act === 'mintaKosongkan') { confirmReset = 'clear'; return render(); }
  if (act === 'batalReset') { confirmReset = ''; return render(); }

  if (act === 'yaReset') {
    db = makeDefaultDb();
    draftK = null; confirmReset = ''; per = ''; fk = ''; fl = ''; qLap = ''; fst = ''; editAlt = 0;
    save();
    notice = { type:'ok', text:'Seluruh data dikembalikan ke data awal simulasi.' };
    return render();
  }

  if (act === 'yaKosongkan') {
    db.a = [];
    db.h = [];
    confirmReset = ''; per = ''; fk = ''; fl = ''; qLap = ''; fst = ''; editAlt = 0;
    save();
    notice = { type:'ok', text:'Seluruh laporan dan riwayat telah dikosongkan.' };
    return render();
  }

  /* Dynamic Alternative edit/delete */
  if (act === 'editAlt') {
    editAlt = Number(id);
    confirmDelAlt = 0;
    notice = null;
    render();
    $('#lap-fas')?.focus();
    window.scrollTo({ top: 0, behavior: 'auto' });
    return;
  }

  if (act === 'batalEditAlt') {
    editAlt = 0;
    return render();
  }

  if (act === 'mintaHapusAlt') {
    confirmDelAlt = Number(id);
    return render();
  }

  if (act === 'batalHapusAlt') {
    confirmDelAlt = 0;
    return render();
  }

  if (act === 'yaHapusAlt') {
    const target = db.a.find(x => x.id === Number(id));
    db.a = db.a.filter(x => x.id !== Number(id));
    confirmDelAlt = 0;
    if (editAlt === Number(id)) editAlt = 0;
    save();
    notice = { type:'ok', text:`Laporan "${target ? nama(target) : ''}" berhasil dihapus.` };
    return render();
  }

  /* Alternative workflow actions */
  const r = db.a.find(x => x.id === Number(id));
  if (!r) return;

  if (act === 'nilai') {
    edit = r.id;
    notice = null;
    location.hash = 'nilai';
    return;
  }

  if (act === 'kerja') {
    r.status = 'Dikerjakan';
    notice = { type:'ok', text:`Laporan "${nama(r)}" mulai dikerjakan.` };
  } else if (act === 'selesai') {
    r.status = 'Selesai';
    notice = { type:'ok', text:`Laporan "${nama(r)}" ditandai selesai.` };
  } else {
    const input = $('#why' + id);
    const alasan = input ? input.value.trim() : '';
    if (act !== 'Setuju' && !alasan) {
      whyErr[id] = `Isi alasan terlebih dahulu untuk ${act.toLowerCase()} laporan ini.`;
      render();
      $('#why' + id)?.focus();
      return;
    }
    delete whyErr[id];
    const snapPool = pool();
    db.h.unshift({
      waktu: new Date().toLocaleString('id-ID'),
      aksi: act,
      target: nama(r),
      alasan,
      kriteria: db.k.map(k => ({ id: k.id, nama: k.nama, jenis: k.jenis, bobot: k.bobot, tipe: k.tipe, satuan: k.satuan })),
      bobot: db.k.map(k => k.bobot + '%'),
      rank: topsis(snapPool).sorted.map(({ r: item, v }) => ({ nama: nama(item), vals: { ...(item.vals || {}) }, v }))
    });
    r.status = { Setuju:'Disetujui', Tunda:'Dinilai', Tolak:'Ditolak' }[act];
    r.note = act === 'Tunda' ? 'Ditunda: ' + alasan : alasan;
    const labelMap = { Setuju:'disetujui', Tunda:'ditunda', Tolak:'ditolak' };
    notice = { type:'ok', text:`Keputusan untuk "${nama(r)}" berhasil dicatat sebagai ${labelMap[act]}.` };
  }
  save();
  render();
});

document.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const id = e.target.id;

  if (id === 'login') {
    const u = AKUN[d.email.trim().toLowerCase()];
    if (!u || u[0] !== d.pw) {
      $('#err').textContent = 'Email atau password salah.';
      return;
    }
    role = u[1]; notice = null; whyErr = {}; draftK = null;
    location.hash = 'dashboard';
    return render();
  }

  if (id === 'lapor') {
    const fas = d.fas.trim();
    const lok = d.lok.trim();
    const desk = d.desk.trim();
    const tgl = d.tgl || '';
    const perVal = (d.per || '').trim() || (tgl ? tgl.slice(0, 7) : 'Umum');
    if (lok && !db.lok.includes(lok)) db.lok.push(lok);
    if (d.kat && !db.kat.includes(d.kat)) db.kat.push(d.kat);

    if (editAlt) {
      const target = db.a.find(x => x.id === editAlt);
      if (target) {
        Object.assign(target, { fas, lok, kat: d.kat, pelapor: (d.pelapor || '').trim(), tgl, per: perVal, desk });
        notice = { type:'ok', text:`Perubahan laporan "${fas} – ${lok}" berhasil disimpan.` };
      }
      editAlt = 0;
    } else {
      db.a.push({ id: Date.now(), fas, lok, kat: d.kat, pelapor: (d.pelapor || '').trim(), tgl, per: perVal, desk, vals: null, status: 'Baru', note: '' });
      notice = { type:'ok', text:`Laporan "${fas} – ${lok}" berhasil ditambahkan.` };
    }
    save();
    return render();
  }

  if (id === 'skor') {
    const r = db.a.find(x => x.id === edit);
    if (!r) return;
    r.vals = {};
    db.k.forEach(k => { r.vals[k.id] = Number(d['k_' + k.id]); });
    if (r.status === 'Baru') r.status = 'Dinilai';
    notice = { type:'ok', text:`Nilai untuk "${nama(r)}" berhasil disimpan.` };
    save();
    location.hash = 'laporan';
    return render();
  }

  if (id === 'krit') {
    syncDraftKFromDom();
    if (draftK.some(k => !k.nama.trim())) {
      notice = { type:'err', text:'Semua nama kriteria wajib diisi.' };
      render(); window.scrollTo({ top: 0, behavior: 'auto' }); return;
    }
    const sum = draftK.reduce((s, k) => s + (Number(k.bobot) || 0), 0);
    if (Math.abs(sum - 100) > 0.001) {
      notice = { type:'err', text:`Total bobot saat ini ${Math.round(sum * 1000) / 1000}%. Sesuaikan atau tekan "Ratakan ke 100%".` };
      render(); window.scrollTo({ top: 0, behavior: 'auto' }); return;
    }
    if (draftK.some(k => k.tipe === 'rubrik' && (!Array.isArray(k.rubrik) || k.rubrik.length < 2 || k.rubrik.some(o => !o.trim())))) {
      notice = { type:'err', text:'Setiap kriteria rubrik wajib memiliki minimal 2 opsi skor yang terisi.' };
      render(); window.scrollTo({ top: 0, behavior: 'auto' }); return;
    }
    db.k = draftK.map(k => ({
      ...k,
      nama: k.nama.trim(),
      satuan: (k.satuan || '').trim(),
      bobot: Number(k.bobot),
      rubrik: k.tipe === 'rubrik' ? k.rubrik.map(o => o.trim()) : null
    }));
    draftK = null;
    save();
    const inc = incompleteCount(db.a);
    notice = inc > 0
      ? { type:'warn', text:`Kriteria disimpan (${db.k.length} kriteria). Ada ${inc} laporan aktif yang perlu dilengkapi nilainya.` }
      : { type:'ok', text:`Kriteria dan bobot TOPSIS berhasil disimpan (${db.k.length} kriteria).` };
    render(); window.scrollTo({ top: 0, behavior: 'auto' });
    return;
  }

  if (id === 'formKat') {
    const val = (d.kat || '').trim();
    if (!val) return;
    if (db.kat.some(k => k.toLowerCase() === val.toLowerCase())) {
      notice = { type:'err', text:`Kategori "${val}" sudah ada.` };
    } else {
      db.kat.push(val);
      save();
      notice = { type:'ok', text:`Kategori "${val}" ditambahkan.` };
    }
    return render();
  }

  if (id === 'formLok') {
    const val = (d.lok || '').trim();
    if (!val) return;
    if (db.lok.some(l => l.toLowerCase() === val.toLowerCase())) {
      notice = { type:'err', text:`Lokasi "${val}" sudah ada.` };
    } else {
      db.lok.push(val);
      save();
      notice = { type:'ok', text:`Lokasi "${val}" ditambahkan.` };
    }
    return render();
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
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
