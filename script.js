const drawingBoard = document.querySelector("#drawingBoard")
const pencilButton = document.querySelector("#pencil")
const eraserButton = document.querySelector("#eraser")
const colorButton = document.querySelector("#color")
const gridButton = document.querySelector("#grid")
let isMouseDown = false
let color = "black"

function createGrid (gridNumber) {
    drawingBoard.innerHTML = ""
    
    const cellSize = 100 / gridNumber
    
    for (let i = 0; i < gridNumber * gridNumber; i++) {
    const gridPanel = document.createElement("div")
    gridPanel.classList.add("grid")
    gridPanel.style.width = cellSize + "%"
    gridPanel.style.height = cellSize + "%"
    drawingBoard.appendChild(gridPanel)
    }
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
        e.target.style.backgroundColor = color;
    }
    
})

drawingBoard.addEventListener("mouseup", () => {
    isMouseDown = false
})

colorButton.addEventListener("click", () => {
    color = prompt("What color would you like to paint with?", color)
})

gridButton.addEventListener("click", () => {
    let gridNumber = prompt("How many squares per side do you want in the grid? (Choose between 1-100)")
    gridNumber = Number(gridNumber)

    if(gridNumber >= 1 && gridNumber <= 100) {
        createGrid(gridNumber)
    } else {
        alert("Please enter a number between 1-100")
    }

})

createGrid(16)