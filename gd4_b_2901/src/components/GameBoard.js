import React from 'react';
import Card from './Card';

// Komponen untuk menampilkan grid kartu memori
// props:
// - cards: array berisi objek-objek kartu
// - flippedCards: array berisi id kartu yang sedang terbuka
// - matchedCards: array berisi id kartu yang sudah berhasil dicocokkan
// - onFlip: fungsi untuk membalik kartu

// Komponen untuk menampilkan grid kartu memori
function GameBoard({ cards, flippedCards, matchedCards, onFlip }) {

    const columns = cards.length === 8 ? 4 :
                    cards.length === 12 ? 4 :
                    4;

    return (

        <div>

            <div
                className="grid gap-4 justify-items-center"
                style={{
                    gridTemplateColumns: `repeat(${columns},80px)`
                }}
            >

                {cards.map(card => (

                    <Card
                        key={card.id}
                        card={card}
                        isFlipped={flippedCards.includes(card.id)}
                        isMatched={matchedCards.includes(card.id)}
                        onFlip={onFlip}
                    />

                ))}

            </div>

        </div>

    );
}

export default GameBoard;