let soundObj, amp, button;
let raindrops = [];

function preload() {
  soundObj = loadSound("Acabare Llorando.m4a");
}

function setup() {
  let canvas = createCanvas(windowWidth * 0.8, windowHeight * 0.7);
  canvas.parent("sketch-container");

  frameRate(30);

  button = createButton("Play");
  button.parent("sketch-container");
  button.mousePressed(toggleSound);

  amp = new p5.Amplitude();
}

function toggleSound() {
  if (soundObj.isPlaying()) {
    soundObj.pause();
    button.html("Play");
  } else {
    userStartAudio(); // required for browser audio unlock
    soundObj.play();
    button.html("Pause");
  }
}

function windowResized() {
  resizeCanvas(windowWidth * 0.8, windowHeight * 0.7);
}

function draw() {
  background(5, 10, 30);

  let vol = amp.getLevel();

  if (frameCount % 6 === 0) {
    for (let i = 0; i < 2; i++) {
      raindrops.push({
        x: random(width),
        y: 0,
        baseSize: random(4, 8),
        speed: random(1.5, 3.5)
      });
    }
  }

  noStroke();

  for (let i = raindrops.length - 1; i >= 0; i--) {
    let d = raindrops[i];
    let size = d.baseSize + vol * 50;

    fill(60, 100, random(180, 220));
    ellipse(d.x, d.y, size, size);

    d.y += d.speed;

    if (d.y > height) {
      raindrops.splice(i, 1);
    }
  }
}