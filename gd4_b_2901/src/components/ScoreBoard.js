"use client";
import React from 'react';
import { FaClock, FaCheck, FaRotateRight, FaComputerMouse } from "react-icons/fa6";

// Komponen untuk menampilkan skor permainan dan tombol reset
// props:
// - moves: jumlah percobaan yang sudah dilakukan
// - matchedCount: jumlah pasangan yang sudah berhasil dicocokkan
// - totalPairs: total pasangan kartu yang harus dicocokkan
// - onReset: fungsi untuk mereset permainan

// Komponen untuk menampilkan skor permainan dan tombol reset
function ScoreBoard({ moves, matchedCount, totalPairs, time, onReset }) {

    // Cek apakah permainan selesai
    const isGameComplete = matchedCount === totalPairs;

    return (

        <div className="text-center mb-6">

            {/* Panel statistik */}
            <div className="flex justify-center gap-4 mb-6">

                {/* Waktu */}
                <div className="bg-white/10 border border-white/20 backdrop-blur-md px-6 py-3 rounded-xl w-28">
                    <p className="text-xs text-indigo-200 flex items-center justify-center gap-1">
                        ⏳ WAKTU
                    </p>
                    <p className="text-xl font-bold text-white">
                        {Math.floor(time / 60)}:{(time % 60).toString().padStart(2, '0')}
                    </p>
                </div>

                {/* Percobaan */}
                <div className="bg-white/10 border border-white/20 backdrop-blur-md px-6 py-3 rounded-xl w-28">
                    <p className="text-xs text-indigo-200 flex items-center justify-center gap-1">
                       🚩 PERCOBAAN
                    </p>
                    <p className="text-xl font-bold text-white">
                        {moves}
                    </p>
                </div>

                {/* Ditemukan */}
                <div className="bg-white/10 border border-white/20 backdrop-blur-md px-6 py-3 rounded-xl w-28">
                    <p className="text-xs text-indigo-200 flex items-center justify-center gap-1">
                        ✔️ DITEMUKAN
                    </p>
                    <p className="text-xl font-bold text-white">
                        {matchedCount}/{totalPairs}
                    </p>
                </div>

            </div>

            {/* Banner kemenangan */}
            {isGameComplete && (
                <div className="bg-yellow-500/20 border border-yellow-400 text-yellow-200 px-6 py-3 rounded-xl mb-4 animate-pulse">
                    🎉 Selamat! Selesai dalam waktu {Math.floor(time / 60)}:{(time % 60).toString().padStart(2, '0')} dengan {moves} percobaan!
                </div>
            )}

            {/* Tombol main lagi */}
            {isGameComplete && (
                <button
                    onClick={onReset}
                    className="px-6 py-2 bg-yellow-400 text-black font-semibold rounded-full hover:bg-yellow-300 
                    transition hover:scale-105 shadow-lg flex items-center gap-2 mx-auto"
                >
                    ⟳ Main Lagi
                </button>
            )}

        </div>
    );
}

export default ScoreBoard;