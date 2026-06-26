const board = document.getElementById("board");
const piecesContainer = document.getElementById("pieces");
const loveMessage = document.getElementById("love-message");
const titleText = document.getElementById("title-text");

const correctOrder = ["0-0", "0-1", "0-2", "1-0", "1-1", "1-2", "2-0", "2-1", "2-2"];
let shuffledOrder = [...correctOrder].sort(() => Math.random() - 0.5);

let draggedPiece = null;

for (let i = 0; i < 9; i++) {
    let cell = document.createElement("div");
    cell.className = "cell";
    cell.dataset.correctId = correctOrder[i];
    
    cell.addEventListener("dragover", dragOver);
    cell.addEventListener("drop", dragDrop);
    
    board.append(cell);
}

for (let i = 0; i < 9; i++) {
    let tile = document.createElement("div");
    tile.className = "tile";
    tile.id = shuffledOrder[i];
    tile.draggable = true;

    let coords = shuffledOrder[i].split("-");
    let r = parseInt(coords[0]);
    let c = parseInt(coords[1]);
    tile.style.backgroundPosition = `-${c * 100}px -${r * 100}px`;

    tile.addEventListener("dragstart", dragStart);
    
    piecesContainer.append(tile);
}

function dragStart() {
    draggedPiece = this;
}

function dragOver(e) {
    e.preventDefault();
}

function dragDrop() {
    if (!this.firstChild) {
        this.append(draggedPiece);
        checkWin();
    }
}

function checkWin() {
    let cells = document.querySelectorAll(".cell");
    let isSolved = true;

    cells.forEach(cell => {
        if (!cell.firstChild || cell.firstChild.id !== cell.dataset.correctId) {
            isSolved = false;
        }
    });

    if (isSolved) {
        titleText.style.display = "none";
        document.querySelector(".game-container").style.display = "none";
        loveMessage.classList.remove("hidden");
    }
}