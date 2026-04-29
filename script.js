let height = 6;
let width = 5;

let row = 0;
let col = 0;

const button = document.getElementById("button");

let gameOver = false;
let wordList = ["APPLE"];

let word = wordList[Math.floor(Math.random() * wordList.length)];

window.onload = function () {
  initialize();
};

function initialize() {
  for (let r = 0; r < height; r++) {
    for (let c = 0; c < width; c++) {
      let tile = document.createElement("span");
      tile.id = r.toString() + "-" + c.toString();
      tile.classList.add("tile");
      tile.innerText = "";
      document.getElementById("board").appendChild(tile);
    }
  }
}

document.addEventListener("keyup", (e) => {
  if (gameOver) return;

  if ("KeyA" <= e.code && e.code <= "KeyZ") {
    if (col < width) {
      let currentTile = document.getElementById(
        row.toString() + "-" + col.toString(),
      );
      if (currentTile.innerText === "") {
        currentTile.innerText = e.code[3];
        col += 1;
      }
    }
  } else if (e.code == "Backspace") {
    if (0 < col && col <= width) {
      col -= 1;
    }
    let currentTile = document.getElementById(
      row.toString() + "-" + col.toString(),
    );
    currentTile.innerText = "";
  } else if (e.code == "Enter") {
    if (col == width) {
      update();
      row++;
      col = 0;
    }
  }

  if (!gameOver && row == height) {
    gameOver = true;
    document.getElementById("answer").innerText = `Correct Answer: 
${word}`;
    button.classList.add("show");
  }
});

button.addEventListener("click", (e) => {
  reset();
  e.currentTarget.blur();
});

/*function update(){
  let correct = 0;
  for(let k = 0; k < width; k++){
    let currentTile = document.getElementById(row.toString() + "-" + k.toString());
    let letter = currentTile.innerText;
    if(letter == word[k]){
      currentTile.classList.add("correct");
      correct++;
    }
    else if(word.includes(letter)){
      currentTile.classList.add("present");
    }
    else if(!word.includes(letter)){
      currentTile.classList.add("absent");
    }

    if(correct == width){
      gameOver = true; 
    }
  }
}*/
function update() {
  let correct = 0;
  let numm = {};

  //1 count letters
  for (let k = 0; k < width; k++) {
    let letter = word[k];
    numm[letter] = (numm[letter] || 0) + 1;
  }
  //2 find green squares
  for (let k = 0; k < width; k++) {
    let currentTile = document.getElementById(
      row.toString() + "-" + k.toString(),
    );
    let guessLetter = currentTile.innerText;
    if (guessLetter == word[k]) {
      currentTile.classList.add("correct");
      correct++;
      numm[guessLetter]--;
    }
  }
  //3 find yellow or gray squares
  for (let k = 0; k < width; k++) {
    let currentTile = document.getElementById(
      row.toString() + "-" + k.toString(),
    );
    let guessLetter = currentTile.innerText;
    if (!currentTile.classList.contains("correct")) {
      if (word.includes(guessLetter) && numm[guessLetter] > 0) {
        currentTile.classList.add("present");
        numm[guessLetter]--;
      } else {
        currentTile.classList.add("absent");
      }
    }
  }
  if (correct === width) {
    gameOver = true;
    if(correct == 1){
      document.getElementById("answer").innerText =
      `You got it correct in ${row + 1} guess!`;
    }
    else{
    document.getElementById("answer").innerText =
      `You got it correct in ${row + 1} guesses!`;}
    button.classList.add("show");
  }
}

function reset() {
  for (let r = 0; r < height; r++) {
    for (let c = 0; c < width; c++) {
      let tile = document.getElementById(r + "-" + c);

      tile.textContent = "";
      tile.classList.remove("absent", "present", "correct");
    }
  }
  row = 0;
  col = 0;
  gameOver = false;
  word = wordList[Math.floor(Math.random() * wordList.length)];
  button.classList.remove("show");
  document.getElementById("answer").innerText = "";
}
