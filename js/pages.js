window.KratonFlipbook = window.KratonFlipbook || {};

window.KratonFlipbook.Pages = (function () {
  var Ill = window.KratonFlipbook.Illustrations;

  var pagesData = [
    {
      num: 1,
      id: 'sampul',
      shortTitle: 'Sampul Batik Parang',
      subtitle: 'Halaman Depan',
      narrationTitle: 'Sampul Bahan Ajar Guru',
      narration:
        'Selamat datang di Flipbook Bahan Ajar Guru bertema Kraton Yogyakarta untuk materi Mengenal Sudut di Sekitar Kita. Silakan klik panah emas di kanan untuk membuka Kata Pengantar dan Daftar Isi.',
      render: function () {
        return `
          <div class="cover-page">
            ${Ill.batikParangSvg('front')}
            <div class="cover-frame">
              <div>
                <span class="cover-badge">Bahan Ajar Guru • Kurikulum Merdeka</span>
                <h2 class="cover-title">Mengenal Sudut<br/>di Sekitar Kita</h2>
                <p class="cover-subtitle">Eksplorasi Geometri Kontekstual Budaya Kraton Yogyakarta</p>
              </div>

              <div class="cover-emblem-wrap">
                ${Ill.kratonEmblemSvg()}
              </div>

              <div style="width:100%">
                <button class="klik-audio-btn" data-speak-page="1" title="Klik untuk mendengar audio narasi sampul">
                  🔊 Klik: Dengar Pengantar Sampul
                </button>
                <button class="cover-open-btn" data-goto-page="2" style="margin-left:6px">
                  Buka Buku ▶
                </button>
                <div class="cover-meta" style="margin-top:10px">
                  <strong>Mengenal Sudut di Sekitar Kita • Fase C (Kelas V SD)</strong><br/>
                  <span>Motif Sampul: Batik Parang Rusak • Edisi Interaktif Heyzine</span>
                </div>
              </div>
            </div>
          </div>
        `;
      }
    },
    {
      num: 2,
      id: 'kata-pengantar',
      shortTitle: 'Kata Pengantar',
      subtitle: 'Sambutan & Identitas Modul',
      narrationTitle: 'Kata Pengantar',
      narration:
        'Kata Pengantar. Sugeng rawuh Bapak dan Ibu Guru hebat. Bahan ajar ini memadukan konsep matematika tentang sudut dengan kearifan lokal arsitektur serta budaya Kraton Yogyakarta agar pembelajaran terasa dekat, bermakna, dan menyenangkan bagi peserta didik.',
      render: function () {
        return `
          <div class="page-inner">
            <div class="page-header-row">
              <span class="page-kicker">Kata Pengantar</span>
              <button class="klik-audio-btn" data-speak-page="2">🔊 Klik Narasi</button>
            </div>
            <h2 class="page-title">Sugeng Rawuh, Bapak/Ibu Guru</h2>
            <p class="page-lead">
              Puji syukur ke hadirat Tuhan Yang Maha Esa, flipbook <strong>Bahan Ajar Guru: Mengenal Sudut di Sekitar Kita</strong> ini hadir sebagai pendamping mengajar yang interaktif dengan nuansa luhur <em>Kraton Ngayogyakarta Hadiningrat</em>.
            </p>
            <div class="page-body">
              <p>
                Konsep sudut sering kali terasa abstrak bagi siswa apabila hanya digambarkan dengan garis di papan tulis. Melalui pendekatan kontekstual budaya Yogyakarta—mulai dari atap <em>Joglo Bangsal Kencono</em>, tiang <em>Soko Guru</em>, hingga <em>Gunungan Wayang</em>—guru dapat mengajak siswa menemukan bahwa matematika hidup di sekitar kita.
              </p>
              <div class="kraton-card gold-accent">
                <h3>Identitas Bahan Ajar</h3>
                <ul>
                  <li><strong>Mata Pelajaran:</strong> Mengenal Sudut di Sekitar Kita</li>
                  <li><strong>Fase / Kelas:</strong> Fase C / Kelas V SD</li>
                  <li><strong>Alokasi Waktu:</strong> 2 × 35 Menit (1 Pertemuan)</li>
                  <li><strong>Tujuan Pembelajaran:</strong> Peserta didik mampu mengenali bagian sudut, membedakan jenis sudut, serta mengukur sudut menggunakan busur derajat.</li>
                </ul>
              </div>
              <p style="font-style:italic; text-align:right; margin-top:10px; color:#5a4636;">
                Yogyakarta, 2026<br/>
                <strong>Tim Penyusun Bahan Ajar</strong>
              </p>
            </div>
            <div class="page-footer-num">
              <span>Tema Kraton Yogyakarta</span>
              <span>Halaman 2</span>
            </div>
          </div>
        `;
      }
    },
    {
      num: 3,
      id: 'daftar-isi',
      shortTitle: 'Daftar Isi',
      subtitle: 'Peta Materi Lengkap',
      narrationTitle: 'Daftar Isi Bahan Ajar',
      narration:
        'Halaman Daftar Isi. Bapak dan Ibu Guru dapat langsung mengklik setiap judul bab pada halaman kanan ini atau pada panel Daftar Isi di sisi kanan layar untuk melompat ke halaman materi yang dituju.',
      render: function () {
        var items = [
          { num: 1, title: 'Sampul Batik Parang Kraton Yogyakarta' },
          { num: 2, title: 'Kata Pengantar & Identitas Modul Ajar' },
          { num: 3, title: 'Daftar Isi Bahan Ajar' },
          { num: 4, title: 'Bab 1: Apa Itu Sudut & Bagiannya?' },
          { num: 5, title: 'Bab 2: Mengenal Jenis-Jenis Sudut' },
          { num: 6, title: 'Bab 3: Sudut di Sekitar Kraton Yogyakarta' },
          { num: 7, title: 'Bab 4: Mengukur dengan Busur Derajat' },
          { num: 8, title: 'Panduan Mengajar Guru & LKPD Siswa' },
          { num: 9, title: 'Evaluasi Interaktif Kelas' },
          { num: 10, title: 'Kunci Jawaban, Rubrik & Glosarium' },
          { num: 11, title: 'Catatan Refleksi Guru & Pustaka' },
          { num: 12, title: 'Sampul Belakang Batik Parang' }
        ];
        var rowsHtml = items
          .map(function (it) {
            return `
              <button class="book-toc-row" data-goto-page="${it.num}">
                <span>${it.title}</span>
                <span class="book-toc-dots"></span>
                <span class="book-toc-pg">Hal. ${it.num}</span>
              </button>
            `;
          })
          .join('');

        return `
          <div class="page-inner">
            <div class="page-header-row">
              <span class="page-kicker">Navigasi Buku (Kanan)</span>
              <button class="klik-audio-btn" data-speak-page="3">🔊 Klik Narasi</button>
            </div>
            <h2 class="page-title">Daftar Isi</h2>
            <p class="page-lead" style="margin-bottom:8px;">
              Klik salah satu bagian di bawah ini untuk menuju halaman secara langsung:
            </p>
            <div class="book-toc-list">
              ${rowsHtml}
            </div>
            <div class="page-footer-num">
              <span>Klik baris untuk melompat</span>
              <span>Halaman 3</span>
            </div>
          </div>
        `;
      }
    },
    {
      num: 4,
      id: 'bab-1',
      shortTitle: 'Bab 1: Apa Itu Sudut?',
      subtitle: 'Pengertian & Bagian Sudut',
      narrationTitle: 'Bab 1: Apa Itu Sudut?',
      narration:
        'Bab 1: Apa itu sudut? Sudut adalah daerah yang dibentuk oleh dua sinar garis lurus yang bertemu pada satu titik pangkal yang sama. Titik pertemuan itu disebut titik sudut, sedangkan kedua sinar garisnya disebut kaki sudut.',
      render: function () {
        return `
          <div class="page-inner">
            <div class="page-header-row">
              <span class="page-kicker">Bab 1 • Konsep Dasar</span>
              <button class="klik-audio-btn" data-speak-page="4">🔊 Klik Narasi</button>
            </div>
            <h2 class="page-title">Apa Itu Sudut?</h2>
            <p class="page-lead">
              <strong>Sudut</strong> adalah daerah yang dibatasi oleh dua ruas atau sinar garis lurus yang bertemu pada satu titik pangkal yang sama.
            </p>
            ${Ill.bagianSudutSvg()}
            <div class="page-body" style="margin-top:10px;">
              <div class="kraton-card">
                <h3>3 Bagian Utama Sudut</h3>
                <ul>
                  <li><strong>Titik Sudut (O):</strong> Titik pertemuan pangkal kedua garis.</li>
                  <li><strong>Kaki Sudut (OA dan OB):</strong> Dua garis lurus pembentuk sudut.</li>
                  <li><strong>Daerah Sudut (∠AOB):</strong> Ruang di antara kedua kaki sudut. Besarnya diukur dalam satuan <em>derajat (°)</em>.</li>
                </ul>
              </div>
              <div class="kraton-card gold-accent">
                <h3>Catatan Mengajar Guru</h3>
                <p>Ajak siswa merentangkan kedua lengan atau menggunakan dua lidi sate/jarum jam dinding untuk memperagakan bukaan kaki sudut yang kecil dan besar.</p>
              </div>
            </div>
            <div class="page-footer-num">
              <span>Bab 1: Konsep Dasar</span>
              <span>Halaman 4</span>
            </div>
          </div>
        `;
      }
    },
    {
      num: 5,
      id: 'bab-2',
      shortTitle: 'Bab 2: Jenis-Jenis Sudut',
      subtitle: 'Lancip, Siku-Siku, Tumpul, Lurus',
      narrationTitle: 'Bab 2: Jenis-Jenis Sudut',
      narration:
        'Bab 2: Jenis-jenis sudut. Berdasarkan besarnya, ada empat jenis sudut utama: Sudut Lancip kurang dari 90 derajat, Sudut Siku-siku tepat 90 derajat, Sudut Tumpul lebih dari 90 derajat dan kurang dari 180 derajat, serta Sudut Lurus tepat 180 derajat. Klik tiap kartu sudut untuk mendengarkan penjelasannya.',
      render: function () {
        return `
          <div class="page-inner">
            <div class="page-header-row">
              <span class="page-kicker">Bab 2 • Klasifikasi</span>
              <button class="klik-audio-btn" data-speak-page="5">🔊 Klik Narasi</button>
            </div>
            <h2 class="page-title">Jenis-Jenis Sudut</h2>
            <p class="page-lead" style="margin-bottom:6px;">
              Klik salah satu kartu sudut di bawah ini untuk mendengar audio penjelasan singkatnya:
            </p>
            <div class="angle-grid">
              <div class="angle-box" data-speak-custom="Sudut Lancip. Besarnya lebih dari 0 derajat dan kurang dari 90 derajat. Contohnya ujung gunungan wayang dan ujung atap joglo." data-speak-title="Sudut Lancip">
                ${Ill.miniAngleSvg('lancip')}
                <strong>1. Sudut Lancip</strong>
                <span>0° &lt; sudut &lt; 90° • 🔊 Klik</span>
              </div>
              <div class="angle-box" data-speak-custom="Sudut Siku-Siku. Besarnya tepat 90 derajat, tegak lurus seperti huruf L. Contohnya pertemuan tiang Soko Guru dengan lantai pendopo." data-speak-title="Sudut Siku-Siku">
                ${Ill.miniAngleSvg('siku')}
                <strong>2. Sudut Siku-Siku</strong>
                <span>Tepat 90° • 🔊 Klik</span>
              </div>
              <div class="angle-box" data-speak-custom="Sudut Tumpul. Besarnya lebih dari 90 derajat dan kurang dari 180 derajat. Contohnya puncak atap brunjung Bangsal Kencono." data-speak-title="Sudut Tumpul">
                ${Ill.miniAngleSvg('tumpul')}
                <strong>3. Sudut Tumpul</strong>
                <span>90° &lt; sudut &lt; 180° • 🔊 Klik</span>
              </div>
              <div class="angle-box" data-speak-custom="Sudut Lurus. Besarnya tepat 180 derajat membentuk satu garis lurus mendatar, seperti garis pelataran Kraton." data-speak-title="Sudut Lurus">
                ${Ill.miniAngleSvg('lurus')}
                <strong>4. Sudut Lurus</strong>
                <span>Tepat 180° • 🔊 Klik</span>
              </div>
            </div>
            <div class="kraton-card gold-accent" style="margin-top:10px;">
              <h3>Jembatan Keledai untuk Siswa</h3>
              <p><strong>Lancip</strong> = runcing/kecil, <strong>Siku-siku</strong> = tegak lurus (pojok meja/pintu), <strong>Tumpul</strong> = terbuka lebar, <strong>Lurus</strong> = datar penuh 180°.</p>
            </div>
            <div class="page-footer-num">
              <span>Bab 2: Jenis Sudut</span>
              <span>Halaman 5</span>
            </div>
          </div>
        `;
      }
    },
    {
      num: 6,
      id: 'bab-3',
      shortTitle: 'Bab 3: Sudut di Kraton',
      subtitle: 'Konteks Budaya Yogyakarta',
      narrationTitle: 'Bab 3: Sudut di Sekitar Kraton Yogyakarta',
      narration:
        'Bab 3: Sudut di sekitar Kraton Yogyakarta. Pada bangunan Joglo Bangsal Kencono, puncak atap brunjung membentuk sudut tumpul, ujung atap penanggap membentuk sudut lancip, dan tiang soko guru berdiri tegak lurus membentuk sudut siku-siku 90 derajat.',
      render: function () {
        return `
          <div class="page-inner">
            <div class="page-header-row">
              <span class="page-kicker">Bab 3 • Kontekstual Budaya</span>
              <button class="klik-audio-btn" data-speak-page="6">🔊 Klik Narasi</button>
            </div>
            <h2 class="page-title">Sudut di Sekitar Kraton</h2>
            ${Ill.kratonJogloSceneSvg()}
            <div class="page-body" style="margin-top:9px;">
              <div class="kraton-card">
                <h3>Eksplorasi Arsitektur & Benda Budaya</h3>
                <ul>
                  <li><strong>Atap Brunjung Joglo (Bangsal Kencono):</strong> Puncak bubungannya membentuk <em>sudut tumpul</em> (~105°), sedangkan tepi atap bawah membentuk <em>sudut lancip</em> (~35°).</li>
                  <li><strong>Soko Guru & Pintu Regol Kraton:</strong> Tiang kayu jati berdiri tegak lurus terhadap lantai pelataran, membentuk <em>sudut siku-siku</em> (90°).</li>
                  <li><strong>Gunungan Wayang & Kipas Tari Bedhaya:</strong> Puncak gunungan dan bukaan kipas penari memperlihatkan variasi <em>sudut lancip</em> hingga <em>tumpul</em>.</li>
                  <li><strong>Pelataran Rata Alun-Alun Utara:</strong> Garis batas pelataran lurus membentuk <em>sudut lurus</em> (180°).</li>
                </ul>
              </div>
            </div>
            <div class="page-footer-num">
              <span>Bab 3: Konteks Kraton</span>
              <span>Halaman 6</span>
            </div>
          </div>
        `;
      }
    },
    {
      num: 7,
      id: 'bab-4',
      shortTitle: 'Bab 4: Busur Derajat',
      subtitle: 'Simulasi Pengukuran Interaktif',
      narrationTitle: 'Bab 4: Mengukur Sudut dengan Busur Derajat',
      narration:
        'Bab 4: Mengukur sudut dengan busur derajat. Pertama, impitkan titik pusat busur tepat pada titik sudut. Kedua, sejajarkan salah satu kaki sudut dengan garis nol derajat. Ketiga, baca angka skala pada kaki sudut lainnya. Gunakan penggeser interaktif di halaman ini untuk mencobanya.',
      render: function () {
        return `
          <div class="page-inner">
            <div class="page-header-row">
              <span class="page-kicker">Bab 4 • Praktik Mengukur</span>
              <button class="klik-audio-btn" data-speak-page="7">🔊 Klik Narasi</button>
            </div>
            <h2 class="page-title">Mengukur dengan Busur Derajat</h2>
            <div class="kraton-card" style="margin-bottom:6px; padding:8px 10px;">
              <ol style="margin:0; padding-left:18px;">
                <li>Letakkan <strong>pusat busur</strong> tepat di atas titik sudut.</li>
                <li>Himpitkan salah satu kaki sudut ke <strong>garis 0°</strong>.</li>
                <li>Baca angka pada skala busur yang dilewati kaki sudut kedua.</li>
              </ol>
            </div>

            <div class="protractor-lab">
              <div class="protractor-lab-head">
                <span>Lab Busur Interaktif (Demo Guru)</span>
                <span id="protractor-type-badge" style="color:#b91c1c;">45° • Sudut Lancip</span>
              </div>
              <div id="protractor-svg-host">
                ${Ill.renderProtractorSvg(45)}
              </div>
              <div class="protractor-controls">
                <span style="font-size:11px;font-weight:700;">0°</span>
                <input id="protractor-slider" type="range" min="5" max="180" value="45" aria-label="Atur besar sudut" />
                <span style="font-size:11px;font-weight:700;">180°</span>
              </div>
              <div class="preset-row">
                <button class="preset-btn" data-angle="30">30°</button>
                <button class="preset-btn" data-angle="45">45°</button>
                <button class="preset-btn" data-angle="60">60°</button>
                <button class="preset-btn" data-angle="90">90° (Siku)</button>
                <button class="preset-btn" data-angle="125">125° (Tumpul)</button>
                <button class="preset-btn" data-angle="180">180° (Lurus)</button>
              </div>
            </div>

            <div class="page-footer-num">
              <span>Bab 4: Pengukuran</span>
              <span>Halaman 7</span>
            </div>
          </div>
        `;
      }
    },
    {
      num: 8,
      id: 'panduan-guru',
      shortTitle: 'Panduan Guru & LKPD',
      subtitle: 'Skenario Pembelajaran Kelas',
      narrationTitle: 'Panduan Mengajar Guru dan LKPD',
      narration:
        'Panduan Mengajar Guru dan Aktivitas Detektif Sudut. Awali pelajaran dengan menunjukkan gambar pendopo Kraton Yogyakarta, lalu bagi siswa ke dalam kelompok kecil untuk mencari minimal empat benda di sekitar kelas yang membentuk sudut lancip, siku-siku, dan tumpul.',
      render: function () {
        return `
          <div class="page-inner">
            <div class="page-header-row">
              <span class="page-kicker">Pedoman Guru & LKPD</span>
              <button class="klik-audio-btn" data-speak-page="8">🔊 Klik Narasi</button>
            </div>
            <h2 class="page-title">Skenario Mengajar & LKPD</h2>
            <div class="kraton-card">
              <h3>Langkah Pembelajaran (35 Menit Inti)</h3>
              <ol>
                <li><strong>Apersepsi (5’):</strong> Tampilkan Bab 3 (Pendopo Kraton) & nyalakan mode <em>Coret-Coret</em> untuk menandai sudut bersama siswa.</li>
                <li><strong>Eksplorasi (15’):</strong> Kelompok siswa menjadi <em>"Detektif Sudut"</em> mencari sudut pada pintu kelas, buku, penggaris segitiga, dan kipas.</li>
                <li><strong>Pengukuran (10’):</strong> Siswa mengukur sudut benda temuan menggunakan busur derajat.</li>
                <li><strong>Refleksi (5’):</strong> Presentasi hasil dan penguatan konsep oleh guru.</li>
              </ol>
            </div>
            <div class="kraton-card gold-accent">
              <h3>Format Tugas LKPD: Detektif Sudut</h3>
              <table style="width:100%; border-collapse:collapse; font-size:11px; margin-top:4px;">
                <thead>
                  <tr style="background:#e8d39f; color:#2b180a;">
                    <th style="border:1px solid #b69447; padding:4px;">Nama Benda</th>
                    <th style="border:1px solid #b69447; padding:4px;">Besar (°)</th>
                    <th style="border:1px solid #b69447; padding:4px;">Jenis Sudut</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style="border:1px solid #c9b079; padding:4px;">Pojok Papan Tulis</td>
                    <td style="border:1px solid #c9b079; padding:4px;">90°</td>
                    <td style="border:1px solid #c9b079; padding:4px;">Siku-siku</td>
                  </tr>
                  <tr>
                    <td style="border:1px solid #c9b079; padding:4px;">Bukaan Kipas Lipat</td>
                    <td style="border:1px solid #c9b079; padding:4px;">... °</td>
                    <td style="border:1px solid #c9b079; padding:4px;">...</td>
                  </tr>
                  <tr>
                    <td style="border:1px solid #c9b079; padding:4px;">Ujung Atap Maket</td>
                    <td style="border:1px solid #c9b079; padding:4px;">... °</td>
                    <td style="border:1px solid #c9b079; padding:4px;">...</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="page-footer-num">
              <span>Panduan Guru</span>
              <span>Halaman 8</span>
            </div>
          </div>
        `;
      }
    },
    {
      num: 9,
      id: 'evaluasi',
      shortTitle: 'Evaluasi Interaktif',
      subtitle: 'Kuis Klasikal Bersama Siswa',
      narrationTitle: 'Evaluasi Interaktif Kelas',
      narration:
        'Halaman Evaluasi Interaktif. Bapak dan Ibu Guru dapat mengklik pilihan jawaban bersama siswa di depan kelas untuk langsung mengecek ketepatan jawaban.',
      render: function () {
        return `
          <div class="page-inner">
            <div class="page-header-row">
              <span class="page-kicker">Asesmen Formatif</span>
              <button class="klik-audio-btn" data-speak-page="9">🔊 Klik Narasi</button>
            </div>
            <h2 class="page-title">Evaluasi Interaktif Kelas</h2>
            <div class="quiz-box">
              <div class="quiz-q" data-q="1">
                <p>1. Tiang Soko Guru Pendopo Kraton berdiri tegak lurus terhadap lantai. Sudut yang terbentuk adalah...</p>
                <div class="quiz-opts">
                  <button class="quiz-opt-btn" data-correct="false">A. Sudut Lancip (45°)</button>
                  <button class="quiz-opt-btn" data-correct="true">B. Sudut Siku-Siku (90°)</button>
                  <button class="quiz-opt-btn" data-correct="false">C. Sudut Tumpul (120°)</button>
                  <button class="quiz-opt-btn" data-correct="false">D. Sudut Lurus (180°)</button>
                </div>
                <div class="quiz-feedback"></div>
              </div>

              <div class="quiz-q" data-q="2">
                <p>2. Besar sudut puncak atap Joglo terukur 115°. Sudut tersebut termasuk jenis...</p>
                <div class="quiz-opts">
                  <button class="quiz-opt-btn" data-correct="false">A. Sudut Lancip</button>
                  <button class="quiz-opt-btn" data-correct="false">B. Sudut Siku-Siku</button>
                  <button class="quiz-opt-btn" data-correct="true">C. Sudut Tumpul</button>
                  <button class="quiz-opt-btn" data-correct="false">D. Sudut Refleks</button>
                </div>
                <div class="quiz-feedback"></div>
              </div>

              <div class="quiz-q" data-q="3">
                <p>3. Titik pertemuan pangkal dua kaki sudut disebut...</p>
                <div class="quiz-opts">
                  <button class="quiz-opt-btn" data-correct="true">A. Titik Sudut</button>
                  <button class="quiz-opt-btn" data-correct="false">B. Kaki Sudut</button>
                  <button class="quiz-opt-btn" data-correct="false">C. Daerah Sudut</button>
                  <button class="quiz-opt-btn" data-correct="false">D. Busur Derajat</button>
                </div>
                <div class="quiz-feedback"></div>
              </div>
            </div>
            <div class="page-footer-num">
              <span>Klik jawaban untuk memeriksa</span>
              <span>Halaman 9</span>
            </div>
          </div>
        `;
      }
    },
    {
      num: 10,
      id: 'kunci-glosarium',
      shortTitle: 'Kunci, Rubrik & Glosarium',
      subtitle: 'Pegangan Penilaian Guru',
      narrationTitle: 'Kunci Jawaban, Rubrik Penilaian, dan Glosarium',
      narration:
        'Halaman 10 memuat kunci jawaban evaluasi, rubrik penilaian keterampilan mengukur sudut, serta glosarium istilah budaya Kraton Yogyakarta dan geometri.',
      render: function () {
        return `
          <div class="page-inner">
            <div class="page-header-row">
              <span class="page-kicker">Pegangan Guru</span>
              <button class="klik-audio-btn" data-speak-page="10">🔊 Klik Narasi</button>
            </div>
            <h2 class="page-title">Kunci, Rubrik &amp; Glosarium</h2>
            <div class="kraton-card">
              <h3>Kunci Jawaban Evaluasi (Hal. 9)</h3>
              <p><strong>1. B</strong> (90° tegak lurus) • <strong>2. C</strong> (115° berada di antara 90° dan 180°) • <strong>3. A</strong> (Titik sudut).</p>
            </div>
            <div class="kraton-card gold-accent">
              <h3>Rubrik Penilaian Keterampilan Siswa</h3>
              <ul>
                <li><strong>Perlu Bimbingan:</strong> Masih tertukar meletakkan titik pusat busur &amp; garis 0°.</li>
                <li><strong>Cakap:</strong> Mampu membedakan 4 jenis sudut &amp; mengukur dengan selisih ≤ 5°.</li>
                <li><strong>Mahir:</strong> Tepat mengukur berbagai orientasi sudut dan memberi contoh nyata di sekitar.</li>
              </ul>
            </div>
            <div class="kraton-card">
              <h3>Glosarium Ringkas</h3>
              <ul>
                <li><strong>Busur Derajat:</strong> Alat ukur besar sudut bersatuan derajat (°).</li>
                <li><strong>Soko Guru:</strong> Empat tiang utama penyangga tengah bangunan Joglo.</li>
                <li><strong>Regol:</strong> Pintu gerbang berarsitektur tradisional di kompleks Kraton.</li>
              </ul>
            </div>
            <div class="page-footer-num">
              <span>Kunci &amp; Rubrik</span>
              <span>Halaman 10</span>
            </div>
          </div>
        `;
      }
    },
    {
      num: 11,
      id: 'refleksi-pustaka',
      shortTitle: 'Refleksi & Daftar Pustaka',
      subtitle: 'Evaluasi Mengajar Guru',
      narrationTitle: 'Catatan Refleksi Guru dan Daftar Pustaka',
      narration:
        'Halaman 11 berisi panduan refleksi guru setelah melaksanakan pembelajaran serta daftar pustaka rujukan Kurikulum Merdeka dan arsitektur tradisional Yogyakarta.',
      render: function () {
        return `
          <div class="page-inner">
            <div class="page-header-row">
              <span class="page-kicker">Penutup Materi</span>
              <button class="klik-audio-btn" data-speak-page="11">🔊 Klik Narasi</button>
            </div>
            <h2 class="page-title">Refleksi Guru &amp; Pustaka</h2>
            <div class="kraton-card">
              <h3>Pertanyaan Refleksi Guru</h3>
              <ul>
                <li>Apakah contoh bangunan Kraton Yogyakarta membantu siswa membedakan sudut lancip dan tumpul?</li>
                <li>Bagian mana dari penggunaan busur derajat yang masih perlu pendampingan ulang?</li>
                <li>Gunakan fitur <strong>Coret-Coret</strong> di atas layar untuk mencatat poin tindak lanjut kelas Anda!</li>
              </ul>
            </div>
            <div class="kraton-card gold-accent">
              <h3>Daftar Pustaka</h3>
              <ul>
                <li>Kemendikbudristek. (2022). <em>Buku Panduan Guru Matematika untuk SD/MI Kelas V Kurikulum Merdeka</em>. Jakarta.</li>
                <li>Wibowo, H. J., dkk. <em>Arsitektur Tradisional Daerah Istimewa Yogyakarta</em>. Depdikbud.</li>
                <li>Kraton Ngayogyakarta Hadiningrat — Dokumentasi Bangsal Kencono &amp; Seni Batik Parang.</li>
              </ul>
            </div>
            <p style="font-size:12px; color:#5a4636; font-style:italic; margin-top:8px;">
              "Nguri-uri kabudayan jawi lumantar kawruh matematika kang migunani."
            </p>
            <div class="page-footer-num">
              <span>Refleksi &amp; Pustaka</span>
              <span>Halaman 11</span>
            </div>
          </div>
        `;
      }
    },
    {
      num: 12,
      id: 'sampul-belakang',
      shortTitle: 'Sampul Belakang',
      subtitle: 'Penutup Batik Parang',
      narrationTitle: 'Sampul Belakang Bahan Ajar',
      narration:
        'Terima kasih telah menggunakan Flipbook Bahan Ajar Guru Mengenal Sudut di Sekitar Kita bertema Kraton Yogyakarta. Klik tombol Home emas untuk kembali ke sampul depan.',
      render: function () {
        return `
          <div class="cover-page">
            ${Ill.batikParangSvg('back')}
            <div class="cover-frame">
              <div>
                <span class="cover-badge">Sampul Belakang</span>
                <h2 class="cover-title" style="font-size:21px; margin-top:14px;">Matur Nuwun</h2>
                <p class="cover-subtitle">Semoga Bahan Ajar Ini Bermanfaat bagi Pembelajaran di Kelas</p>
              </div>

              <div style="background:rgba(25,13,6,0.75); border:1px solid rgba(212,175,55,0.5); border-radius:10px; padding:14px; font-size:12px; line-height:1.55; color:#f7ebd0;">
                Flipbook interaktif ini dilengkapi <strong>Audio Narasi ('Klik')</strong>, <strong>Daftar Isi di Kanan</strong>, <strong>Simulasi Busur Derajat</strong>, <strong>Kuis Kelas</strong>, serta alat tulis <strong>Coret-Coret</strong> untuk presentasi guru di kelas maupun pembelajaran daring.
              </div>

              <div style="width:100%">
                <button class="klik-audio-btn" data-speak-page="12">
                  🔊 Klik: Dengar Penutup
                </button>
                <button class="cover-open-btn" data-goto-page="1" style="margin-left:6px">
                  🏠 Kembali ke Home
                </button>
                <div class="cover-meta" style="margin-top:12px">
                  <span>© 2026 Bahan Ajar Guru • Tema Kraton Yogyakarta</span>
                </div>
              </div>
            </div>
          </div>
        `;
      }
    }
  ];

  function getAll() {
    return pagesData;
  }

  function getPage(num) {
    return pagesData[num - 1] || null;
  }

  function count() {
    return pagesData.length;
  }

  return {
    getAll: getAll,
    getPage: getPage,
    count: count
  };
})();
