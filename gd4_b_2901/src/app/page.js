"use client";
// Import React dan hook useState untuk mengelola state komponen
import React, { useState, useEffect } from 'react';
// Import komponen GameBoard dan ScoreBoard
import GameBoard from '../components/GameBoard';
import ScoreBoard from '../components/ScoreBoard';
// Import react-icons
import { GiCardJoker} from 'react-icons/gi';
import { FaAppleAlt, FaHeart, FaStar, FaBolt, FaGem, FaFire, FaLemon, FaMoon } from 'react-icons/fa';

// Daftar icon yang digunakan sebagai isi kartu
// Sekarang disiapkan 8 icon agar bisa dipakai untuk Hard mode (8 pasang)
const ICONS = [
  { icon: FaMoon, color: '#6366f1' },
  { icon: FaStar, color: '#ea580c' },
  { icon: FaGem, color: '#8b5cf6' },
  { icon: FaBolt, color: '#3b82f6' },
  { icon: FaAppleAlt, color: '#ef4444' },
  { icon: FaHeart, color: '#ec4899' },
  { icon: FaFire, color: '#f59e0b' },
  { icon: FaLemon, color: '#eab308' }
];

// Fungsi untuk mengacak urutan array menggunakan algoritma Fisher-Yates
// Menerima parameter 'array' dan mengembalikan array yang sudah diacak
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) { // pilih loop dari belakang ke depan
    const j = Math.floor(Math.random() * (i + 1)); // indeks acak 
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; // tukar posisi elemen
  }
  return shuffled;
};

// Fungsi untuk membuat set kartu baru berdasarkan jumlah pasangan
// Menggandakan setiap icon (untuk membuat pasangan), lalu mengacak urutannya
const createCards = (pairCount) => {

  // Ambil icon sesuai jumlah pasangan
  const selectedIcons = ICONS.slice(0, pairCount);

  // Membuat pasangan kartu
  const paired = selectedIcons.flatMap((item, index) => [
    { id: index * 2, icon: item.icon, color: item.color, pairId: index },
    { id: index * 2 + 1, icon: item.icon, color: item.color, pairId: index },
  ]);

  return shuffleArray(paired);
};

export default function Home() {

  const [mounted, setMounted] = useState(false);

  // State 'difficulty' untuk menentukan level permainan
  const [difficulty, setDifficulty] = useState('easy');

  // State 'cards' menyimpan array kartu yang sudah diacak
  const [cards, setCards] = useState([]);

  // State 'flippedCards' menyimpan id kartu yang sedang terbuka (maks 2)
  const [flippedCards, setFlippedCards] = useState([]);

  // State 'matchedCards' menyimpan id kartu yang sudah berhasil dicocokkan
  const [matchedCards, setMatchedCards] = useState([]);

  // State 'moves' menyimpan jumlah percobaan yang dilakukan pemain
  const [moves, setMoves] = useState(0);

  // State 'time' untuk menyimpan waktu permainan (Timer)
  const [time, setTime] = useState(0);

  // Menentukan jumlah pasangan berdasarkan difficulty
  const pairs =
    difficulty === 'easy' ? 4 :
    difficulty === 'medium' ? 6 :
    8;

  useEffect(() => {
    setMounted(true);
  }, []);

  // useEffect untuk membuat kartu baru ketika difficulty berubah
  useEffect(() => {

    if (!mounted) return;

    // Membuat kartu baru
    setCards(createCards(pairs));

    // Reset semua state permainan
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTime(0);

  }, [difficulty, mounted]);

  // useEffect untuk menjalankan timer
  useEffect(() => {

    if (!mounted) return;

    // Jika permainan selesai, timer tidak berjalan
    if (matchedCards.length / 2 === pairs) return;

    const interval = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);

  }, [matchedCards, pairs, mounted]);

  // useEffect untuk mengecek kecocokan setiap kali 2 kartu terbuka
  useEffect(() => {

    if (!mounted) return;

    // Hanya cek jika sudah ada 2 kartu terbuka
    if (flippedCards.length === 2) {

      const [firstId, secondId] = flippedCards;

      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      // Tambah jumlah percobaan setiap kali 2 kartu dibuka
      setMoves(prev => prev + 1);

      // Jika kedua kartu memiliki pairId yang sama, berarti cocok
      if (firstCard.pairId === secondCard.pairId) {

        setMatchedCards(prev => [...prev, firstId, secondId]);
        setFlippedCards([]);

      } else {

        const timer = setTimeout(() => {
          setFlippedCards([]);
        }, 800);

        return () => clearTimeout(timer);
      }
    }

  }, [flippedCards, cards, mounted]);

  // Fungsi untuk membalik kartu ketika diklik
  const handleCardFlip = (id) => {

    if (flippedCards.length < 2 && !flippedCards.includes(id)) {
      setFlippedCards(prev => [...prev, id]);
    }

  };

  // Fungsi untuk mereset permainan ke kondisi awal
  const resetGame = () => {

    setCards(createCards(pairs));
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setTime(0);

  };

  if (!mounted) return null;

  return (

    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#5B58EB] to-[#112C70] px-4 py-8 text-[#3A5A40]">

      {/* Judul aplikasi */}
      <h1 className="text-5xl font-bold mb-6 flex items-center gap-3 
      bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-400 
      text-transparent bg-clip-text animate-float tracking-tight">

        <GiCardJoker className="text-yellow-300 text-5xl" />
        Memory Card
      </h1>

      {/* Difficulty Selector */}
      <div className="flex gap-3 mb-4">

        <button onClick={() => setDifficulty('easy')}
          className={`flex items-center gap-2 px-4 py-1 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105
          ${difficulty==='easy'
          ?'bg-yellow-400 text-black shadow-lg'
          :'bg-white/10 text-white hover:bg-white/20'}`}>
          😀 Easy (4)
        </button>

        <button onClick={() => setDifficulty('medium')}
          className={`flex items-center gap-2 px-4 py-1 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105
          ${difficulty==='medium'
          ?'bg-yellow-400 text-black shadow-lg'
          :'bg-white/10 text-white hover:bg-white/20'}`}>
          😐 Medium (6)
        </button>

        <button onClick={() => setDifficulty('hard')}
          className={`flex items-center gap-2 px-4 py-1 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105
          ${difficulty==='hard'
          ?'bg-yellow-400 text-black shadow-lg'
          :'bg-white/10 text-white hover:bg-white/20'}`}>
          ☠️ Hard (8)
        </button>

      </div>

      {/* Komponen ScoreBoard untuk menampilkan skor */}
      <ScoreBoard
        moves={moves}
        matchedCount={matchedCards.length / 2}
        totalPairs={pairs}
        time={time}
        onReset={resetGame}
      />

      {/* Tombol Acak Ulang */}
      {matchedCards.length / 2 !== pairs && (
        <button
          onClick={resetGame}
          className="flex items-center gap-2 mt-4 mb-6 bg-yellow-400 text-black font-semibold px-6 py-2 rounded-full 
          hover:scale-105 hover:bg-yellow-300 transition-all duration-300 shadow-lg">
           🔄 Acak Ulang
        </button>
      )}

      {/* Komponen GameBoard */}
      <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/10">

        <GameBoard
          cards={cards}
          flippedCards={flippedCards}
          matchedCards={matchedCards}
          onFlip={handleCardFlip}
        />

      </div>

    </div>
  );
}