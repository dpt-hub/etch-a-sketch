const drawingBoard = document.querySelector("#drawingBoard")

for (let i = 0; i < 256; i++) {
    const gridPanel = document.createElement("div")
    gridPanel.classList.add("grid")
    drawingBoard.appendChild(gridPanel)
}