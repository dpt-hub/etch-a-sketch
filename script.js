const drawingBoard = document.querySelector("#drawingBoard")
const pencilButton = document.querySelector("#pencil")
const eraserButton = document.querySelector("#eraser")
let isMouseDown = false

for (let i = 0; i < 256; i++) {
    const gridPanel = document.createElement("div")
    gridPanel.classList.add("grid")
    drawingBoard.appendChild(gridPanel)
}


pencilButton.addEventListener("click", () => {
    pencilButton.classList.add("selected")
    eraserButton.classList.remove("selected")
})

eraserButton.addEventListener("click", () => {
    eraserButton.classList.add("selected")
    pencilButton.classList.remove("selected")
    
})

drawingBoard.addEventListener("mousedown", () => {
    isMouseDown = true
})

drawingBoard.addEventListener("mouseover", (e) => {
    if (eraserButton.classList.contains("selected") && isMouseDown) {
        e.target.style.backgroundColor = "white";
    } else if (pencilButton.classList.contains("selected") && isMouseDown) {
        e.target.style.backgroundColor = "black";
    }
    
})

drawingBoard.addEventListener("mouseup", () => {
    isMouseDown = false
})


