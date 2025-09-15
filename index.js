const container = document.getElementById("puzzle-container");
const message = document.getElementById("message");
let tiles = [];

function createTiles() {
  tiles = [];
  for (let i = 1; i <= 15; i++) {
    tiles.push(i);
  }
  tiles.push(null); // Empty space
}

function render() {
  container.innerHTML = "";
  tiles.forEach((tile, index) => {
    const tileDiv = document.createElement("div");
    tileDiv.className = tile ? "tile" : "tile empty";
    tileDiv.textContent = tile || "";
    tileDiv.addEventListener("click", () => moveTile(index));
    container.appendChild(tileDiv);
  });

  if (isSolved()) {
    message.textContent = "🎉 Puzzle Solved!";
  } else {
    message.textContent = "";
  }
}

function moveTile(index) {
  const emptyIndex = tiles.indexOf(null);
  const validMoves = [
    emptyIndex - 1,
    emptyIndex + 1,
    emptyIndex - 4,
    emptyIndex + 4,
  ];

  if (
    validMoves.includes(index) &&
    Math.abs((index % 4) - (emptyIndex % 4)) <= 1
  ) {
    [tiles[index], tiles[emptyIndex]] = [tiles[emptyIndex], tiles[index]];
    render();
  }
}

function shuffle() {
  do {
    for (let i = tiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
    }
  } while (!isSolvable());

  render();
}

function isSolved() {
  for (let i = 0; i < 15; i++) {
    if (tiles[i] !== i + 1) return false;
  }
  return true;
}

function isSolvable() {
  const temp = tiles.slice();
  let invCount = 0;

  for (let i = 0; i < 15; i++) {
    for (let j = i + 1; j < 16; j++) {
      if (temp[i] && temp[j] && temp[i] > temp[j]) invCount++;
    }
  }

  const emptyRow = Math.floor(tiles.indexOf(null) / 4);
  return (invCount + emptyRow) % 2 === 0;
}

// Initialize
createTiles();
render();