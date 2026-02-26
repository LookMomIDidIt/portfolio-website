//Spacefighters code//

let faceMesh;
let video;
let faces = [];
let options = { maxFaces: 1, refineLandmarks: false, flipHorizontal: false };

let score = 0;
let totalTime = 30;
let startTime;
let timeLeft = 30;

let bgMusic;

let faceImg;
let playerImg; 
let spaceImg;
let enemyImg;

let enemies = [];
let waveInterval = 120;
let enemySpeed = 3;

let playerSize = 80;
let playerX = 320;
let playerY = 240;
let smoothFactor = 0.2;

// game state system
let gameState = "start"; // "start", "playing", "gameover"


function preload() {
  faceImg = loadImage('helmet.png');
  playerImg = loadImage('jet.png');
  spaceImg = loadImage('space.jpg');
  enemyImg = loadImage('asteroid(1).png');
  bgMusic = loadSound('spacefighters.mp3');
}


function setup() {
  let canvas = createCanvas(640, 480);
  canvas.parent("game-container");
  textAlign(CENTER, CENTER);
}


function draw() {

  // Start screen
  if (gameState === "start") {
    background(0);
    fill(255);
    textSize(42);
    text("Spacefighters", width/2, height/2 - 60);

    textSize(18);
    text("Move your head to dodge asteroids", width/2, height/2 - 20);

    fill(0, 200, 255);
    rectMode(CENTER);
    rect(width/2, height/2 + 40, 220, 55, 12);

    fill(0);
    textSize(20);
    text("START GAME", width/2, height/2 + 40);

    return;
  }

if (gameState === "gameover") {
  background(0);

  textAlign(CENTER, CENTER);  // ← ADD THIS

  fill(255, 0, 0);
  textSize(40);
  text("GAME OVER", width/2, height/2 - 40);

  fill(255);
  textSize(24);
  text("Score: " + score, width/2, height/2);

  fill(0, 200, 255);
  rectMode(CENTER);           // ← ADD THIS TOO
  rect(width/2, height/2 + 60, 220, 55, 12);

  fill(0);
  textSize(20);
  text("PLAY AGAIN", width/2, height/2 + 60);

  return;
}

  //gaming aspects

  clear();
  imageMode(CORNER);
  image(spaceImg, 0, 0, width, height);

  // TIMER
  let elapsed = (millis() - startTime) / 1000;
  timeLeft = totalTime - floor(elapsed);

  if (timeLeft <= 0) {
    timeLeft = 0;
    endGame();
  }

  fill(255);
  textSize(20);
  textAlign(LEFT);
  text("Score: " + score, 10, 25);
  text("Time: " + timeLeft, 10, 50);

  // SPAWN ENEMIES
  if (frameCount % waveInterval === 0) {
    let waveCount = int(random(3, 6));
    for (let i = 0; i < waveCount; i++) {
      enemies.push({
        x: random(40, width - 40),
        y: -random(50, 200),
        size: random(40, 60)
      });
    }
  }

  // enemy aspects
  for (let i = enemies.length - 1; i >= 0; i--) {
    let e = enemies[i];
    e.y += enemySpeed;

    imageMode(CENTER);
    image(enemyImg, e.x, e.y, e.size, e.size);

    let d = dist(playerX, playerY, e.x, e.y);

    if (d < e.size/2 + playerSize/2) {
      endGame();
    }

    if (e.y > height + 50) {
      enemies.splice(i, 1);
      score++;
    }
  }

  // everything for face tracking
if (faces.length > 0) {
  let nose = faces[0].keypoints[1];

  // Smooth player movement
  playerX = lerp(playerX, nose.x, smoothFactor);
  playerY = lerp(playerY, nose.y, smoothFactor);

  imageMode(CENTER);

  // Draw jet png and otbers
  let w = playerSize;
  let h = w * (playerImg.height / playerImg.width);
  image(playerImg, playerX, playerY, w, h);

  // Draw helmet/nose overlay
  push();
  let stickerSize = 50;
  image(faceImg, nose.x, nose.y, stickerSize, stickerSize);
  pop();
}
}

//start game

function startGame() {

  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();

  faceMesh = ml5.faceMesh(options);
  faceMesh.detectStart(video, gotFaces);

  score = 0;
  enemies = [];
  startTime = millis();
  playerX = width / 2;
  playerY = height / 2;

  if (bgMusic && !bgMusic.isPlaying()) {
    bgMusic.loop();
  }

  gameState = "playing";
}

//end game/game over aspects

function endGame() {
  if (bgMusic && bgMusic.isPlaying()) {
    bgMusic.stop();
  }
  gameState = "gameover";
}

//reset game aspects

function restartGame() {
  score = 0;
  enemies = [];
  startTime = millis();
  playerX = width / 2;
  playerY = height / 2;

  if (bgMusic && !bgMusic.isPlaying()) {
    bgMusic.loop();
  }

  gameState = "playing";
}


function mousePressed() {

  if (gameState === "start") {
    startGame();
  } 
  else if (gameState === "gameover") {
    restartGame();
  }
}

function gotFaces(results) {
  faces = results;
}