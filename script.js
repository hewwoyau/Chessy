let height = 6;
let width = 5;

let row = 0;
let col = 0;

let gameOver = false;
let wordList = [
    "APPLE", "BEACH", "BRAIN", "BREAD", "BRUSH", "CHAIR", "CHEST", "CHORD", "CLICK", "CLOCK",
    "CLOUD", "DANCE", "DIARY", "DRINK", "DRIVE", "EARTH", "FEAST", "FIELD", "FRUIT", "GLASS",
    "GRAPE", "GREEN", "GHOST", "HEART", "HOUSE", "JUICE", "LIGHT", "LEMON", "MELON", "MONEY",
    "MUSIC", "NIGHT", "OCEAN", "PARTY", "PIANO", "PILOT", "PLANE", "PHONE", "PIZZA", "PLANT",
    "RADIO", "RIVER", "ROBOT", "SHIRT", "SHOES", "SMILE", "SNAKE", "SPACE", "SPOON", "STORM",
    "TABLE", "TIGER", "TOAST", "TOUCH", "TRAIN", "TRUCK", "VOICE", "WATER", "WATCH", "WHALE",
    "WORLD", "WRITE", "YOUTH", "ZEBRA", "ALIVE", "ANGRY", "AWAKE", "BEARD", "BEAST", "BINGO",
    "BLAST", "BLIND", "BLOCK", "BOOST", "BRAVE", "BRICK", "BRIDE", "BROWN", "CANDY", "CARGO",
    "CHAIN", "CHASE", "CLEAN", "CLIMB", "COAST", "CREAM", "CRISP", "DIRTY", "DREAM", "DRESS",
    "EIGHT", "EXTRA", "FOCUS", "FORTH", "FRESH", "FRONT", "FROST", "GLOVE", "GRANT", "GRASS"
];

let word = wordList[Math.floor(Math.random() * wordList.length)];

window.onload = function(){
  initialize();
}

function initialize(){
  for(let r = 0; r < height; r++){
    for(let c = 0; c < width; c++){
      let tile = document.createElement("span");
      tile.id = r.toString() + "-" + c.toString();
      tile.classList.add("tile");
      tile.innerText = "";
      document.getElementById("board").appendChild(tile); 
    }
  }
}

document.addEventListener("keyup", (e) => {
  if(gameOver) 
    return;

  if("KeyA" <= e.code && e.code <= "KeyZ"){
    if(col <width){
      let currentTile = document.getElementById(row.toString() + "-" + col.toString());
      if(currentTile.innerText === ""){
        currentTile.innerText = e.code[3];
        col+= 1;
      }
    }
  }
  else if(e.code == "Backspace"){
    if(0 < col && col <= width) {
      col -= 1;
    }
    let currentTile = document.getElementById(row.toString() + "-" + col.toString());
    currentTile.innerText = "";
  }
  else if(e.code == "Enter"){
    update();
    row++;
    col = 0;
  }

  if(!gameOver && row == height){
    gameOver = true;
    document.getElementById("answer").innerText = word;
  }
})

function update(){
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
}
