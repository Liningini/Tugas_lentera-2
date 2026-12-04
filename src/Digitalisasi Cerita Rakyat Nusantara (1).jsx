import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  MapPin,
  Sparkles,
  X,
  Users,
  HeartHandshake,
  Compass,
  ScrollText,
  ChevronRight,
  Code2,
  Layers,
  Quote,
  Cpu,
  Sparkle
} from 'lucide-react';

/**
 * Tipe Data untuk Setiap Babak Alur Cerita Malin Kundang
 */
interface StoryChapter {
  id: string;
  chapterNumber: string;
  title: string;
  location: string;
  timeframe: string;
  shortDesc: string;
  fullStory: string[];
  iconicQuote: {
    speaker: string;
    text: string;
  };
  characters: string[];
  moralValue: string;
  illustrationType: 'childhood' | 'departure' | 'merchant' | 'denial' | 'curse';
}

/**
 * Data Kronologis 5 Babak Utama Legenda Malin Kundang (Pantai Air Manis, Sumatera Barat)
 * Disusun berselang-seling: Kanan, Kiri, Kanan, Kiri, Kanan (Sesuai Sketsa)
 */
const MALIN_CHAPTERS: StoryChapter[] = [
  {
    id: 'babak-1-masa-kecil',
    chapterNumber: 'Babak 01',
    title: 'Kehidupan Sederhana Bersama Mande Rubayah',
    location: 'Perkampungan Nelayan, Pantai Air Manis',
    timeframe: 'Masa Kecil Malin',
    shortDesc:
      'Malin Kundang tumbuh dalam keterbatasan ekonomi bersama ibu kandungnya, Mande Rubayah, yang bekerja keras demi membesarkan putra semata wayangnya.',
    fullStory: [
      'Dahulu kala di sebuah perkampungan nelayan di Pantai Air Manis, Padang, Sumatera Barat, hiduplah seorang janda bernama Mande Rubayah bersama putra tunggalnya, Malin Kundang. Sejak suaminya pergi berlayar dan tak pernah kembali, Mande Rubayah menjadi tulang punggung keluarga.',
      'Meski hidup dalam serba kekurangan, kasih sayang Mande Rubayah kepada Malin tidak pernah surut. Setiap hari ia bekerja membantu tetangga dan mencari kayu bakar agar Malin bisa makan dan tumbuh sehat. Malin pun tumbuh menjadi anak yang cerdas, tangkas, dan sangat menyayangi ibunya.',
      'Melihat ibunya yang kian menua dan kelelahan bekerja keras, terbersit tekad kuat di hati Malin kecil untuk suatu hari nanti mengubah nasib keluarga mereka dan membahagiakan sang ibu.'
    ],
    iconicQuote: {
      speaker: 'Malin Kundang Muda',
      text: '“Bu, kelak jika Malin sudah dewasa, Malin akan bekerja keras agar Ibu tidak perlu lagi membanting tulang seperti ini.”'
    },
    characters: ['Malin Kundang (Kecil)', 'Mande Rubayah (Ibu)'],
    moralValue:
      'Kasih sayang dan pengorbanan seorang ibu kepada anaknya bersifat tulus tanpa pamrih meski dalam kondisi paling sulit sekalipun.',
    illustrationType: 'childhood'
  },
  {
    id: 'babak-2-merantau',
    chapterNumber: 'Babak 02',
    title: 'Tekad Merantau ke Negeri Seberang',
    location: 'Dermaga Pelabuhan Air Manis',
    timeframe: 'Awal Kedewasaan',
    shortDesc:
      'Dengan berat hati, Mande Rubayah melepas kepergian Malin yang menumpang kapal dagang besar demi mengejar impian mengubah nasib keluarga.',
    fullStory: [
      'Ketika Malin beranjak dewasa, sebuah kapal dagang besar milik saudagar kaya berlabuh di Pantai Air Manis. Malin melihat kesempatan emas untuk merantau dan mengadu nasib di negeri seberang.',
      'Awalnya Mande Rubayah menolak karena takut kehilangan satu-satunya harta berharga dalam hidupnya, sebagaimana ia kehilangan suaminya dahulu. Namun, setelah Malin meyakinkannya dengan penuh kesungguhan, sang ibu akhirnya luluh dan merestui kepergian putranya.',
      'Di tepi dermaga, Mande Rubayah membekali Malin dengan nasi bungkus daun pisang dan doa yang tak putus-putus. Sejak kapal itu menghilang di garis cakrawala, setiap pagi dan petang Mande Rubayah selalu menatap laut lepas menanti kepulangan anaknya.'
    ],
    iconicQuote: {
      speaker: 'Mande Rubayah',
      text: '“Pergilah, Nak. Doa Ibu selalu menyertai setiap hembusan angin yang membawa kapalmu. Jangan lupa pulang jika engkau telah berhasil.”'
    },
    characters: ['Malin Kundang', 'Mande Rubayah', 'Nakhoda Kapal Dagang'],
    moralValue:
      'Merantau dan bekerja keras untuk memperbaiki kehidupan adalah langkah mulia selama tetap mengingat akar dan restu orang tua.',
    illustrationType: 'departure'
  },
  {
    id: 'babak-3-saudagar-kaya',
    chapterNumber: 'Babak 03',
    title: 'Menjadi Saudagar Kaya Raya',
    location: 'Pelabuhan Negeri Seberang',
    timeframe: 'Bertahun-tahun Kemudian',
    shortDesc:
      'Berkat kegigihan dan kejujurannya saat bekerja, Malin dipercaya memimpin armada dagang hingga mempersunting putri bangsawan cantik jelita.',
    fullStory: [
      'Di tanah rantau, Malin Kundang bekerja dengan sangat ulet, disiplin, dan pantang menyerah. Ia mempelajari seluk-beluk perniagaan laut dengan cepat sehingga menarik perhatian pemilik kapal tempatnya bekerja.',
      'Dalam beberapa tahun, Malin diangkat menjadi nakhoda kepercayaan dan berhasil memperluas jaringan perdagangan hingga ke berbagai pulau. Kekayaannya melimpah ruah dengan puluhan kapal dagang dan awak buah kapal yang setia.',
      'Kesuksesan tersebut membawa Malin mempersunting seorang putri saudagar kaya raya yang cantik jelita. Namun, kemewahan duniawi perlahan membuat Malin lupa akan kampung halamannya dan sang ibu yang menanti dalam kesepian.'
    ],
    iconicQuote: {
      speaker: 'Saudagar Pemilik Kapal',
      text: '“Malin, kegigihanmu telah membawa armada ini berjaya. Kini engkau layak memimpin kapal-kapal ini dan menjadi bagian dari keluarga kami.”'
    },
    characters: ['Malin Kundang (Saudagar)', 'Putri Saudagar (Istri Malin)'],
    moralValue:
      'Kerja keras dan ketekunan memang membuahkan kesuksesan, namun harta dan kedudukan sering kali menjadi ujian terbesar bagi kerendahan hati.',
    illustrationType: 'merchant'
  },
  {
    id: 'babak-4-penyangkalan',
    chapterNumber: 'Babak 04',
    title: 'Kepulangan & Penyangkalan Ibu Kandung',
    location: 'Dermaga Pantai Air Manis',
    timeframe: 'Pertemuan Kembali',
    shortDesc:
      'Kapal megah Malin berlabuh di kampung halaman. Namun karena malu di hadapan istrinya, Malin menghardik dan menyangkal Mande Rubayah yang tua renta.',
    fullStory: [
      'Suatu hari, kapal dagang Malin yang megah berlabuh di Pantai Air Manis untuk mengisi perbekalan. Kabar kepulangan pemuda kampung yang kini menjadi saudagar kaya raya segera tersebar hingga ke telinga Mande Rubayah.',
      'Dengan langkah tertatih dan penuh haru, Mande Rubayah berlari ke dermaga. Melihat bekas luka lama di lengan kanan Malin, ia yakin pemuda gagah berpakaian sutra mewah itu adalah putranya, lalu memeluknya erat sambil menangis.',
      'Istri Malin yang terkejut melihat wanita tua berpakaian lusuh memeluk suaminya bertanya dengan nada merendahkan. Karena gengsi dan takut kehilangan kehormatan di depan sang istri, Malin mendorong ibunya hingga tersungkur ke pasir dan membentaknya dengan kejam.'
    ],
    iconicQuote: {
      speaker: 'Malin Kundang',
      text: '“Enyahlah engkau, perempuan tua lusuh! Ibuku bukan pengemis dekil sepertimu! Pengawal, usir dia dari hadapanku!”'
    },
    characters: ['Malin Kundang', 'Mande Rubayah', 'Istri Malin', 'Pengawal Kapal'],
    moralValue:
      'Kesombongan dan rasa malu mengakui orang tua sendiri adalah bentuk pengkhianatan terbesar terhadap budi pekerti dan kemanusiaan.',
    illustrationType: 'denial'
  },
  {
    id: 'babak-5-kutukan-batu',
    chapterNumber: 'Babak 05',
    title: 'Badai Dahsyat & Kutukan Menjadi Batu',
    location: 'Tepi Karang Pantai Air Manis',
    timeframe: 'Akhir Kisah',
    shortDesc:
      'Luka hati sang ibu mengundang murka alam. Badai petir menghantam kapal Malin dan mengubah tubuhnya menjadi batu karang dalam posisi bersujud.',
    fullStory: [
      'Mande Rubayah terkapar di pasir dermaga dengan hati yang hancur berkeping-keping. Air matanya mengalir deras menyaksikan kapal Malin kembali mengangkat sauh meninggalkan dirinya yang terhina di depan warga kampung.',
      'Dalam kepedihan yang tak tertahankan, Mande Rubayah menengadahkan kedua tangannya ke langit dan berdoa kepada Tuhan Yang Maha Adil agar memberikan balasan setimpal jika pemuda itu benar-benar putra kandungnya.',
      'Seketika cuaca cerah berubah gelap gulita. Petir menyambar-nyambar disertai gelombang laut raksasa yang menghantam kapal Malin hingga hancur berkeping-keping. Terdampar di tepi pantai, tubuh Malin perlahan mengeras, kaku, dan membatu dalam posisi bersujud memohon ampun yang telah terlambat.'
    ],
    iconicQuote: {
      speaker: 'Doa Mande Rubayah',
      text: '“Ya Tuhan, jika ia benar anakku Malin Kundang yang telah kurawat dengan air mata dan keringat, tunjukkanlah keadilan-Mu atas kedurhakaannya.”'
    },
    characters: ['Mande Rubayah', 'Malin Kundang (Batu Karang)'],
    moralValue:
      'Durhaka kepada orang tua membawa penyesalan abadi. Hormati dan muliakan orang tua selagi mereka masih ada di sisi kita.',
    illustrationType: 'curse'
  }
];

/**
 * Komponen Ilustrasi Vektor Custom (SVG) untuk setiap babak kisah Malin Kundang
 */
const ChapterArtwork: React.FC<{
  type: StoryChapter['illustrationType'];
  large?: boolean;
}> = ({ type, large = false }) => {
  const heightClass = large ? 'h-56 sm:h-64' : 'h-40 sm:h-44';

  switch (type) {
    case 'childhood':
      return (
        <div
          className={`relative w-full ${heightClass} overflow-hidden rounded-xl bg-gradient-to-b from-amber-950/90 via-stone-900 to-stone-950 border border-amber-500/20`}
        >
          <svg
            viewBox="0 0 400 200"
            className="w-full h-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Cahaya Senja Hangat */}
            <circle cx="290" cy="60" r="45" fill="#f59e0b" opacity="0.22" />
            <circle cx="290" cy="60" r="22" fill="#fbbf24" opacity="0.45" />
            {/* Siluet Gubuk Nelayan */}
            <polygon points="55,145 105,102 155,145" fill="#292524" />
            <rect x="68" y="145" width="74" height="35" fill="#1c1917" />
            <rect x="96" y="156" width="18" height="24" fill="#d97706" opacity="0.45" />
            {/* Pohon Kelapa */}
            <path d="M325 180 Q315 120 332 68" stroke="#1c1917" strokeWidth="6" fill="none" />
            <path d="M332 68 Q305 62 292 78 M332 68 Q355 58 368 76 M332 68 Q325 45 308 50" stroke="#292524" strokeWidth="4" fill="none" />
            {/* Siluet Ibu & Anak Kecil */}
            <circle cx="195" cy="142" r="7" fill="#d6d3d1" opacity="0.8" />
            <path d="M185 180 L190 151 L200 151 L205 180 Z" fill="#d6d3d1" opacity="0.8" />
            <circle cx="216" cy="153" r="5" fill="#fbbf24" opacity="0.85" />
            <path d="M210 180 L212 160 L220 160 L222 180 Z" fill="#fbbf24" opacity="0.85" />
            <rect x="0" y="178" width="400" height="22" fill="#0c0a09" />
          </svg>
        </div>
      );

    case 'departure':
      return (
        <div
          className={`relative w-full ${heightClass} overflow-hidden rounded-xl bg-gradient-to-b from-sky-950 via-slate-900 to-stone-950 border border-sky-500/20`}
        >
          <svg
            viewBox="0 0 400 200"
            className="w-full h-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Matahari Pagi di Cakrawala */}
            <circle cx="235" cy="118" r="36" fill="#fbbf24" opacity="0.35" />
            {/* Kapal Berlayar ke Cakrawala */}
            <g transform="translate(215, 72)">
              <path d="M10 42 L65 42 L55 55 L18 55 Z" fill="#1e293b" />
              <path d="M36 10 L36 42 L58 38 Z" fill="#f59e0b" opacity="0.85" />
              <path d="M33 15 L33 42 L14 38 Z" fill="#d97706" opacity="0.75" />
            </g>
            {/* Lautan Tenang */}
            <rect x="0" y="125" width="400" height="75" fill="#0c4a6e" opacity="0.55" />
            {/* Dermaga Kayu & Siluet Ibu Melambai */}
            <rect x="0" y="148" width="135" height="10" fill="#292524" />
            <rect x="35" y="158" width="8" height="42" fill="#1c1917" />
            <rect x="95" y="158" width="8" height="42" fill="#1c1917" />
            <circle cx="110" cy="115" r="7" fill="#e7e5e4" opacity="0.85" />
            <path d="M100 148 L105 124 L115 124 L120 148 Z" fill="#e7e5e4" opacity="0.85" />
            <path d="M115 128 L128 112" stroke="#e7e5e4" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
      );

    case 'merchant':
      return (
        <div
          className={`relative w-full ${heightClass} overflow-hidden rounded-xl bg-gradient-to-b from-amber-900/50 via-stone-900 to-neutral-950 border border-yellow-500/30`}
        >
          <svg
            viewBox="0 0 400 200"
            className="w-full h-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Kemilau Emas & Kemakmuran */}
            <circle cx="200" cy="85" r="65" fill="#facc15" opacity="0.16" />
            {/* Kapal Saudagar Megah */}
            <g transform="translate(115, 32)">
              {/* Lambung Kapal Emas-Cokelat */}
              <path d="M15 95 L155 95 L132 126 L35 126 Z" fill="#451a03" stroke="#f59e0b" strokeWidth="1.5" />
              {/* Tiga Layar Besar Megah */}
              <path d="M82 15 L82 95 L138 86 Z" fill="#f59e0b" />
              <path d="M78 22 L78 95 L28 86 Z" fill="#d97706" />
              <path d="M115 35 L115 95 L152 88 Z" fill="#fbbf24" opacity="0.85" />
              {/* Bendera Puncak */}
              <polygon points="82,8 104,13 82,18" fill="#fef08a" />
            </g>
            {/* Gelombang Laut Keemasan */}
            <path
              d="M0 155 Q65 144 130 155 T260 155 T400 155 L400 200 L0 200 Z"
              fill="#78350f"
              opacity="0.45"
            />
            <path
              d="M0 168 Q80 158 160 168 T320 168 T400 168 L400 200 L0 200 Z"
              fill="#1c1917"
            />
          </svg>
        </div>
      );

    case 'denial':
      return (
        <div
          className={`relative w-full ${heightClass} overflow-hidden rounded-xl bg-gradient-to-b from-rose-950/80 via-stone-900 to-zinc-950 border border-rose-500/25`}
        >
          <svg
            viewBox="0 0 400 200"
            className="w-full h-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Garis Retakan Simbolis di Tengah */}
            <path
              d="M200 18 L192 65 L208 102 L190 145 L202 182"
              stroke="#fb7185"
              strokeWidth="2.5"
              fill="none"
              opacity="0.7"
            />
            {/* Sosok Malin Berdiri Angkuh (Kanan) */}
            <circle cx="268" cy="78" r="10" fill="#fbbf24" />
            <path d="M250 155 L258 92 L278 92 L286 155 Z" fill="#d97706" />
            <path d="M258 102 L232 115" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
            {/* Sosok Ibu Tersungkur di Pasir (Kiri) */}
            <circle cx="132" cy="128" r="8" fill="#a8a29e" />
            <path d="M105 155 Q125 132 148 155 Z" fill="#78716c" />
            {/* Pasir Pantai */}
            <rect x="0" y="155" width="400" height="45" fill="#18181b" />
          </svg>
        </div>
      );

    case 'curse':
      return (
        <div
          className={`relative w-full ${heightClass} overflow-hidden rounded-xl bg-gradient-to-b from-slate-950 via-amber-950/60 to-stone-950 border border-amber-500/30`}
        >
          <svg
            viewBox="0 0 400 200"
            className="w-full h-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Sambaran Petir Murka Alam */}
            <path
              d="M120 10 L98 65 L122 65 L92 128"
              stroke="#fde047"
              strokeWidth="3"
              fill="none"
            />
            <path
              d="M295 15 L278 58 L296 58 L275 108"
              stroke="#fef08a"
              strokeWidth="2"
              fill="none"
              opacity="0.75"
            />
            {/* Ombak Badai */}
            <path
              d="M0 142 Q50 124 100 142 T200 142 T300 142 T400 142 L400 200 L0 200 Z"
              fill="#0f172a"
            />
            {/* Batu Karang Malin Kundang Bersujud di Tengah */}
            <path
              d="M115 190 L145 135 L195 118 L250 132 L285 190 Z"
              fill="#44403c"
              stroke="#78716c"
              strokeWidth="1.5"
            />
            {/* Siluet Malin Membatu Bersujud */}
            <circle cx="212" cy="108" r="9" fill="#57534e" />
            <path
              d="M182 135 Q205 112 228 134 L222 146 L180 146 Z"
              fill="#57534e"
            />
          </svg>
        </div>
      );
  }
};

export default function App() {
  const [selectedChapter, setSelectedChapter] = useState<StoryChapter | null>(null);
  const [showDocsModal, setShowDocsModal] = useState<boolean>(false);

  // Tutup modal menggunakan tombol Escape pada keyboard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedChapter(null);
        setShowDocsModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Kunci scroll latar belakang saat modal terbuka
  useEffect(() => {
    if (selectedChapter || showDocsModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedChapter, showDocsModal]);

  return (
    <div className="min-h-screen bg-[#0a0908] text-stone-100 selection:bg-amber-500/30 selection:text-amber-200 overflow-x-hidden">
      {/* Cahaya Ambient Latar Belakang */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[820px] h-[360px] bg-amber-600/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-10 right-10 w-[480px] h-[380px] bg-sky-900/10 blur-[140px] rounded-full" />
      </div>

      {/* =====================================================================
          1. HEADER / JUDUL UTAMA (Sesuai bagian paling atas pada sketsa)
          ===================================================================== */}
      <header className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-medium tracking-wider uppercase mb-5"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Digitalisasi Cerita Rakyat • Sumatera Barat</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-600 bg-clip-text text-transparent pb-2"
        >
          Legenda Malin Kundang
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.2 }}
          className="mt-3 max-w-2xl mx-auto text-stone-400 text-sm sm:text-base md:text-lg leading-relaxed"
        >
          Telusuri perjalanan kronologis kisah rakyat legendaris dari Pantai Air Manis.
          Arahkan kursor untuk memperbesar babak cerita, dan klik kartu untuk membaca kisah lengkap beserta amanatnya.
        </motion.p>

        {/* Tombol Pembuka Dokumentasi Pembuatan Web (Untuk Tugas Sekolah) */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 flex justify-center"
        >
          <button
            onClick={() => setShowDocsModal(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-stone-900/90 hover:bg-stone-800 text-amber-300 border border-amber-500/40 hover:border-amber-400 text-xs sm:text-sm font-semibold shadow-lg shadow-amber-500/10 transition-all cursor-pointer"
          >
            <Code2 className="w-4 h-4 text-amber-400" />
            <span>Dokumentasi Teknis & Tech Stack Web</span>
          </button>
        </motion.div>

        {/* Garis Horizontal Pemisah Utama (Sesuai sketsa di bawah judul) */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.85, delay: 0.25, ease: 'easeInOut' }}
          className="mt-10 h-[2px] w-full bg-gradient-to-r from-transparent via-amber-500/60 to-transparent"
        />
      </header>

      {/* =====================================================================
          2. TIMELINE VERTIKAL BERCABANG (ZIG-ZAG KANAN - KIRI SESUAI SKETSA)
          ===================================================================== */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 pt-4 pb-24">
        <div className="relative">
          {/* Garis Vertikal Utama di Tengah (Desktop) & di Kiri (Mobile) */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-6 md:left-1/2 md:-translate-x-1/2 w-[3px] bg-gradient-to-b from-amber-500/80 via-amber-500/40 to-amber-500/10 rounded-full"
          />

          {/* Daftar Babak Alur Cerita Malin Kundang */}
          <div className="space-y-12 md:space-y-8">
            {MALIN_CHAPTERS.map((chapter, index) => {
              // Sesuai sketsa: Babak 1 (index 0) di KANAN, Babak 2 (index 1) di KIRI, dst.
              const isRightSide = index % 2 === 0;

              return (
                <div
                  key={chapter.id}
                  className="relative flex flex-col md:flex-row items-start md:items-center w-full"
                >
                  {/* Titik Simpul (Node) pada Garis Vertikal Utama */}
                  <div
                    aria-hidden="true"
                    className="absolute left-6 md:left-1/2 -translate-x-1/2 top-8 md:top-1/2 md:-translate-y-1/2 z-20 flex items-center justify-center"
                  >
                    <span className="w-4 h-4 rounded-full bg-amber-400 ring-4 ring-[#0a0908] shadow-[0_0_15px_rgba(251,191,36,0.85)]" />
                  </div>

                  {/* KOLOM KIRI (Desktop) */}
                  <div className="w-full md:w-1/2 pl-14 md:pl-0 md:pr-12 flex md:justify-end">
                    {!isRightSide && (
                      <div className="relative w-full md:max-w-md">
                        {/* Garis Cabang Horizontal Penghubung ke Garis Tengah (Desktop Kiri) */}
                        <div
                          aria-hidden="true"
                          className="hidden md:block absolute top-1/2 -right-12 w-12 h-[2px] bg-gradient-to-l from-amber-500/70 to-amber-500/20"
                        />
                        {/* Garis Cabang Horizontal (Mobile) */}
                        <div
                          aria-hidden="true"
                          className="md:hidden absolute top-8 -left-8 w-8 h-[2px] bg-amber-500/60"
                        />

                        <ChapterCard
                          chapter={chapter}
                          align="left"
                          onSelect={() => setSelectedChapter(chapter)}
                        />
                      </div>
                    )}
                  </div>

                  {/* KOLOM KANAN (Desktop) */}
                  <div className="w-full md:w-1/2 pl-14 md:pl-12 flex md:justify-start">
                    {isRightSide && (
                      <div className="relative w-full md:max-w-md">
                        {/* Garis Cabang Horizontal Penghubung ke Garis Tengah (Desktop Kanan) */}
                        <div
                          aria-hidden="true"
                          className="hidden md:block absolute top-1/2 -left-12 w-12 h-[2px] bg-gradient-to-r from-amber-500/70 to-amber-500/20"
                        />
                        {/* Garis Cabang Horizontal (Mobile) */}
                        <div
                          aria-hidden="true"
                          className="md:hidden absolute top-8 -left-8 w-8 h-[2px] bg-amber-500/60"
                        />

                        <ChapterCard
                          chapter={chapter}
                          align="right"
                          onSelect={() => setSelectedChapter(chapter)}
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* =====================================================================
          3. MODAL OVERLAY BESAR SAAT KARTU BABAK DIKLIK
          ===================================================================== */}
      <AnimatePresence>
        {selectedChapter && (
          <motion.div
            key="chapter-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedChapter(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              key={selectedChapter.id}
              layoutId={`chapter-card-${selectedChapter.id}`}
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-stone-900 border border-amber-500/40 shadow-[0_0_60px_rgba(245,158,11,0.22)] text-stone-100"
            >
              {/* Tombol Tutup (X) */}
              <button
                onClick={() => setSelectedChapter(null)}
                aria-label="Tutup detail babak cerita"
                className="sticky top-4 float-right mr-4 mt-4 z-30 p-2.5 rounded-full bg-stone-950/90 text-stone-200 hover:text-amber-300 hover:bg-stone-800 border border-stone-700 transition-colors cursor-pointer shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-5 sm:p-8 md:p-10 clear-both">
                {/* Bagian Atas Modal */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-6">
                    <ChapterArtwork type={selectedChapter.illustrationType} large />
                  </div>

                  <div className="lg:col-span-6 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                      <Compass className="w-3.5 h-3.5" />
                      <span>
                        {selectedChapter.chapterNumber} • {selectedChapter.timeframe}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-100 leading-tight">
                      {selectedChapter.title}
                    </h2>

                    <div className="flex items-center gap-2 text-amber-400/90 text-sm font-medium">
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span>Latar Tempat: {selectedChapter.location}</span>
                    </div>

                    {/* Tokoh dalam Babak Ini */}
                    <div className="pt-2">
                      <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-stone-400 font-semibold mb-2">
                        <Users className="w-3.5 h-3.5 text-amber-400" />
                        <span>Tokoh yang Terlibat</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedChapter.characters.map((char) => (
                          <span
                            key={char}
                            className="px-3 py-1 rounded-lg bg-stone-800/90 border border-stone-700 text-xs sm:text-sm text-stone-200"
                          >
                            {char}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Kutipan Dialog Ikonik */}
                <div className="mt-7 p-4 sm:p-5 rounded-2xl bg-stone-950/70 border-l-4 border-amber-400">
                  <div className="flex items-start gap-3">
                    <Quote className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="italic text-amber-100/95 text-sm sm:text-base leading-relaxed">
                        {selectedChapter.iconicQuote.text}
                      </p>
                      <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400/80">
                        — {selectedChapter.iconicQuote.speaker}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Narasi Lengkap Babak Cerita */}
                <div className="mt-7 space-y-4">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-lg">
                    <ScrollText className="w-5 h-5" />
                    <h3>Penjelasan Detail Alur Cerita</h3>
                  </div>

                  <div className="space-y-4 text-stone-300 text-sm sm:text-base leading-relaxed text-justify">
                    {selectedChapter.fullStory.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                {/* Nilai Moral Babak */}
                <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-950/60 via-stone-800/80 to-amber-950/40 border border-amber-500/30">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 shrink-0 mt-0.5">
                      <HeartHandshake className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-1">
                        Nilai Moral & Pelajaran Hidup
                      </h4>
                      <p className="text-stone-200 text-sm sm:text-base leading-relaxed">
                        {selectedChapter.moralValue}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          4. MODAL DOKUMENTASI PEMBUATAN WEB (UNTUK LAPORAN TUGAS SEKOLAH)
          ===================================================================== */}
      <AnimatePresence>
        {showDocsModal && (
          <motion.div
            key="docs-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDocsModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-stone-900 border border-amber-500/40 p-6 sm:p-8 shadow-2xl text-stone-100"
            >
              <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-amber-500/15 text-amber-400">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-bold text-amber-200">
                      Dokumentasi Teknis Pembuatan Website
                    </h2>
                    <p className="text-xs text-stone-400">
                      Referensi Teknologi & Arsitektur untuk Laporan Tugas Sekolah
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowDocsModal(false)}
                  className="p-2 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 space-y-5 text-sm text-stone-300 leading-relaxed">
                <div>
                  <h3 className="text-amber-300 font-bold mb-2 flex items-center gap-2">
                    <Cpu className="w-4 h-4" />
                    <span>1. Teknologi Utama (Tech Stack) yang Digunakan</span>
                  </h3>
                  <ul className="space-y-2.5 bg-stone-950/60 p-4 rounded-xl border border-stone-800">
                    <li>
                      <strong className="text-amber-200">React + TypeScript (.tsx):</strong>{' '}
                      Digunakan untuk membangun antarmuka berbasis komponen (seperti komponen kartu babak, ilustrasi, dan modal) dengan keamanan tipe data (<code className="text-amber-400">interface StoryChapter</code>).
                    </li>
                    <li>
                      <strong className="text-amber-200">Tailwind CSS:</strong>{' '}
                      Framework CSS berbasis utilitas untuk merancang tata letak <em>responsive timeline zig-zag</em>, palet warna gelap (<em>dark mode</em>) bernuansa emas & batu, serta tipografi yang mudah dibaca di HP maupun laptop.
                    </li>
                    <li>
                      <strong className="text-amber-200">Framer Motion:</strong>{' '}
                      Library animasi modern untuk menggerakkan efek <em>scroll reveal</em> (<code className="text-amber-400">whileInView</code>), efek kartu membesar saat kursor diarahkan (<code className="text-amber-400">whileHover=&#123;&#123; scale: 1.06 &#125;&#125;</code>), serta transisi halus saat membuka/menutup layar detail (<code className="text-amber-400">AnimatePresence</code>).
                    </li>
                    <li>
                      <strong className="text-amber-200">Lucide React & Custom SVG:</strong>{' '}
                      Ikon antarmuka ringan dan ilustrasi vektor SVG buatan sendiri untuk menggambarkan setiap adegan legenda Malin Kundang tanpa risiko gambar gagal dimuat.
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-amber-300 font-bold mb-2 flex items-center gap-2">
                    <Sparkle className="w-4 h-4" />
                    <span>2. Konsep Desain & Alur Interaksi (UI/UX)</span>
                  </h3>
                  <p className="bg-stone-950/60 p-4 rounded-xl border border-stone-800">
                    Website ini menerapkan pola <strong>Interactive Vertical Branching Timeline</strong>. Alur cerita Malin Kundang dipecah menjadi 5 babak kronologis yang terhubung pada satu garis waktu utama. Pengguna dapat memindai ringkasan cerita dengan cepat melalui kartu zig-zag, lalu menekan kartu mana pun untuk masuk ke tampilan fokus (<em>Detail Overlay Modal</em>) guna membaca narasi lengkap, kutipan ikonik, latar tempat, dan nilai moralnya.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Singkat Tugas Sekolah */}
      <footer className="relative z-10 border-t border-stone-800/80 py-6 text-center text-xs sm:text-sm text-stone-500">
        <p>
          Digitalisasi Cerita Rakyat: Legenda Malin Kundang • Dibuat dengan React TSX, Tailwind CSS & Framer Motion
        </p>
      </footer>
    </div>
  );
}

/**
 * Komponen Kartu Babak Cerita pada Timeline
 */
interface ChapterCardProps {
  chapter: StoryChapter;
  align: 'left' | 'right';
  onSelect: () => void;
}

const ChapterCard: React.FC<ChapterCardProps> = ({ chapter, align, onSelect }) => {
  return (
    <motion.article
      layoutId={`chapter-card-${chapter.id}`}
      initial={{ opacity: 0, x: align === 'left' ? -35 : 35, y: 15 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      whileHover={{
        scale: 1.06,
        y: -4,
        transition: { type: 'spring', stiffness: 320, damping: 20 }
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      className="group relative rounded-2xl bg-stone-900/90 backdrop-blur-sm border border-stone-800 hover:border-amber-400/70 p-4 sm:p-5 shadow-xl hover:shadow-[0_16px_40px_-10px_rgba(245,158,11,0.32)] transition-colors duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-400"
    >
      {/* Gambar / Ilustrasi Babak */}
      <div className="relative overflow-hidden rounded-xl mb-4">
        <ChapterArtwork type={chapter.illustrationType} />
        <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-amber-500/30 text-[11px] font-bold text-amber-300">
          {chapter.chapterNumber}
        </div>
      </div>

      {/* Judul Babak & Ringkasan */}
      <div className="space-y-2">
        <h2 className="text-lg sm:text-xl font-bold text-stone-100 group-hover:text-amber-300 transition-colors">
          {chapter.title}
        </h2>

        <p className="text-xs sm:text-sm text-stone-400 leading-relaxed line-clamp-3">
          {chapter.shortDesc}
        </p>

        <div className="pt-2 flex items-center justify-between text-xs font-semibold text-amber-400/90 group-hover:text-amber-300">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Lihat Detail Babak</span>
          </span>
          <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.article>
  );
};