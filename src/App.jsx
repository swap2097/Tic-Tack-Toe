import { useState } from "react"
import "./App.css"

function Square({ value, onClick }) {
  return (
    <button className="square" onClick={onClick}>
      {value}
    </button>
  )
}

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(""))
  const [isXTurn, setIsXTurn] = useState(true)

  function getWinner(squares) {
    const patterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ]

    for (let [a, b, c] of patterns) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }
    return null
  }

  function handleClick(index) {
    if (squares[index] || getWinner(squares)) return

    const nextSquares = [...squares]
    nextSquares[index] = isXTurn ? "X" : "O"

    setSquares(nextSquares)
    setIsXTurn(!isXTurn)
  }

  function handleRestart() {
    setSquares(Array(9).fill(""))
    setIsXTurn(true)
  }

  // ✅ Derived status (NO useEffect, NO setState)
  const winner = getWinner(squares)
  let status = ""

  if (winner) {
    status = `Winner is ${winner}. Please restart the game.`
  } else if (squares.every(square => square !== "")) {
    status = "This is a draw! Please restart the game."
  } else {
    status = `Next player is ${isXTurn ? "X" : "O"}`
  }

  return (
    <div className="tic-tack-toe-container">
      <div className="row">
        <Square value={squares[0]} onClick={() => handleClick(0)} />
        <Square value={squares[1]} onClick={() => handleClick(1)} />
        <Square value={squares[2]} onClick={() => handleClick(2)} />
      </div>
      <div className="row">
        <Square value={squares[3]} onClick={() => handleClick(3)} />
        <Square value={squares[4]} onClick={() => handleClick(4)} />
        <Square value={squares[5]} onClick={() => handleClick(5)} />
      </div>
      <div className="row">
        <Square value={squares[6]} onClick={() => handleClick(6)} />
        <Square value={squares[7]} onClick={() => handleClick(7)} />
        <Square value={squares[8]} onClick={() => handleClick(8)} />
      </div>

      <h1>{status}</h1>
      <button onClick={handleRestart}>Restart Game</button>
    </div>
  )
}
