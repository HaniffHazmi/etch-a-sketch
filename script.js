const box = document.querySelector(".box");

const setBtn = document.querySelector("#setBtn");

function getSquares() {
  let squares = prompt("Enter the number of Squares");
  if (squares !== null) {
    let number = Number(squares);
    createBox(number);
  }
}

function createBox(number) {
  box.innerHTML = "";
  for (let i = 0; i < number; i++) {
    let rowDiv = document.createElement("div");
    let size = 100 / number;
    rowDiv.style.display = "flex";
    rowDiv.style.flexDirection = "column";
    rowDiv.style.flex = "1";
    for (let j = 0; j < number; j++) {
      let miniDiv = document.createElement("div");
      miniDiv.classList.add("miniBox");
      // miniDiv.textContent = "Hello world";
      // miniDiv.style.border = "1px solid black";
      miniDiv.style.flex = "1";
      rowDiv.appendChild(miniDiv);
    }
    box.appendChild(rowDiv);
  }
}

// const arrayOfColorFunctions = [
//   "0",
//   "1",
//   "2",
//   "3",
//   "4",
//   "5",
//   "6",
//   "7",
//   "8",
//   "9",
//   "a",
//   "b",
//   "c",
//   "d",
//   "e",
//   "f",
// ];

// let randomColorString = "#";
// function newColorFind() {
//   for (let x = 0; x < 6; x++) {
//     let index = Math.floor(Math.random() * 16);
//     let value = arrayOfColorFunctions[index];

//     randomColorString += value;
//   }
//   return randomColorString;
// }

function rgbRandomGenerator() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  return `rgb(${r},${g},${b})`;
}

const miniBox = document.querySelector(".miniBox");
box.addEventListener("mouseover", (event) => {
  // randomColorString = "#";
  // if (event.target.classList.contains("miniBox")) {
  //   let color = newColorFind();
  //   event.target.style.backgroundColor = color;
  // }

  if (event.target.classList.contains("miniBox")) {
    let color = rgbRandomGenerator();
    // console.log(color);
    event.target.style.backgroundColor = color;
  }
});
