import React from 'react';
import { FaQuestion } from 'react-icons/fa';

// Komponen untuk menampilkan satu kartu memori
// props:
// - card: objek yang berisi informasi kartu (id, icon, color, pairId)
// - isFlipped: boolean apakah kartu sedang terbuka
// - isMatched: boolean apakah kartu sudah berhasil dicocokkan
// - onFlip: fungsi yang dipanggil ketika kartu diklik
function Card({ card, isFlipped, isMatched, onFlip }) {
        // Handler ketika kartu diklik
        // Hanya bisa diklik jika kartu belum terbuka dan belum matched
        const handleClick = () => {
                if (!isFlipped && !isMatched) {
                        onFlip(card.id);
                }
        };

        const isOpen = isFlipped || isMatched;
        const IconComponent = card.icon;

        // Menentukan className berdasarkan status kartu
        const cardClass = `w-20 h-20 rounded-xl cursor-pointer select-none
        transition-all duration-300 transform
        ${isMatched ? 'ring-2 ring-green-400 scale-105' : ''}
        `;

        return (

                <div
                        onClick={handleClick}
                        className={cardClass}
                        style={{ perspective: "1000px" }}
                >

                        {/* Container flip */}
                        <div className={`relative w-full h-full duration-500 transform
                        ${isOpen ? "rotate-y-180" : ""}
                        `} style={{ transformStyle: "preserve-3d" }}>

                                {/* FRONT (tertutup) */}
                                <div className="absolute w-full h-full flex items-center justify-center rounded-xl
                                bg-gradient-to-br from-purple-500 to-indigo-600
                                text-white text-xl shadow-lg
                                hover:shadow-purple-500/40 hover:scale-105
                                transition-all duration-300"
                                style={{ backfaceVisibility: "hidden" }}
                                >
                                        <FaQuestion className="text-white/70 text-xl" />
                                </div>

                                {/* BACK (icon) */}
                                <div className="absolute w-full h-full flex items-center justify-center rounded-xl
                                bg-white shadow-inner text-3xl"
                                style={{
                                        transform: "rotateY(180deg)",
                                        backfaceVisibility: "hidden"
                                }}>
                                        <IconComponent style={{ color: card.color }} />
                                </div>

                        </div>

                </div>
        );
}

export default Card;