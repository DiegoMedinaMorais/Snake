let width = 23;
let height = 23;
let cellSize = 30
document.documentElement.style.setProperty('--cell-size', cellSize+"px");
let keyRight = false;
let keyLeft = false;
let keyDown = false;
let keyUp = false;
let speed = 0.15;
let grid = document.getElementById("grid");
let running = true;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let lastKey = "none";

grid.style.gridTemplateColumns = `repeat(${width}, var(--cell-size))`

document.addEventListener("keydown", (event) => {
  if (event.key == "ArrowRight" || (event.key == "d" && lastKey != "keyLeft")) {
    keyRight = true;
    keyLeft = false;
    keyUp = false;
    keyDown = false;
  }

  if (event.key == "ArrowLeft" || (event.key == "a" && lastKey != "keyRight")) {
    keyLeft = true;
    keyRight = false;
    keyUp = false;
    keyDown = false;
  }

  if (event.key == "ArrowUp" || (event.key == "w" && lastKey != "keyDown")) {
    keyUp = true;
    keyDown = false;
    keyLeft = false;
    keyRight = false;
  }

  if (event.key == "ArrowDown" || (event.key == "s" && lastKey != "keyUp")) {
    keyDown = true;
    keyUp = false;
    keyLeft = false;
    keyRight = false;
  }
});

const addNewApple = () => {
  let randomCell;
  let foundCell = false
  while (foundCell == false) {
    randomCell = document.getElementsByClassName(`${Math.floor(Math.random() * width*height)}`)[0];
    console.log(randomCell);
    if (randomCell.classList.contains("snake") || randomCell.classList.contains("wall") || randomCell.classList.contains("apple")) {
      randomCell = null
    } else {
      foundCell = true
    }
  }
  randomCell.classList.add("apple")
}

const findHead = () => {
  let nR = 0;
  let snakes = document.querySelectorAll(".snake");

  for (let i = 0; i < snakes.length; i++) {
    let s = snakes[i];
    let n = Number(s.classList[2].slice(1));
    if (n > nR) {
      nR = n;
    }
  }

  return nR;
};

const findTail = () => {
  let nR = Infinity;
  let snakes = document.querySelectorAll(".snake");

  for (let i = 0; i < snakes.length; i++) {
    let s = snakes[i];
    let n = Number(s.classList[2].slice(1));
    if (n < nR) {
      nR = n;
    }
  }

  return nR;
};

const checkCollision = (dir) => {
  let nextCell = document.getElementsByClassName(dir)[0];
  if (
    nextCell.classList.contains("snake") ||
    nextCell.classList.contains("wall")
  ) {
    return true;
  }
};

const checkApple = (dir) => {
  let nextCell = document.getElementsByClassName(dir)[0];
  if (nextCell.classList.contains("apple")) {
    addNewApple();
    return true;
  }
};

const updateHead = (dir, n, head) => {
  head.classList.remove("head");
  let nextCell = document.getElementsByClassName(dir)[0];
  nextCell.classList.add(`s${findHead() + 1}`);
  nextCell.classList.add("snake");
  nextCell.classList.add("head");
};

const updateTail = (n) => {
  let tail = document.querySelector(`.s${n}`);
  tail.classList.remove(`s${n}`);
  tail.classList.remove("snake");
  tail.classList.remove("tail");

  let newTail = document.querySelector(`.s${n + 1}`);
  newTail.classList.add("tail");
};

const gameOver = (head) => {
  running = false;
  head.classList.remove("head");
  head.classList.add("deadHead");
  // game over function
};

/*
 right = id + 1;
 left = id - 1;
 down = id + width;
 up = id - width;
*/

const run = async () => {
  while (running) {
    let head = document.querySelector(".head");
    let id = 0;
    let n = findTail();
    if (keyRight) {
      lastKey = "keyRight";
      id = Number(head.classList[0]);
      dir = id + 1;
      if (checkCollision(dir)) {
        gameOver(head);
        break;
      }
      if (checkApple(dir)) {
        let nextCell = document.getElementsByClassName(dir)[0];
        nextCell.classList.remove("apple");
        updateHead(dir, n, head);
      } else {
        updateHead(dir, n, head);
        updateTail(n);
      }
    }
    if (keyLeft) {
      lastKey = "keyLeft";
      id = Number(head.classList[0]);
      dir = id - 1;

      if (checkCollision(dir)) {
        gameOver(head);
        break;
      }
      if (checkApple(dir)) {
        let nextCell = document.getElementsByClassName(dir)[0];
        nextCell.classList.remove("apple");
        updateHead(dir, n, head);
      } else {
        updateHead(dir, n, head);
        updateTail(n);
      }
    }
    if (keyDown) {
      lastKey = "keyDown";
      id = Number(head.classList[0]);
      dir = id + width;

      if (checkCollision(dir)) {
        gameOver(head);
        break;
      }
      if (checkApple(dir)) {
        let nextCell = document.getElementsByClassName(dir)[0];
        nextCell.classList.remove("apple");
        updateHead(dir, n, head);
      } else {
        updateHead(dir, n, head);
        updateTail(n);
      }
    }
    if (keyUp) {
      lastKey = "keyUp";
      id = Number(head.classList[0]);
      dir = id - width;

      if (checkCollision(dir)) {
        gameOver(head);
        break;
      }
      if (checkApple(dir)) {
        let nextCell = document.getElementsByClassName(dir)[0];
        nextCell.classList.remove("apple");
        updateHead(dir, n, head);
      } else {
        updateHead(dir, n, head);
        updateTail(n);
      }
    }

    await sleep(speed * 1000);
  }
};

run();
