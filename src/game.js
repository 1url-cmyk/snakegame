// src/game.js

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Snake initial position
let snake = [
  {x: 200, y: 200},
];

// Food initial position
let food = {x: 100, y: 100};

let dx = 10; // Change in x
let dy = 0;  // Change in y

let score = 0;

document.addEventListener("keydown", changeDirection);

function changeDirection(event) {
  const keyPressed = event.keyCode;
  const LEFT_KEY = 37;
  const RIGHT_KEY = 39;
  const UP_KEY = 38;
  const DOWN_KEY = 40;

  if (keyPressed === LEFT_KEY && dx !== 10) {
    dx = -10;
    dy = 0;
  }

  if (keyPressed === UP_KEY && dy !== 10) {
    dx = 0;
    dy = -10;
  }

  if (keyPressed === RIGHT_KEY && dx !== -10) {
    dx = 10;
    dy = 0;
  }

  if (keyPressed === DOWN_KEY && dy !== -10) {
    dx = 0;
    dy = 10;
  }
}

function drawSnakePart(snakePart) {
  ctx.fillStyle = 'lightgreen';
  ctx.fillRect(snakePart.x, snakePart.y, 10, 10);
}

function drawSnake() {
  snake.forEach(drawSnakePart);
}

function drawFood() {
  ctx.fillStyle = 'red';
  ctx.fillRect(food.x, food.y, 10, 10);
}

function advanceSnake() {
  const head = {x: snake[0].x + dx, y: snake[0].y + dy};
  snake.unshift(head);

  const didEatFood = snake[0].x === food.x && snake[0].y === food.y;
  if (didEatFood) {
    score += 10;
    // Display score on screen
    document.getElementById('score').innerHTML = score;
    createFood();
  } else {
    snake.pop();
  }
}

function createFood() {
  food = {x: Math.floor(Math.random() * 40) * 10, y: Math.floor(Math.random() * 40) * 10};

  // Check if the new food location is not on the snake
  snake.forEach(function isFoodOnSnake(part) {
    const foodIsOnSnake = part.x == food.x && part.y == food.y
    if (foodIsOnSnake)
      createFood()
  });
}

function clearCanvas() {
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function checkWallCollision() {
  const hitLeftWall = snake[0].x < 0;
  const hitRightWall = snake[0].x > canvas.width - 10;
  const hitToptWall = snake[0].y < 0;
  const hitBottomWall = snake[0].y > canvas.height - 10;

  if (hitLeftWall || hitRightWall || hitToptWall || hitBottomWall)
    return true
  else
    return false
}

function checkSelfCollision() {
  for (let i = 4; i < snake.length; i++)
  {
    if (snake[i].x === snake[0].x && snake[i].y === snake[0].y)
      return true
  }
  return false;
}

function gameLoop() {
  if (checkWallCollision() || checkSelfCollision()) {
    // Game Over
    ctx.fillStyle = "red";
    ctx.font = "30px Arial";
    ctx.fillText("Game Over!", canvas.width / 2 - 80, canvas.height / 2);
    return;
  }

  clearCanvas();
  drawFood();
  advanceSnake();
  drawSnake();
  setTimeout(gameLoop, 100);
}

createFood();
gameLoop();