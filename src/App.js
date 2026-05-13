import React, { useState, useEffect } from "react";
import "./styles.css";

const PUZZLE = {
  title: "Puzzle № 01", // Change 2: Changed to state the puzzle number
  cols: [
    { name: "France", flag: "🇫🇷" },
    { name: "Italy", flag: "🇮🇹" },
    { name: "USA", flag: "🇺🇸" },
  ],
  rows: ["Bold & Tannic", "Light & Elegant", "Sparkling"],
  cells: [
    [
      {
        hint: "Bold red from Bordeaux or Rhône",
        accepts: [
          {
            name: "Pauillac",
            rarity: 12,
            img: "https://images.vivino.com/thumbs/7b0t6tc6S9m8XfL3g9V6ag_pb_x600.png",
          },
          {
            name: "Châteauneuf-du-Pape",
            rarity: 45,
            img: "https://images.vivino.com/thumbs/X9_J5-t9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Cahors",
            rarity: 8,
            img: "https://images.vivino.com/thumbs/1Y7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Madiran",
            rarity: 5,
            img: "https://images.vivino.com/thumbs/v9XJ5-t9S_S1yJ_9X_X9_pb_x600.png",
          },
        ],
      },
      {
        hint: "Big structured Italian red",
        accepts: [
          {
            name: "Barolo",
            rarity: 38,
            img: "https://images.vivino.com/thumbs/8X9J5-t9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Brunello",
            rarity: 32,
            img: "https://images.vivino.com/thumbs/2Y7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Amarone",
            rarity: 25,
            img: "https://images.vivino.com/thumbs/v9XJ5-t9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Sagrantino",
            rarity: 4,
            img: "https://images.vivino.com/thumbs/4Y7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
        ],
      },
      {
        hint: "Bold American red",
        accepts: [
          {
            name: "Napa Cabernet",
            rarity: 55,
            img: "https://images.vivino.com/thumbs/6Y7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Screaming Eagle",
            rarity: 2,
            img: "https://images.vivino.com/thumbs/5Y7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Ridge Monte Bello",
            rarity: 10,
            img: "https://images.vivino.com/thumbs/7Y7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
        ],
      },
    ],
    [
      {
        hint: "Delicate French red",
        accepts: [
          {
            name: "Burgundy Pinot",
            rarity: 50,
            img: "https://images.vivino.com/thumbs/8Y7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Beaujolais",
            rarity: 22,
            img: "https://images.vivino.com/thumbs/9Y7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Chinon",
            rarity: 12,
            img: "https://images.vivino.com/thumbs/1Z7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
        ],
      },
      {
        hint: "Crisp Italian white",
        accepts: [
          {
            name: "Pinot Grigio",
            rarity: 65,
            img: "https://images.vivino.com/thumbs/2Z7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Gavi",
            rarity: 15,
            img: "https://images.vivino.com/thumbs/3Z7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Soave",
            rarity: 20,
            img: "https://images.vivino.com/thumbs/4Z7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
        ],
      },
      {
        hint: "Elegant US Pinot",
        accepts: [
          {
            name: "Oregon Pinot",
            rarity: 40,
            img: "https://images.vivino.com/thumbs/5Z7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Russian River Valley",
            rarity: 18,
            img: "https://images.vivino.com/thumbs/6Z7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Eyrie Vineyards",
            rarity: 8,
            img: "https://images.vivino.com/thumbs/7Z7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
        ],
      },
    ],
    [
      {
        hint: "French Champagne",
        accepts: [
          {
            name: "Champagne",
            rarity: 75,
            img: "https://images.vivino.com/thumbs/8Z7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Krug",
            rarity: 15,
            img: "https://images.vivino.com/thumbs/9Z7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Blanquette de Limoux",
            rarity: 4,
            img: "https://images.vivino.com/thumbs/1A7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
        ],
      },
      {
        hint: "Italian Sparkling",
        accepts: [
          {
            name: "Prosecco",
            rarity: 80,
            img: "https://images.vivino.com/thumbs/2A7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Franciacorta",
            rarity: 12,
            img: "https://images.vivino.com/thumbs/3A7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Lambrusco",
            rarity: 25,
            img: "https://images.vivino.com/thumbs/4A7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
        ],
      },
      {
        hint: "US Sparkling",
        accepts: [
          {
            name: "Schramsberg",
            rarity: 35,
            img: "https://images.vivino.com/thumbs/5A7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Roederer Estate",
            rarity: 20,
            img: "https://images.vivino.com/thumbs/6A7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
          {
            name: "Iron Horse",
            rarity: 10,
            img: "https://images.vivino.com/thumbs/7A7X_X_9S_S1yJ_9X_X9_pb_x600.png",
          },
        ],
      },
    ],
  ],
};

export default function App() {
  const [board, setBoard] = useState(
    Array(3)
      .fill(null)
      .map(() => Array(3).fill(null))
  );
  const [selected, setSelected] = useState(null);
  const [input, setInput] = useState("");
  const [lives, setLives] = useState(3); // Change 3: Added a 3 lives system
  const [gameOver, setGameOver] = useState(false);
  const [issueDate, setIssueDate] = useState("");

  useEffect(() => {
    // Change 1: Get today's date formatted beautifully
    const today = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    setIssueDate(today);
  }, []);

  const handleSubmit = () => {
    if (!selected || !input.trim() || gameOver) return;
    const [r, c] = selected;
    const cellData = PUZZLE.cells[r][c];
    const match = cellData.accepts.find(
      (a) =>
        input.toLowerCase().trim() === a.name.toLowerCase() ||
        a.name.toLowerCase().includes(input.toLowerCase().trim())
    );

    if (match) {
      const newBoard = [...board];
      newBoard[r][c] = match;
      setBoard(newBoard);
      setSelected(null);
      setInput("");
      // Check for win condition
      if (newBoard.flat().filter((x) => x).length === 9) setGameOver(true);
    } else {
      // Wrong attempt
      setLives((prev) => {
        const remaining = prev - 1;
        if (remaining <= 0) setGameOver(true);
        return remaining;
      });
    }
  };

  const solved = board.flat().filter((x) => x);
  // Change 4: Calculate total rarity out of 900
  const totalRarityScore = solved.reduce((a, b) => a + (b?.rarity || 0), 0);

  return (
    <div className="page">
      <div className="header">
        {/* Change 1: Display the current date */}
        <div className="streak-tag">Issue Date: {issueDate}</div>
        <h1 className="editorial-title">The Sommelier's Grid</h1>
        <p className="subtitle">{PUZZLE.title}</p>
      </div>

      <div className="stat-bar">
        <div className="stat-box">
          <span
            className="stat-val"
            style={{ display: "flex", gap: "5px", justifyContent: "center" }}
          >
            {/* Change 3: Render Wine Glasses based on remaining lives */}
            {[1, 2, 3].map((glassNum) => (
              <span
                key={glassNum}
                style={{
                  opacity: glassNum <= lives ? 1 : 0.2,
                  filter: glassNum <= lives ? "none" : "grayscale(100%)",
                  transition: "opacity 0.3s ease",
                }}
              >
                🍷
              </span>
            ))}
          </span>
          <span className="stat-lab">Strikes Remaining</span>
        </div>
        <div className="stat-box">
          {/* Change 4: Rarity score out of 900 */}
          <span className="stat-val">
            {totalRarityScore}{" "}
            <span style={{ fontSize: "1rem", opacity: 0.5 }}>/ 900</span>
          </span>
          <span className="stat-lab">Total Rarity Score</span>
        </div>
      </div>

      <div className="grid">
        <div />
        {PUZZLE.cols.map((c) => (
          <div key={c.name} className="col-label">
            <div className="header-flag">{c.flag}</div>
            {c.name}
          </div>
        ))}

        {PUZZLE.rows.map((row, r) => (
          <React.Fragment key={r}>
            <div className="row-label">{row}</div>
            {[0, 1, 2].map((c) => {
              const wine = board[r][c];
              const countryFlag = PUZZLE.cols[c].flag;

              return (
                <div
                  key={c}
                  className={`cell ${
                    selected?.[0] === r && selected?.[1] === c ? "active" : ""
                  }`}
                  onClick={() => !wine && !gameOver && setSelected([r, c])}
                >
                  {wine ? (
                    <div className="wine-result">
                      <img src={wine.img} className="bottle" alt="wine" />
                      <div className="wine-info">
                        <span className="wine-name">{wine.name}</span>
                        <div className="wine-meta">
                          <span className="wine-flag">{countryFlag}</span>
                          <span className="wine-rarity">{wine.rarity}%</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    "?"
                  )}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>

      {selected && !gameOver && (
        <div className="input-wrap">
          <label>
            {PUZZLE.rows[selected[0]]} / {PUZZLE.cols[selected[1]].name}
          </label>
          <div className="flex">
            <input
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder="Search cellar..."
            />
            {/* Change 5: Changed 'Decant' to 'Pour' */}
            <button onClick={handleSubmit}>Pour</button>
          </div>
        </div>
      )}

      {gameOver && (
        <div className="overlay">
          <div className="modal">
            <h2 className="editorial-title">
              {lives > 0 ? "Magnifique!" : "Cellar Empty"}
            </h2>
            <p className="rarity-highlight">
              Final Score: {totalRarityScore} / 900
            </p>
            <div className="summary">
              {PUZZLE.cells.flat().map((cell, i) => (
                <div key={i} className="sum-row">
                  <small>{cell.hint}</small>
                  <div className="tag-list">
                    {cell.accepts
                      .sort((a, b) => b.rarity - a.rarity)
                      .map((a) => (
                        <span key={a.name} className="tag">
                          {a.name} ({a.rarity}%)
                        </span>
                      ))}
                  </div>
                </div>
              ))}
            </div>
            <button className="reset" onClick={() => window.location.reload()}>
              Next Vintage
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
