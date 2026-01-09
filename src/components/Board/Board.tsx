import "./Board.css";
import Square from "../Square/Square";
import { useState } from "react";
import Confetti from "react-confetti";


type Player = "X" | "O";
type SquareValue = Player | null;
type BoardState = SquareValue[];

export default function Board() {
    const [squares, setSquares] = useState<BoardState>(Array(9).fill(null));
    const [xIsNext, setXIsNext] = useState(true);


    const winner = calculateWinner(squares);
    const isDraw = !winner && isBoardFull(squares);

    // const status = winner
    //     ? "Winner: " + winner
    //     : isDraw
    //         ? "Draw!"
    //         : "Next player: " + (xIsNext ? "X" : "O");



    function handleClick(i: number) {
        if (squares[i] || winner || isDraw) {
            return;
        }

        const nextSquares = squares.slice();
        if (xIsNext) {
            nextSquares[i] = "X";
        } else {
            nextSquares[i] = "O";
        }

        setSquares(nextSquares);
        setXIsNext(!xIsNext);
    }

    return (
        <>
            <div
                className={`status ${winner
                    ? "status--winner"
                    : isDraw
                        ? "status--draw"
                        : ""
                    }`}
            >
                {winner && (
                    <>
                        <span>{`Winner: ${winner}`}</span>
                        <Confetti numberOfPieces={77}/>
                    </>
                )}

                {!winner && isDraw && "Draw!"}

                {!winner && !isDraw && `Next player: ${xIsNext ? "X" : "O"}`}
            </div>


            <div className="board-row">
                <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
                <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
                <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
            </div>
            <div className="board-row">
                <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
                <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
                <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
            </div>
            <div className="board-row">
                <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
                <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
                <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
            </div>
            <button className="reset-button" disabled={!winner && !isDraw} onClick={() => {
                setSquares(Array(9).fill(null));
                setXIsNext(true);
            }}>Reset</button>
        </>
    )
}

function isBoardFull(board: BoardState): boolean {
    return board.every(square => square !== null);
}

function calculateWinner(board: BoardState): Player | null {
    const size = 3;

    // Check rows
    for (let row = 0; row < size; row++) {
        const start = row * size;
        const value = board[start];

        if (
            value &&
            board[start + 1] === value &&
            board[start + 2] === value
        ) {
            return value;
        }
    }

    // Check columns
    for (let col = 0; col < size; col++) {
        const value = board[col];

        if (
            value &&
            board[col + size] === value &&
            board[col + size * 2] === value
        ) {
            return value;
        }
    }

    // Check diagonals
    const center = board[4];

    if (
        center &&
        ((board[0] === center && board[8] === center) ||
            (board[2] === center && board[6] === center))
    ) {
        return center;
    }

    return null;
}

