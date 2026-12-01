// Endless Mini Golf
// Tyler Lam
// January 15, 2026
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"


let gameState = "startScreen";
let lowerPixelFont;
let canvasWidth = 1400, canvasHeight = 900;

async function setup() {
  createCanvas(canvasWidth, canvasHeight);
  lowerPixelFont = await loadFont("lower-pixel.otf");
}

function draw() {
  if (gameState === "startScreen") {
    background(225);
    startScreen();
  }
  else if (gameState === "playing") {
        
  }
}

function startScreen() {
  fill(0, 175, 75);
  textSize(80);
  textFont(lowerPixelFont);
  textAlign(CENTER);
  text("Infinite Mini Golf", canvasWidth/2, canvasHeight/2);
}

function mousePressed() {
  if (gameState === "startScreen") {
    gameState === "playing";
  }
}