
"use strict";
// ============================================================
// DATA
// ============================================================
const CATEGORIES=["Dasar Pemrograman","Jaringan Komputer","Basis Data","Sistem Operasi","Struktur Data","Teknologi Informasi"];
const WORDS=[
{text:"algoritma",category:"Dasar Pemrograman",hint:"Urutan langkah logis untuk menyelesaikan suatu masalah.",example:"Mengurutkan nilai dari terkecil ke terbesar."},
{text:"variabel",category:"Dasar Pemrograman",hint:"Wadah bernama di memori untuk menyimpan nilai yang dapat berubah.",example:"let skor = 100;"},
{text:"fungsi",category:"Dasar Pemrograman",hint:"Blok kode yang menjalankan tugas tertentu dan dapat dipanggil ulang.",example:"function hitungLuas(p,l){ return p*l; }"},
{text:"rekursi",category:"Dasar Pemrograman",hint:"Teknik fungsi memanggil dirinya sendiri hingga kondisi dasar terpenuhi.",example:"faktorial(n) = n * faktorial(n-1)"},
{text:"boolean",category:"Dasar Pemrograman",hint:"Tipe data logika bernilai benar (true) atau salah (false).",example:"const isLogin = true;"},
{text:"iterasi",category:"Dasar Pemrograman",hint:"Proses pengulangan instruksi hingga kondisi berhenti terpenuhi.",example:"for (let i=0; i<5; i++)"},
{text:"kondisional",category:"Dasar Pemrograman",hint:"Percabangan alur program berdasarkan evaluasi benar/salah.",example:"if (nilai >= 75) { lulus(); }"},
{text:"sintaks",category:"Dasar Pemrograman",hint:"Aturan tata bahasa penulisan kode agar dapat dijalankan.",example:"Kurung kurawal dan titik koma pada JS/C."},
{text:"debugging",category:"Dasar Pemrograman",hint:"Proses mencari dan memperbaiki kesalahan pada kode program.",example:"Pasang breakpoint di DevTools."},
{text:"polimorfisme",category:"Dasar Pemrograman",hint:"Kemampuan objek berbeda merespons metode yang sama secara unik.",example:"suara() berbeda pada Kucing dan Anjing."},
{text:"enkapsulasi",category:"Dasar Pemrograman",hint:"Menyembunyikan detail implementasi dan hanya mengekspos antarmuka publik.",example:"Properti private diakses via getter/setter."},
{text:"pewarisan",category:"Dasar Pemrograman",hint:"Mekanisme kelas anak mewarisi atribut dan metode dari kelas induk.",example:"class Kucing extends Hewan {}"},
{text:"objek",category:"Dasar Pemrograman",hint:"Instansi dari sebuah kelas yang memiliki atribut dan perilaku.",example:"const mobil = new Kendaraan('Avanza');"},
{text:"kompilasi",category:"Dasar Pemrograman",hint:"Proses menerjemahkan kode sumber menjadi kode mesin sebelum dijalankan.",example:"gcc main.c -o main"},
{text:"ekspresi",category:"Dasar Pemrograman",hint:"Kombinasi nilai, variabel, dan operator yang menghasilkan satu nilai.",example:"(a + b) * c"},
{text:"server",category:"Jaringan Komputer",hint:"Sistem yang menyediakan layanan dan sumber daya bagi klien.",example:"Web server Nginx melayani permintaan HTML."},
{text:"protokol",category:"Jaringan Komputer",hint:"Aturan standar yang mengatur cara pertukaran data antarperangkat.",example:"HTTPS untuk komunikasi web terenkripsi."},
{text:"latensi",category:"Jaringan Komputer",hint:"Waktu tunda antara pengiriman permintaan hingga respons diterima.",example:"Ping 15 ms ke server game lokal."},
{text:"bandwidth",category:"Jaringan Komputer",hint:"Kapasitas maksimum aliran data yang dapat dikirim per detik.",example:"Koneksi 100 Mbps."},
{text:"firewall",category:"Jaringan Komputer",hint:"Sistem keamanan yang menyaring lalu lintas jaringan berdasarkan aturan.",example:"Membuka port TCP 8000 di Windows Firewall."},
{text:"router",category:"Jaringan Komputer",hint:"Perangkat yang meneruskan paket data antarjaringan berbeda.",example:"Router Wi-Fi menghubungkan HP ke internet."},
{text:"domain",category:"Jaringan Komputer",hint:"Nama alamat yang mudah diingat untuk mengidentifikasi IP server.",example:"github.com"},
{text:"subnet",category:"Jaringan Komputer",hint:"Pembagian jaringan IP besar menjadi segmen lebih kecil.",example:"Subnet mask 255.255.255.0"},
{text:"paket",category:"Jaringan Komputer",hint:"Unit data kecil yang dikirimkan melalui jaringan secara terpisah.",example:"File video dipecah jadi ribuan paket TCP/IP."},
{text:"gateway",category:"Jaringan Komputer",hint:"Titik gerbang yang menghubungkan jaringan lokal dengan jaringan luar.",example:"Default gateway 192.168.1.1"},
{text:"topologi",category:"Jaringan Komputer",hint:"Susunan fisik atau logis perangkat dalam suatu jaringan.",example:"Topologi bintang: semua node ke switch pusat."},
{text:"switch",category:"Jaringan Komputer",hint:"Perangkat yang menghubungkan beberapa perangkat dalam satu LAN.",example:"Switch 24 port di laboratorium komputer."},
{text:"vpn",category:"Jaringan Komputer",hint:"Jaringan virtual privat yang menghubungkan perangkat lewat terowongan terenkripsi.",example:"VPN perusahaan untuk akses intranet dari rumah."},
{text:"dhcp",category:"Jaringan Komputer",hint:"Protokol yang otomatis mendistribusikan konfigurasi IP ke perangkat.",example:"Router rumah sebagai server DHCP."},
{text:"proxy",category:"Jaringan Komputer",hint:"Server perantara antara klien dan server tujuan untuk keamanan atau cache.",example:"Proxy sekolah memfilter konten internet."},
{text:"database",category:"Basis Data",hint:"Kumpulan data terorganisir yang disimpan dan diakses secara elektronik.",example:"PostgreSQL menyimpan data pengguna."},
{text:"kueri",category:"Basis Data",hint:"Permintaan terstruktur untuk mengambil atau memanipulasi data.",example:"SELECT nama FROM users ORDER BY skor DESC;"},
{text:"indeks",category:"Basis Data",hint:"Struktur penunjuk posisi untuk mempercepat pencarian data.",example:"CREATE INDEX idx_email ON users(email);"},
{text:"relasi",category:"Basis Data",hint:"Hubungan logis antartabel menggunakan kunci penghubung.",example:"Satu pelanggan memiliki banyak pesanan."},
{text:"skema",category:"Basis Data",hint:"Cetak biru struktur tabel, kolom, tipe data, dan relasi.",example:"Definisi kolom id, nama, tanggal_buat."},
{text:"normalisasi",category:"Basis Data",hint:"Penataan tabel untuk mengurangi duplikasi dan anomali data.",example:"Memisahkan tabel alamat dari tabel pelanggan."},
{text:"transaksi",category:"Basis Data",hint:"Sekumpulan operasi yang harus berhasil seluruhnya atau dibatalkan bersama.",example:"Transfer saldo: debit pengirim dan kredit penerima."},
{text:"atribut",category:"Basis Data",hint:"Kolom yang mendeskripsikan entitas di dalam tabel.",example:"Atribut nim dan jurusan pada tabel mahasiswa."},
{text:"entitas",category:"Basis Data",hint:"Objek nyata yang datanya disimpan sebagai tabel.",example:"Entitas Produk, Pelanggan, Faktur."},
{text:"agregasi",category:"Basis Data",hint:"Operasi pengelompokan dan perhitungan ringkasan banyak baris.",example:"COUNT(*), SUM(total), AVG(nilai)"},
{text:"view",category:"Basis Data",hint:"Tabel virtual hasil kueri tersimpan untuk menyederhanakan akses data.",example:"CREATE VIEW top_mahasiswa AS SELECT..."},
{text:"trigger",category:"Basis Data",hint:"Prosedur otomatis yang dieksekusi merespons operasi pada tabel.",example:"Trigger audit log saat data dihapus."},
{text:"replikasi",category:"Basis Data",hint:"Proses menyinkronkan salinan data ke beberapa server.",example:"Replikasi master-slave untuk high availability."},
{text:"kuncitamu",category:"Basis Data",hint:"Kolom yang merujuk ke kunci utama tabel lain untuk membuat hubungan.",example:"order.customer_id merujuk ke customer.id"},
{text:"prosedur",category:"Basis Data",hint:"Sekumpulan pernyataan SQL tersimpan yang dapat dipanggil dengan nama.",example:"CALL hitung_diskon(id_pelanggan, total);"},
{text:"kernel",category:"Sistem Operasi",hint:"Inti sistem operasi yang mengelola CPU, memori, dan perangkat keras.",example:"Linux Kernel mengatur penjadwalan proses."},
{text:"deadlock",category:"Sistem Operasi",hint:"Kondisi proses saling menunggu sumber daya sehingga macet total.",example:"Proses A menunggu printer yang dikunci proses B."},
{text:"thread",category:"Sistem Operasi",hint:"Unit eksekusi terkecil dalam proses yang dapat berjalan secara konkuren.",example:"Thread UI terpisah dari thread pengunduhan file."},
{text:"proses",category:"Sistem Operasi",hint:"Program yang sedang dieksekusi beserta ruang memorinya.",example:"Browser Chrome berjalan sebagai beberapa proses."},
{text:"memori",category:"Sistem Operasi",hint:"Ruang penyimpanan sementara berkecepatan tinggi untuk data program.",example:"RAM 16 GB menampung aplikasi aktif."},
{text:"partisi",category:"Sistem Operasi",hint:"Pembagian logis ruang penyimpanan fisik menjadi beberapa bagian.",example:"Drive C: sistem dan Drive D: data."},
{text:"terminal",category:"Sistem Operasi",hint:"Antarmuka berbasis teks untuk menjalankan perintah ke sistem operasi.",example:"PowerShell di Windows atau Bash di Linux."},
{text:"kompilator",category:"Sistem Operasi",hint:"Program yang menerjemahkan kode sumber menjadi kode mesin.",example:"GCC mengompilasi kode C menjadi executable."},
{text:"direktori",category:"Sistem Operasi",hint:"Wadah dalam sistem berkas yang mengelompokkan file dan subdirektori.",example:"C:\\coba_deh\\GAME_Komas"},
{text:"penjadwal",category:"Sistem Operasi",hint:"Komponen OS yang menentukan urutan dan alokasi CPU untuk proses.",example:"Penjadwal preemptif menghentikan proses untuk memberi giliran lain."},
{text:"driver",category:"Sistem Operasi",hint:"Perangkat lunak yang memungkinkan OS berkomunikasi dengan hardware.",example:"Driver printer mengonversi dokumen jadi perintah printer."},
{text:"virtualisasi",category:"Sistem Operasi",hint:"Teknologi menjalankan beberapa sistem operasi di atas satu hardware.",example:"VMware menjalankan Linux di atas Windows."},
{text:"paging",category:"Sistem Operasi",hint:"Teknik manajemen memori yang membagi proses menjadi halaman tetap.",example:"OS memindahkan halaman jarang dipakai ke disk (swap)."},
{text:"semafor",category:"Sistem Operasi",hint:"Variabel kontrol untuk mengelola akses ke sumber daya bersama.",example:"Semafor biner mencegah dua thread menulis file bersamaan."},
{text:"caching",category:"Sistem Operasi",hint:"Menyimpan data sering diakses di memori cepat untuk mempercepat akses.",example:"Processor cache L1/L2 menyimpan instruksi yang sering digunakan."},
{text:"array",category:"Struktur Data",hint:"Struktur data yang menyimpan elemen bertipe sama secara berurutan.",example:"const angka = [10, 20, 30, 40];"},
{text:"tumpukan",category:"Struktur Data",hint:"Struktur data LIFO — elemen terakhir masuk adalah yang pertama keluar.",example:"Riwayat Undo (Ctrl+Z) pada editor teks."},
{text:"antrean",category:"Struktur Data",hint:"Struktur data FIFO — elemen pertama masuk diproses lebih dahulu.",example:"Antrean pencetakan dokumen pada printer."},
{text:"pohon",category:"Struktur Data",hint:"Struktur data hierarkis berbentuk simpul akar dan cabang tanpa siklus.",example:"Struktur DOM HTML dan sistem folder."},
{text:"graf",category:"Struktur Data",hint:"Kumpulan simpul yang saling terhubung oleh sisi berarah atau tak berarah.",example:"Peta rute jalan pada aplikasi navigasi."},
{text:"hash",category:"Struktur Data",hint:"Nilai ringkas hasil pemetaan kunci data untuk pencarian cepat O(1).",example:"HashMap menyimpan pasangan kunci-nilai."},
{text:"simpul",category:"Struktur Data",hint:"Elemen dasar penyusun linked list, pohon, atau graf.",example:"Node pada linked list menyimpan data dan pointer next."},
{text:"pointer",category:"Struktur Data",hint:"Variabel yang menyimpan alamat memori dari variabel lain.",example:"int *ptr = &angka; // bahasa C"},
{text:"matriks",category:"Struktur Data",hint:"Array dua dimensi berbentuk baris dan kolom.",example:"Papan catur 8x8 atau piksel gambar."},
{text:"heap",category:"Struktur Data",hint:"Pohon biner khusus yang menjaga nilai maksimum atau minimum di akar.",example:"Priority queue untuk menjadwalkan tugas penting."},
{text:"linkedlist",category:"Struktur Data",hint:"Kumpulan simpul yang saling terhubung lewat pointer.",example:"Linked list doubly untuk playlist musik dua arah."},
{text:"deque",category:"Struktur Data",hint:"Antrean dua ujung yang mendukung penambahan dan penghapusan di kedua sisi.",example:"Deque untuk algoritma sliding window maximum."},
{text:"trie",category:"Struktur Data",hint:"Pohon khusus untuk menyimpan dan mencari string berdasarkan awalan.",example:"Autocomplete pada mesin pencari menggunakan trie."},
{text:"rekursif",category:"Struktur Data",hint:"Struktur yang didefinisikan mengacu pada dirinya sendiri.",example:"Pohon biner rekursif: setiap node punya subtree kiri dan kanan."},
{text:"sorting",category:"Struktur Data",hint:"Proses mengurutkan elemen dalam struktur data sesuai kriteria tertentu.",example:"Bubble sort, merge sort, quicksort."},
{text:"komputasi",category:"Teknologi Informasi",hint:"Pemrosesan data menggunakan sistem komputer.",example:"Cloud computing untuk layanan skala besar."},
{text:"repositori",category:"Teknologi Informasi",hint:"Lokasi penyimpanan terpusat untuk kode sumber beserta riwayat perubahan.",example:"Repository GitHub menyimpan kode proyek."},
{text:"kerangka",category:"Teknologi Informasi",hint:"Struktur dasar kode siap pakai untuk mempercepat pembangunan aplikasi.",example:"React, Laravel, Express."},
{text:"asinkron",category:"Teknologi Informasi",hint:"Pola eksekusi tugas di latar belakang tanpa memblokir proses utama.",example:"fetch() dengan async/await."},
{text:"cache",category:"Teknologi Informasi",hint:"Penyimpanan sementara cepat untuk mempercepat akses data berulang.",example:"Browser menyimpan CSS di cache lokal."},
{text:"biner",category:"Teknologi Informasi",hint:"Sistem bilangan berbasis dua menggunakan digit 0 dan 1.",example:"Desimal 5 = biner 101."},
{text:"heksadesimal",category:"Teknologi Informasi",hint:"Sistem bilangan berbasis 16 memakai digit 0-9 dan huruf A-F.",example:"Kode warna CSS #1D4ED8."},
{text:"autentikasi",category:"Teknologi Informasi",hint:"Proses verifikasi identitas pengguna sebelum memberi akses.",example:"Login dengan kata sandi dan kode OTP."},
{text:"metadata",category:"Teknologi Informasi",hint:"Data yang mendeskripsikan data lain dan memberikan konteks.",example:"Metadata foto JPEG: tanggal, lokasi GPS, model kamera."},
{text:"skalabilitas",category:"Teknologi Informasi",hint:"Kemampuan sistem menangani peningkatan beban tanpa degradasi performa.",example:"Cloud menambah server otomatis saat trafik meningkat."},
{text:"kontainer",category:"Teknologi Informasi",hint:"Unit ringan yang mengemas aplikasi beserta seluruh dependensinya.",example:"Docker container berjalan konsisten di berbagai lingkungan."},
{text:"devops",category:"Teknologi Informasi",hint:"Praktik menggabungkan pengembangan dan operasional untuk mempercepat pengiriman.",example:"Pipeline CI/CD otomatis menguji dan mendeploy kode."},
{text:"api",category:"Teknologi Informasi",hint:"Antarmuka pemrograman yang memungkinkan dua aplikasi berkomunikasi.",example:"REST API mengembalikan data JSON ke aplikasi klien."},
{text:"opensource",category:"Teknologi Informasi",hint:"Perangkat lunak dengan kode sumber terbuka yang dapat dimodifikasi.",example:"Linux, Python, React adalah proyek open source."},
{text:"microservice",category:"Teknologi Informasi",hint:"Arsitektur yang memecah aplikasi menjadi layanan kecil independen.",example:"Layanan pembayaran dan notifikasi dipisah."}
];

// ============================================================
// KONFIGURASI
// ============================================================
const DIFFICULTIES={
  easy:  {label:"Mudah", baseSpeed:42,speedStep:6, baseSpawn:3.2,minSpawn:1.35,maxWords:5},
  medium:{label:"Sedang",baseSpeed:58,speedStep:8, baseSpawn:2.4,minSpawn:1.05,maxWords:6},
  hard:  {label:"Sulit", baseSpeed:76,speedStep:10,baseSpawn:1.7,minSpawn:0.80,maxWords:7}
};

const ACHIEVEMENTS=[
  {id:"first_blood",    name:"First Blood",     desc:"Menyelesaikan permainan pertama."},
  {id:"speed_demon",    name:"Speed Demon",      desc:"Mencapai kecepatan minimal 50 WPM."},
  {id:"perfect_typist", name:"Perfect Typist",   desc:"Akurasi 100% dengan min. 10 kata."},
  {id:"combo_master",   name:"Combo Master",     desc:"Combo minimal 15 kata beruntun."},
  {id:"survivor",       name:"Survivor",         desc:"Bertahan hingga Level 5 atau lebih."},
  {id:"daily_champion", name:"Daily Champion",   desc:"Menuntaskan target Daily Challenge."},
  {id:"knowledge_seeker",name:"Knowledge Seeker",desc:"Bermain di semua 6 kategori materi."},
  {id:"endless_runner", name:"Endless Runner",   desc:"Skor minimal 2.500 di Endless Mode."}
];

const SUPABASE_CONFIG={url:"",anonKey:"",table:"leaderboard"};

// ============================================================
// STORAGE KEYS & DEFAULTS
// ============================================================
const SK={
  records:"syntax_rush_records_v1",
  history:"syntax_rush_history_v1",
  achievements:"syntax_rush_achievements_v1",
  daily:"syntax_rush_daily_v1",
  leaderboard:"syntax_rush_leaderboard_v1",
  prefs:"syntax_rush_prefs_v1"
};
const DEF_RECORDS={bestScore:0,bestWpm:0,bestCpm:0,bestAccuracy:0,bestLevel:0,bestCombo:0,totalGames:0,endlessBestScore:0,endlessBestLevel:0};
const DEF_PREFS={theme:"light",reduceMotion:false,usedCategories:[],playerName:"",muted:false};

function readStor(key,fallback){
  try{
    const raw=localStorage.getItem(key);
    if(!raw) return Array.isArray(fallback)?[...fallback]:{...fallback};
    const p=JSON.parse(raw);
    return Array.isArray(fallback)?p:{...fallback,...p};
  }catch{return Array.isArray(fallback)?[...fallback]:{...fallback};}
}
function writeStor(key,val){
  try{localStorage.setItem(key,JSON.stringify(val));}catch{}
}

// ============================================================
// AUDIO
// ============================================================
const SoundFX=(()=>{
  let ctx=null;
  let muted=false;
  function ensure(){
    if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(A)ctx=new A();}
    if(ctx&&ctx.state==="suspended")ctx.resume();
  }
  function tone(freq,dur,type="sine",vol=0.08,end=null){
    if(muted)return;
    ensure();if(!ctx)return;
    const now=ctx.currentTime,osc=ctx.createOscillator(),g=ctx.createGain();
    osc.type=type;osc.frequency.setValueAtTime(freq,now);
    if(end!==null)osc.frequency.exponentialRampToValueAtTime(Math.max(20,end),now+dur);
    g.gain.setValueAtTime(vol,now);g.gain.exponentialRampToValueAtTime(0.001,now+dur);
    osc.connect(g);g.connect(ctx.destination);osc.start(now);osc.stop(now+dur);
  }
  return{
    isMuted:()=>muted,
    setMuted:(v)=>{muted=v;},
    toggleMute:()=>{muted=!muted;return muted;},
    keyCorrect:()=>tone(620,.045,"triangle",.05,720),
    keyWrong:()=>tone(160,.09,"sawtooth",.06,110),
    wordDone:()=>{tone(523,.08,"sine",.08);setTimeout(()=>tone(784,.12,"sine",.08),55);},
    lifeLost:()=>tone(260,.22,"sawtooth",.08,120),
    gameOver:()=>{tone(240,.18,"triangle",.09,180);setTimeout(()=>tone(165,.35,"triangle",.09,95),160);}
  };
})();

// ============================================================
// DOM REFS
// ============================================================
const dom={
  arena:document.getElementById("arena"),
  dangerZone:document.getElementById("danger-zone"),
  arenaBanner:document.getElementById("arena-banner"),
  wordsLayer:document.getElementById("words-layer"),
  baselineBar:document.getElementById("baseline-bar"),
  mobileInput:document.getElementById("mobile-input"),
  btnMobileKbd:document.getElementById("btn-mobile-kbd"),
  toastStack:document.getElementById("toast-stack"),
  hudScore:document.getElementById("hud-score"),
  hudWpm:document.getElementById("hud-wpm"),
  hudCpm:document.getElementById("hud-cpm"),
  metricTimer:document.getElementById("metric-timer"),
  hudTimer:document.getElementById("hud-timer"),
  hudLevel:document.getElementById("hud-level"),
  hudCombo:document.getElementById("hud-combo"),
  hudAccuracy:document.getElementById("hud-accuracy"),
  hudLives:document.getElementById("hud-lives"),
  hintBadge:document.getElementById("hint-badge"),
  hintText:document.getElementById("hint-text"),
  btnTheme:document.getElementById("btn-theme"),
  iconSun:document.getElementById("icon-sun"),
  iconMoon:document.getElementById("icon-moon"),
  btnMotion:document.getElementById("btn-motion"),
  motionLabel:document.getElementById("motion-label"),
  btnMute:document.getElementById("btn-mute"),
  iconSoundOn:document.getElementById("icon-sound-on"),
  iconSoundOff:document.getElementById("icon-sound-off"),
  muteLabel:document.getElementById("mute-label"),
  btnPause:document.getElementById("btn-pause"),
  iconPause:document.getElementById("icon-pause"),
  iconPlay:document.getElementById("icon-play"),
  pauseLabel:document.getElementById("pause-label"),
  screenStart:document.getElementById("screen-start"),
  screenPause:document.getElementById("screen-pause"),
  screenGameOver:document.getElementById("screen-gameover"),
  dashTabs:document.getElementById("dash-tabs"),
  modeGrid:document.getElementById("mode-grid"),
  timerConfigRow:document.getElementById("timer-config-row"),
  timerPills:document.getElementById("timer-pills"),
  dailyBox:document.getElementById("daily-box"),
  dailyDateLabel:document.getElementById("daily-date-label"),
  dailyStatusBadge:document.getElementById("daily-status-badge"),
  dailyTargetDesc:document.getElementById("daily-target-desc"),
  selectCategory:document.getElementById("select-category"),
  diffGrid:document.getElementById("difficulty-grid"),
  pbScore:document.getElementById("pb-score"),
  pbWpm:document.getElementById("pb-wpm"),
  pbAcc:document.getElementById("pb-acc"),
  pbGames:document.getElementById("pb-games"),
  btnResetRecords:document.getElementById("btn-reset-records"),
  dictSearch:document.getElementById("dict-search"),
  dictFilter:document.getElementById("dict-filter"),
  dictList:document.getElementById("dict-list"),
  achGrid:document.getElementById("ach-grid"),
  historyTbody:document.getElementById("history-tbody"),
  historyCountLabel:document.getElementById("history-count-label"),
  btnClearHistory:document.getElementById("btn-clear-history"),
  lbStatusNotice:document.getElementById("lb-status-notice"),
  lbTbody:document.getElementById("lb-tbody"),
  btnStart:document.getElementById("btn-start"),
  btnResume:document.getElementById("btn-resume"),
  btnQuitToMenu:document.getElementById("btn-quit-to-menu"),
  btnRestart:document.getElementById("btn-restart"),
  btnMenu:document.getElementById("btn-menu"),
  goKicker:document.getElementById("go-kicker"),
  goTitle:document.getElementById("go-title"),
  goDailyResult:document.getElementById("go-daily-result"),
  goScore:document.getElementById("go-score"),
  goWpm:document.getElementById("go-wpm"),
  goCpm:document.getElementById("go-cpm"),
  goAccuracy:document.getElementById("go-accuracy"),
  goLevel:document.getElementById("go-level"),
  goMaxCombo:document.getElementById("go-max-combo"),
  goWordsChars:document.getElementById("go-words-chars"),
  goErrMissed:document.getElementById("go-err-missed"),
  goLbForm:document.getElementById("go-lb-form"),
  goPlayerName:document.getElementById("go-player-name"),
  btnSaveLb:document.getElementById("btn-save-lb"),
  goMissedList:document.getElementById("go-missed-list")
};

// ============================================================
// GAME STATE
// ============================================================
const state={
  status:"start",mode:"classic",category:"all",difficulty:"medium",
  timerDuration:60,timeLeft:60,elapsedPlayTime:0,
  score:0,level:1,lives:3,combo:0,maxCombo:0,
  wordsCleared:0,correctKeys:0,totalKeys:0,
  activeWords:[],lockedWordId:null,missedWords:[],recentWords:[],
  spawnTimer:0,nextWordId:1,rafId:null,lastTimestamp:0,
  bannerTimer:null,lastSessionSummary:null
};

// ============================================================
// HELPERS
// ============================================================
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}

function getLocalDateKey(){
  const n=new Date();
  return `${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`;
}

function getDailyChallenge(){
  const dk=getLocalDateKey();
  let h=2166136261;
  for(let i=0;i<dk.length;i++){h^=dk.charCodeAt(i);h=Math.imul(h,16777619);}
  const seed=Math.abs(h);
  const diffs=["easy","medium","hard"];
  const diff=diffs[seed%diffs.length];
  const cat=seed%4===0?"all":CATEGORIES[seed%CATEGORIES.length];
  const targetScore=700+(seed%6)*200;
  const targetWpm=22+(seed%5)*4;
  const targetAcc=80+(seed%3)*5;
  const dl=readStor(SK.daily,{});
  const completed=Boolean(dl[dk]&&dl[dk].completed);
  return{dateKey:dk,difficulty:diff,category:cat,targetScore,targetWpm,targetAcc,completed,record:dl[dk]||null};
}

function showToast(title,message,type=""){
  if(!dom.toastStack)return;
  const item=document.createElement("div");
  item.className="toast-item"+(type?" "+type:"");
  item.innerHTML=`<div class="toast-title">${esc(title)}</div><div>${esc(message)}</div>`;
  dom.toastStack.appendChild(item);
  setTimeout(()=>{if(item.parentNode)item.parentNode.removeChild(item);},3600);
}

function showArenaBanner(text,variant=""){
  if(!dom.arenaBanner)return;
  const p=readStor(SK.prefs,DEF_PREFS);
  if(p.reduceMotion)return;
  dom.arenaBanner.className=("arena-banner "+(variant+" visible")).trim();
  dom.arenaBanner.textContent=text;
  clearTimeout(state.bannerTimer);
  state.bannerTimer=setTimeout(()=>dom.arenaBanner.classList.remove("visible"),1200);
}

function spawnScoreFloat(x,y,pts){
  const p=readStor(SK.prefs,DEF_PREFS);
  if(p.reduceMotion)return;
  const el=document.createElement("div");
  el.className="score-float";
  el.textContent="+"+pts;
  el.style.left=Math.max(12,x)+"px";
  el.style.top=Math.max(12,y)+"px";
  dom.wordsLayer.appendChild(el);
  setTimeout(()=>{if(el.parentNode)el.parentNode.removeChild(el);},600);
}

function getMultiplier(combo){return 1+Math.floor(combo/5);}
function getEffectiveDifficulty(){return state.mode==="daily"?getDailyChallenge().difficulty:state.difficulty;}
function getEffectiveCategory(){return state.mode==="daily"?getDailyChallenge().category:state.category;}

function isMobileCtx(){
  return window.matchMedia("(hover:none) and (pointer:coarse)").matches||window.innerWidth<=768;
}

function getCurrentSpeed(){
  const cfg=DIFFICULTIES[getEffectiveDifficulty()];
  const bonus=state.mode==="endless"?(state.level-1)*(cfg.speedStep+1.5):(state.level-1)*cfg.speedStep;
  const raw=cfg.baseSpeed+bonus;
  const h=dom.wordsLayer?dom.wordsLayer.clientHeight:520;
  const scale=isMobileCtx()?Math.max(.35,Math.min(.75,h/520)):Math.max(.65,Math.min(1,h/520));
  return raw*scale;
}

function getCurrentSpawnInterval(){
  const cfg=DIFFICULTIES[getEffectiveDifficulty()];
  const minSp=state.mode==="endless"?Math.max(.6,cfg.minSpawn-.2):cfg.minSpawn;
  const base=Math.max(minSp,cfg.baseSpawn-(state.level-1)*.16);
  return isMobileCtx()?base*1.25:base;
}

function getMaxActiveWords(){
  const cfg=DIFFICULTIES[getEffectiveDifficulty()];
  if(state.mode==="endless")return Math.min(9,cfg.maxWords+Math.floor((state.level-1)/2));
  return cfg.maxWords;
}

function getTypingMetrics(){
  const mins=state.elapsedPlayTime/60;
  const wpm=state.elapsedPlayTime>=1?Math.round((state.correctKeys/5)/mins):0;
  const cpm=state.elapsedPlayTime>=1?Math.round(state.correctKeys/mins):0;
  const acc=state.totalKeys===0?100:Math.round((state.correctKeys/state.totalKeys)*100);
  return{wpm,cpm,acc};
}

// ============================================================
// HUD & HINT
// ============================================================
function updateHUD(){
  const mult=getMultiplier(state.combo);
  const{wpm,cpm,acc}=getTypingMetrics();
  dom.hudScore.textContent=state.score.toLocaleString("id-ID");
  dom.hudWpm.textContent=String(wpm);
  dom.hudCpm.textContent=String(cpm);
  dom.hudLevel.textContent=String(state.level);
  dom.hudCombo.textContent=`${state.combo} (${mult}x)`;
  dom.hudCombo.classList.toggle("combo-active",mult>1);
  dom.hudAccuracy.textContent=`${acc}%`;
  if(state.mode==="timer"){
    dom.metricTimer.style.display="flex";
    dom.hudTimer.textContent=`${Math.ceil(Math.max(0,state.timeLeft))}s`;
  }else{
    dom.metricTimer.style.display="none";
  }
  dom.hudLives.querySelectorAll(".heart-icon").forEach((h,i)=>h.classList.toggle("lost",i>=state.lives));
}

function updateHintPanel(){
  let target=state.activeWords.find(w=>w.id===state.lockedWordId);
  if(!target&&state.activeWords.length>0){
    target=state.activeWords.reduce((low,c)=>c.y>low.y?c:low);
  }
  if(target){
    const locked=target.id===state.lockedWordId;
    dom.hintBadge.textContent=locked?`TERKUNCI · ${target.category}`:target.category;
    dom.hintBadge.classList.toggle("active",locked);
    dom.hintText.textContent=`${target.text.toUpperCase()} — ${target.hint}`;
    dom.hintText.classList.remove("muted");
  }else{
    dom.hintBadge.textContent="DEFINISI";
    dom.hintBadge.classList.remove("active");
    dom.hintText.textContent="Ketik huruf pertama kata yang muncul untuk mengunci target.";
    dom.hintText.classList.add("muted");
  }
}

function flashBaseline(type){
  const cls=type==="success"?"flash-success":"flash-danger";
  dom.baselineBar.classList.remove("flash-success","flash-danger");
  void dom.baselineBar.offsetWidth;
  dom.baselineBar.classList.add(cls);
  setTimeout(()=>dom.baselineBar.classList.remove(cls),160);
}

function renderWordLetters(w){
  const el=w.el.querySelector(".word-letters");
  el.innerHTML=
    `<span class="char-typed">${w.text.slice(0,w.typedCount)}</span>`+
    `<span class="char-current">${w.text.slice(w.typedCount,w.typedCount+1)}</span>`+
    `<span class="char-pending">${w.text.slice(w.typedCount+1)}</span>`;
  w.el.classList.toggle("locked",w.id===state.lockedWordId);
}

// ============================================================
// SPAWN & LIFECYCLE
// ============================================================
function spawnWord(){
  if(state.activeWords.length>=getMaxActiveWords())return;
  const cat=getEffectiveCategory();
  const pool0=cat==="all"?WORDS:WORDS.filter(w=>w.category===cat);
  const active=new Set(state.activeWords.map(w=>w.text));
  let pool=pool0.filter(w=>!active.has(w.text)&&!state.recentWords.includes(w.text));
  if(!pool.length)pool=pool0.filter(w=>!active.has(w.text));
  if(!pool.length)return;

  const entry=pool[Math.floor(Math.random()*pool.length)];
  state.recentWords.push(entry.text);
  const maxRecent=Math.min(8,Math.max(1,pool0.length-2));
  if(state.recentWords.length>maxRecent)state.recentWords.shift();

  const el=document.createElement("div");
  el.className="word-token";
  el.innerHTML=`<span class="word-category-pill">${entry.category}</span><span class="word-letters"></span>`;
  dom.wordsLayer.appendChild(el);

  const w={id:state.nextWordId++,text:entry.text,category:entry.category,hint:entry.hint,
    x:0,y:-44,width:el.offsetWidth,height:el.offsetHeight,typedCount:0,el};
  renderWordLetters(w);
  w.width=el.offsetWidth;w.height=el.offsetHeight;
  const aw=dom.wordsLayer.clientWidth;
  const minX=20,maxX=Math.max(minX,aw-w.width-16);
  w.x=minX+Math.random()*(maxX-minX);
  w.el.style.transform=`translate3d(${w.x}px,${w.y}px,0)`;
  state.activeWords.push(w);
  updateHintPanel();
}

function removeWord(w){
  if(w.el&&w.el.parentNode)w.el.parentNode.removeChild(w.el);
  state.activeWords=state.activeWords.filter(a=>a.id!==w.id);
  if(state.lockedWordId===w.id)state.lockedWordId=null;
}

function clearArenaWords(){
  dom.wordsLayer.innerHTML="";
  state.activeWords=[];
  state.lockedWordId=null;
}

// ============================================================
// GAME LOOP
// ============================================================
function gameLoop(ts){
  if(state.status!=="playing")return;
  if(!state.lastTimestamp)state.lastTimestamp=ts;
  const dt=Math.min((ts-state.lastTimestamp)/1000,.1);
  state.lastTimestamp=ts;
  state.elapsedPlayTime+=dt;

  if(state.mode==="timer"){
    state.timeLeft-=dt;
    if(state.timeLeft<=0){state.timeLeft=0;updateHUD();endGame("timeup");return;}
  }

  state.spawnTimer-=dt;
  if(state.spawnTimer<=0){spawnWord();state.spawnTimer=getCurrentSpawnInterval();}

  const arenaH=dom.wordsLayer.clientHeight;
  const speed=getCurrentSpeed();
  const dangerThresh=arenaH*.84;
  const missed=[];
  let anyDanger=false;

  for(const w of state.activeWords){
    w.y+=speed*dt;
    w.el.style.transform=`translate3d(${w.x}px,${w.y}px,0)`;
    const inDanger=w.y+w.height>=dangerThresh;
    if(inDanger)anyDanger=true;
    w.el.classList.toggle("in-danger",inDanger);
    if(w.y+w.height>=arenaH-2)missed.push(w);
  }

  dom.dangerZone.classList.toggle("critical",anyDanger);
  updateHUD();

  for(const w of missed){
    handleWordMissed(w);
    if(state.status!=="playing")return;
  }
  state.rafId=requestAnimationFrame(gameLoop);
}

function handleWordMissed(w){
  state.missedWords.push({text:w.text,category:w.category,hint:w.hint});
  removeWord(w);
  state.lives-=1;
  state.combo=0;
  flashBaseline("danger");
  updateHUD();
  updateHintPanel();
  if(state.lives<=0){
    endGame("lives");
  }else{
    SoundFX.lifeLost();
  }
}

// ============================================================
// INPUT HANDLING
// ============================================================
function focusMobileInput(){
  if(state.status!=="playing"||!dom.mobileInput)return;
  dom.mobileInput.focus({preventScroll:true});
}

function processTypedChar(rawChar){
  if(state.status!=="playing")return;
  const ch=rawChar.toLowerCase();
  let target=state.activeWords.find(w=>w.id===state.lockedWordId);

  if(!target){
    const cands=state.activeWords.filter(w=>w.text[0]===ch);
    if(!cands.length){
      state.totalKeys++;state.combo=0;
      SoundFX.keyWrong();updateHUD();return;
    }
    target=cands.reduce((low,c)=>c.y>low.y?c:low);
    state.lockedWordId=target.id;
  }

  state.totalKeys++;
  if(ch===target.text[target.typedCount]){
    state.correctKeys++;
    target.typedCount++;
    SoundFX.keyCorrect();
    if(target.typedCount>=target.text.length){
      completeWord(target);
    }else{
      renderWordLetters(target);
      updateHUD();updateHintPanel();
    }
  }else{
    state.combo=0;
    SoundFX.keyWrong();
    target.el.classList.remove("error-flash");
    void target.el.offsetWidth;
    target.el.classList.add("error-flash");
    setTimeout(()=>{if(target.el)target.el.classList.remove("error-flash");},180);
    updateHUD();
  }
}

function handleKeyDown(e){
  if(e.key==="Escape"){
    if(state.status==="playing")pauseGame();
    else if(state.status==="paused")resumeGame();
    return;
  }
  if(state.status!=="playing")return;
  if(e.target===dom.mobileInput)return;
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key.length!==1)return;
  if(e.key===" ")e.preventDefault();
  processTypedChar(e.key);
}

function handleMobileInput(){
  const v=dom.mobileInput.value;
  if(!v)return;
  dom.mobileInput.value="";
  for(const ch of v){if(ch.trim().length===1)processTypedChar(ch);}
}

function completeWord(w){
  state.wordsCleared++;
  state.combo++;
  if(state.combo>state.maxCombo)state.maxCombo=state.combo;
  const mult=getMultiplier(state.combo);
  const pts=w.text.length*10*mult;
  state.score+=pts;
  spawnScoreFloat(w.x,w.y,pts);

  if(state.combo>0&&state.combo%5===0){
    dom.hudCombo.classList.remove("pop");
    void dom.hudCombo.offsetWidth;
    dom.hudCombo.classList.add("pop");
    showArenaBanner(`COMBO ${state.combo}! (${mult}x SKOR)`,state.combo>=10?"amber":"");
  }

  const newLevel=1+Math.floor(state.wordsCleared/6);
  if(newLevel>state.level){
    state.level=newLevel;
    showArenaBanner(`LEVEL ${state.level}`,"green");
  }

  removeWord(w);
  SoundFX.wordDone();
  flashBaseline("success");
  updateHUD();updateHintPanel();
}

// ============================================================
// GAME FLOW
// ============================================================
function resetState(){
  if(state.rafId){cancelAnimationFrame(state.rafId);state.rafId=null;}
  clearArenaWords();
  dom.dangerZone.classList.remove("critical");
  Object.assign(state,{score:0,level:1,lives:3,combo:0,maxCombo:0,
    wordsCleared:0,correctKeys:0,totalKeys:0,elapsedPlayTime:0,
    timeLeft:state.timerDuration,missedWords:[],recentWords:[],
    spawnTimer:.25,lastTimestamp:0});
  updateHUD();updateHintPanel();
}

function startGame(){
  resetState();
  state.status="playing";

  const cat=getEffectiveCategory();
  if(cat!=="all"){
    const p=readStor(SK.prefs,DEF_PREFS);
    if(!p.usedCategories.includes(cat)){p.usedCategories.push(cat);writeStor(SK.prefs,p);}
  }

  dom.screenStart.classList.add("hidden");
  dom.screenPause.classList.add("hidden");
  dom.screenGameOver.classList.add("hidden");
  dom.btnPause.disabled=false;
  updatePauseUI(false);
  if(document.activeElement)document.activeElement.blur();
  if(isMobileCtx())focusMobileInput();
  state.rafId=requestAnimationFrame(gameLoop);
}

function pauseGame(){
  if(state.status!=="playing")return;
  state.status="paused";
  if(state.rafId){cancelAnimationFrame(state.rafId);state.rafId=null;}
  dom.screenPause.classList.remove("hidden");
  updatePauseUI(true);
}

function resumeGame(){
  if(state.status!=="paused")return;
  state.status="playing";
  state.lastTimestamp=0;
  dom.screenPause.classList.add("hidden");
  updatePauseUI(false);
  if(document.activeElement)document.activeElement.blur();
  if(isMobileCtx())focusMobileInput();
  state.rafId=requestAnimationFrame(gameLoop);
}

function updatePauseUI(paused){
  dom.iconPause.style.display=paused?"none":"block";
  dom.iconPlay.style.display=paused?"block":"none";
  dom.pauseLabel.textContent=paused?"Lanjut":"Jeda";
}

function getModeLabel(){
  const m={classic:"Klasik",timer:`Timer ${state.timerDuration}s`,endless:"Endless",daily:"Daily"};
  return m[state.mode]||"Klasik";
}

function returnToMenu(){
  resetState();
  state.status="start";
  dom.btnPause.disabled=true;
  dom.screenPause.classList.add("hidden");
  dom.screenGameOver.classList.add("hidden");
  renderDashboardPanels();
  dom.screenStart.classList.remove("hidden");
}

// ============================================================
// END GAME
// ============================================================
function endGame(reason="lives"){
  state.status="gameover";
  if(state.rafId){cancelAnimationFrame(state.rafId);state.rafId=null;}
  dom.dangerZone.classList.remove("critical");
  SoundFX.gameOver();
  dom.btnPause.disabled=true;
  updatePauseUI(false);

  const{wpm,cpm,acc}=getTypingMetrics();
  const wrongKeys=Math.max(0,state.totalKeys-state.correctKeys);
  const effDiff=getEffectiveDifficulty();
  const effCat=getEffectiveCategory();
  const modeLabel=getModeLabel();

  dom.goKicker.textContent=reason==="timeup"?"Waktu Habis":"Sesi Selesai";
  dom.goTitle.textContent=`Laporan Akhir — ${modeLabel}`;
  dom.goScore.textContent=state.score.toLocaleString("id-ID");
  dom.goWpm.textContent=String(wpm);
  dom.goCpm.textContent=String(cpm);
  dom.goAccuracy.textContent=`${acc}%`;
  dom.goLevel.textContent=String(state.level);
  dom.goMaxCombo.textContent=String(state.maxCombo);
  dom.goWordsChars.textContent=`${state.wordsCleared} / ${state.correctKeys}`;
  dom.goErrMissed.textContent=`${wrongKeys} / ${state.missedWords.length}`;

  // Rekor Pribadi
  const rec=readStor(SK.records,DEF_RECORDS);
  const broken=[];
  if(state.score>rec.bestScore){rec.bestScore=state.score;broken.push("Skor");}
  if(wpm>rec.bestWpm){rec.bestWpm=wpm;broken.push("WPM");}
  if(cpm>rec.bestCpm)rec.bestCpm=cpm;
  if(acc>rec.bestAccuracy&&state.wordsCleared>0)rec.bestAccuracy=acc;
  if(state.level>rec.bestLevel)rec.bestLevel=state.level;
  if(state.maxCombo>rec.bestCombo)rec.bestCombo=state.maxCombo;
  if(state.mode==="endless"){
    if(state.score>rec.endlessBestScore)rec.endlessBestScore=state.score;
    if(state.level>rec.endlessBestLevel)rec.endlessBestLevel=state.level;
  }
  const hadPrev=rec.totalGames>0;
  rec.totalGames++;
  writeStor(SK.records,rec);
  if(hadPrev&&broken.length>0)showToast("Rekor Baru!",`Rekor ${broken.join(" & ")} terpecahkan!`);

  // Daily
  let dailyWon=false;
  if(state.mode==="daily"){
    const d=getDailyChallenge();
    dailyWon=state.score>=d.targetScore&&wpm>=d.targetWpm&&acc>=d.targetAcc;
    dom.goDailyResult.style.display="block";
    dom.goDailyResult.innerHTML=dailyWon
      ?`<strong style="color:var(--signal-green)">Daily Challenge Berhasil!</strong> Target ${d.targetScore} skor, ${d.targetWpm} WPM, ${d.targetAcc}% akurasi terpenuhi.`
      :`<strong style="color:var(--signal-amber)">Belum Tercapai.</strong> Target: ${d.targetScore} skor, ${d.targetWpm} WPM, ${d.targetAcc}% akurasi.`;
    const dl=readStor(SK.daily,{});
    dl[d.dateKey]={completed:(dl[d.dateKey]?.completed||false)||dailyWon,bestScore:Math.max(state.score,dl[d.dateKey]?.bestScore||0)};
    writeStor(SK.daily,dl);
  }else{
    dom.goDailyResult.style.display="none";
  }

  // Riwayat
  const hist=readStor(SK.history,[]);
  hist.unshift({date:new Date().toISOString(),mode:modeLabel,
    category:effCat==="all"?"Semua":effCat,difficulty:DIFFICULTIES[effDiff].label,
    score:state.score,wpm,cpm,accuracy:acc,level:state.level});
  if(hist.length>50)hist.length=50;
  writeStor(SK.history,hist);

  evaluateAchievements({wpm,acc,dailyWon});

  state.lastSessionSummary={score:state.score,wpm,accuracy:acc,mode:modeLabel};
  const p=readStor(SK.prefs,DEF_PREFS);
  dom.goPlayerName.value=p.playerName||"";
  dom.goLbForm.style.display=state.score>0?"flex":"none";
  dom.btnSaveLb.disabled=false;
  dom.btnSaveLb.textContent="Simpan Skor";

  renderMissedList();
  renderDashboardPanels();
  dom.screenGameOver.classList.remove("hidden");
}

function evaluateAchievements({wpm,acc,dailyWon}){
  const unlocked=readStor(SK.achievements,{});
  const p=readStor(SK.prefs,DEF_PREFS);
  const checks={
    first_blood:true,
    speed_demon:wpm>=50,
    perfect_typist:acc===100&&state.wordsCleared>=10,
    combo_master:state.maxCombo>=15,
    survivor:state.level>=5,
    daily_champion:dailyWon,
    knowledge_seeker:p.usedCategories.length>=CATEGORIES.length,
    endless_runner:state.mode==="endless"&&state.score>=2500
  };
  let changed=false;
  for(const a of ACHIEVEMENTS){
    if(!unlocked[a.id]&&checks[a.id]){
      unlocked[a.id]={unlockedAt:new Date().toISOString()};
      changed=true;
      showToast("Pencapaian Terbuka!",`${a.name}: ${a.desc}`);
    }
  }
  if(changed)writeStor(SK.achievements,unlocked);
}

function renderMissedList(){
  if(!state.missedWords.length){
    dom.goMissedList.innerHTML=`<div class="missed-empty">Tidak ada kata yang lolos. Sempurna!</div>`;
    return;
  }
  const uniq=new Map();
  for(const it of state.missedWords)if(!uniq.has(it.text))uniq.set(it.text,it);
  dom.goMissedList.innerHTML=Array.from(uniq.values())
    .map(it=>`<div class="missed-item"><span class="missed-word">${esc(it.text)}</span><span class="missed-hint">${esc(it.hint)}</span></div>`)
    .join("");
}

// ============================================================
// DASHBOARD RENDER
// ============================================================
function renderPersonalBest(){
  const r=readStor(SK.records,DEF_RECORDS);
  dom.pbScore.textContent=r.bestScore.toLocaleString("id-ID");
  dom.pbWpm.textContent=String(r.bestWpm);
  dom.pbAcc.textContent=`${r.bestAccuracy}%`;
  dom.pbGames.textContent=String(r.totalGames);
}

function renderDailyBox(){
  const d=getDailyChallenge();
  const catLabel=d.category==="all"?"Semua Kategori":d.category;
  dom.dailyDateLabel.textContent=`Tantangan ${d.dateKey}`;
  dom.dailyStatusBadge.textContent=d.completed?"Selesai ✓":"Tersedia";
  dom.dailyStatusBadge.classList.toggle("badge-done",d.completed);
  dom.dailyTargetDesc.textContent=
    `${DIFFICULTIES[d.difficulty].label} · ${catLabel} · Target: Skor ≥ ${d.targetScore}, WPM ≥ ${d.targetWpm}, Akurasi ≥ ${d.targetAcc}%.`;
}

function renderDictionary(){
  const q=(dom.dictSearch.value||"").trim().toLowerCase();
  const cat=dom.dictFilter.value;
  const filtered=WORDS.filter(w=>{
    const mc=cat==="all"||w.category===cat;
    const mq=!q||w.text.includes(q)||w.hint.toLowerCase().includes(q)||w.example.toLowerCase().includes(q);
    return mc&&mq;
  });
  if(!filtered.length){
    dom.dictList.innerHTML=`<div class="missed-empty" style="color:var(--ink-muted)">Istilah tidak ditemukan.</div>`;
    return;
  }
  dom.dictList.innerHTML=filtered.map(w=>
    `<div class="dict-card"><div class="dict-card-head"><span class="dict-term">${esc(w.text)}</span><span class="dict-cat">${esc(w.category)}</span></div>`+
    `<div class="dict-def">${esc(w.hint)}</div><div class="dict-ex">Contoh: ${esc(w.example)}</div></div>`
  ).join("");
}

function renderAchievements(){
  const unlocked=readStor(SK.achievements,{});
  dom.achGrid.innerHTML=ACHIEVEMENTS.map(a=>{
    const open=Boolean(unlocked[a.id]);
    const icon=open
      ?`<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>`
      :`<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`;
    return `<div class="ach-card ${open?"unlocked":"locked"}">
      <svg class="ach-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${icon}</svg>
      <div><div class="ach-name">${esc(a.name)}</div><div class="ach-desc">${esc(a.desc)}</div></div>
    </div>`;
  }).join("");
}

function renderHistory(){
  const hist=readStor(SK.history,[]);
  dom.historyCountLabel.textContent=`${hist.length} sesi tersimpan secara lokal.`;
  if(!hist.length){
    dom.historyTbody.innerHTML=`<tr><td colspan="6" style="color:var(--ink-muted)">Belum ada riwayat.</td></tr>`;
    return;
  }
  dom.historyTbody.innerHTML=hist.map(row=>{
    const dt=new Date(row.date);
    const ds=`${dt.toLocaleDateString("id-ID")} ${dt.toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})}`;
    return `<tr><td>${ds}</td><td>${esc(row.mode)}</td><td class="mono">${row.score.toLocaleString("id-ID")}</td><td class="mono">${row.wpm}</td><td class="mono">${row.accuracy}%</td><td class="mono">${row.level}</td></tr>`;
  }).join("");
}

async function renderLeaderboard(){
  if(SUPABASE_CONFIG.url&&SUPABASE_CONFIG.anonKey){
    dom.lbStatusNotice.textContent="Terhubung ke Supabase Online.";
    try{
      const res=await fetch(`${SUPABASE_CONFIG.url}/rest/v1/${SUPABASE_CONFIG.table}?select=player_name,mode,score,wpm,accuracy&order=score.desc&limit=15`,
        {headers:{apikey:SUPABASE_CONFIG.anonKey,Authorization:`Bearer ${SUPABASE_CONFIG.anonKey}`}});
      if(res.ok){renderLbRows((await res.json()).map(r=>({name:r.player_name,mode:r.mode,score:r.score,wpm:r.wpm,accuracy:r.accuracy})));return;}
    }catch{dom.lbStatusNotice.textContent="Gagal memuat Supabase; tampilkan Lokal.";}
  }
  renderLbRows(readStor(SK.leaderboard,[]));
}

function renderLbRows(rows){
  if(!rows||!rows.length){
    dom.lbTbody.innerHTML=`<tr><td colspan="6" style="color:var(--ink-muted)">Belum ada skor. Mainkan satu sesi lalu simpan.</td></tr>`;
    return;
  }
  dom.lbTbody.innerHTML=rows.map((r,i)=>
    `<tr><td class="mono">${i+1}</td><td>${esc(r.name)}</td><td>${esc(r.mode)}</td><td class="mono">${Number(r.score).toLocaleString("id-ID")}</td><td class="mono">${r.wpm}</td><td class="mono">${r.accuracy}%</td></tr>`
  ).join("");
}

async function saveScoreToLeaderboard(){
  if(!state.lastSessionSummary)return;
  const name=(dom.goPlayerName.value||"").trim()||"Anonim";
  const p=readStor(SK.prefs,DEF_PREFS);
  p.playerName=name;writeStor(SK.prefs,p);
  const entry={name,mode:state.lastSessionSummary.mode,score:state.lastSessionSummary.score,
    wpm:state.lastSessionSummary.wpm,accuracy:state.lastSessionSummary.accuracy,date:new Date().toISOString()};
  const local=readStor(SK.leaderboard,[]);
  local.push(entry);local.sort((a,b)=>b.score-a.score);
  if(local.length>20)local.length=20;
  writeStor(SK.leaderboard,local);
  if(SUPABASE_CONFIG.url&&SUPABASE_CONFIG.anonKey){
    try{await fetch(`${SUPABASE_CONFIG.url}/rest/v1/${SUPABASE_CONFIG.table}`,
      {method:"POST",headers:{"Content-Type":"application/json",apikey:SUPABASE_CONFIG.anonKey,Authorization:`Bearer ${SUPABASE_CONFIG.anonKey}`},
       body:JSON.stringify({player_name:entry.name,mode:entry.mode,score:entry.score,wpm:entry.wpm,accuracy:entry.accuracy})});}catch{}
  }
  dom.btnSaveLb.disabled=true;
  dom.btnSaveLb.textContent="Tersimpan ✓";
  renderLeaderboard();
}

function renderDashboardPanels(){
  renderPersonalBest();
  renderDailyBox();
  renderDictionary();
  renderAchievements();
  renderHistory();
  renderLeaderboard();
}

// ============================================================
// PREFERENCES
// ============================================================
function applyPreferences(){
  const p=readStor(SK.prefs,DEF_PREFS);
  document.documentElement.setAttribute("data-theme",p.theme==="dark"?"dark":"light");
  dom.iconSun.style.display=p.theme==="dark"?"none":"block";
  dom.iconMoon.style.display=p.theme==="dark"?"block":"none";
  document.body.classList.toggle("reduce-motion",Boolean(p.reduceMotion));
  dom.motionLabel.textContent=p.reduceMotion?"Minimal":"Efek";
  SoundFX.setMuted(Boolean(p.muted));
  dom.iconSoundOn.style.display=p.muted?"none":"block";
  dom.iconSoundOff.style.display=p.muted?"block":"none";
  dom.muteLabel.textContent=p.muted?"Bisu":"Suara";
}

// ============================================================
// INIT — EVENT LISTENERS
// ============================================================
function init(){
  applyPreferences();

  document.addEventListener("keydown",handleKeyDown);
  dom.mobileInput.addEventListener("input",handleMobileInput);
  dom.btnMobileKbd.addEventListener("click",focusMobileInput);
  dom.arena.addEventListener("click",e=>{
    if(state.status==="playing"&&!e.target.closest(".overlay-backdrop"))focusMobileInput();
  });

  // Visual Viewport (mobile keyboard)
  if(window.visualViewport){
    const sync=()=>document.documentElement.style.setProperty("--vvh",`${window.visualViewport.height}px`);
    window.visualViewport.addEventListener("resize",sync);
    sync();
  }

  // Tab navigasi
  dom.dashTabs.addEventListener("click",e=>{
    const btn=e.target.closest(".dash-tab");
    if(!btn)return;
    const t=btn.dataset.tab;
    dom.dashTabs.querySelectorAll(".dash-tab").forEach(el=>el.classList.toggle("active",el===btn));
    document.querySelectorAll(".tab-pane").forEach(p=>p.classList.toggle("active",p.id===`tab-${t}`));
  });

  // Mode permainan
  dom.modeGrid.addEventListener("click",e=>{
    const btn=e.target.closest(".mode-option");
    if(!btn)return;
    state.mode=btn.dataset.mode;
    dom.modeGrid.querySelectorAll(".mode-option").forEach(el=>el.classList.toggle("selected",el===btn));
    dom.timerConfigRow.style.display=state.mode==="timer"?"block":"none";
    dom.dailyBox.style.display=state.mode==="daily"?"block":"none";
    const isDaily=state.mode==="daily";
    dom.selectCategory.disabled=isDaily;
    dom.diffGrid.style.opacity=isDaily?".5":"1";
    dom.diffGrid.style.pointerEvents=isDaily?"none":"auto";
    if(state.mode==="daily")renderDailyBox();
  });

  // Durasi timer
  dom.timerPills.addEventListener("click",e=>{
    const btn=e.target.closest(".pill-btn");
    if(!btn)return;
    state.timerDuration=Number(btn.dataset.sec);
    dom.timerPills.querySelectorAll(".pill-btn").forEach(el=>el.classList.toggle("selected",el===btn));
  });

  // Kategori & kesulitan
  dom.selectCategory.addEventListener("change",()=>{state.category=dom.selectCategory.value;});
  dom.diffGrid.addEventListener("click",e=>{
    const btn=e.target.closest(".diff-option");
    if(!btn)return;
    state.difficulty=btn.dataset.diff;
    dom.diffGrid.querySelectorAll(".diff-option").forEach(el=>el.classList.toggle("selected",el===btn));
  });

  // Kamus
  dom.dictSearch.addEventListener("input",renderDictionary);
  dom.dictFilter.addEventListener("change",renderDictionary);

  // Reset rekor
  dom.btnResetRecords.addEventListener("click",()=>{
    if(window.confirm("Reset seluruh Rekor Pribadi, Pencapaian, dan Data Harian?")) {
      writeStor(SK.records,DEF_RECORDS);
      writeStor(SK.achievements,{});
      writeStor(SK.daily,{});
      const p=readStor(SK.prefs,DEF_PREFS);
      p.usedCategories=[];
      writeStor(SK.prefs,p);
      renderDashboardPanels();
      showToast("Rekor Direset","Data rekor dan pencapaian telah dibersihkan.");
    }
  });

  // Hapus riwayat
  dom.btnClearHistory.addEventListener("click",()=>{
    if(window.confirm("Hapus seluruh riwayat permainan?")) {
      writeStor(SK.history,[]);
      renderHistory();
    }
  });

  // Simpan skor
  dom.btnSaveLb.addEventListener("click",saveScoreToLeaderboard);

  // Tema
  dom.btnTheme.addEventListener("click",()=>{
    const p=readStor(SK.prefs,DEF_PREFS);
    p.theme=p.theme==="dark"?"light":"dark";
    writeStor(SK.prefs,p);applyPreferences();
    if(document.activeElement)document.activeElement.blur();
  });

  // Motion
  dom.btnMotion.addEventListener("click",()=>{
    const p=readStor(SK.prefs,DEF_PREFS);
    p.reduceMotion=!p.reduceMotion;
    writeStor(SK.prefs,p);applyPreferences();
    if(document.activeElement)document.activeElement.blur();
  });

  // Mute — simpan ke localStorage
  dom.btnMute.addEventListener("click",()=>{
    const p=readStor(SK.prefs,DEF_PREFS);
    p.muted=!p.muted;
    writeStor(SK.prefs,p);
    SoundFX.setMuted(p.muted);
    dom.iconSoundOn.style.display=p.muted?"none":"block";
    dom.iconSoundOff.style.display=p.muted?"block":"none";
    dom.muteLabel.textContent=p.muted?"Bisu":"Suara";
    if(document.activeElement)document.activeElement.blur();
  });

  // Tombol utama permainan
  dom.btnStart.addEventListener("click",startGame);
  dom.btnRestart.addEventListener("click",startGame);
  dom.btnResume.addEventListener("click",resumeGame);
  dom.btnQuitToMenu.addEventListener("click",returnToMenu);
  dom.btnMenu.addEventListener("click",returnToMenu);
  dom.btnPause.addEventListener("click",()=>{
    if(state.status==="playing")pauseGame();
    else if(state.status==="paused")resumeGame();
  });

  renderDashboardPanels();
  updateHUD();
}

init();

