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
  if (gameState === "playing") {
    console.log(gameState);
    generateMap();
  }
}

function startScreen() {
  fill(0, 175, 75);
  textSize(80);
  textFont(lowerPixelFont);
  textAlign(CENTER);
  text("Infinite Mini Golf", canvasWidth/2, canvasHeight/2);
}

// https://www.youtube.com/watch?v=ZoqPQ0sFo6A
function generateMap() {
  // for (let x = 0; x < width; x++) {
  //   for (let y = 0;y < height; y++) {
  //     let noiseValue = noise(x/zoomFactor, y/zoomFactor);
  //     let terrainColor;
  //     if (noiseValue < 0.4) {
  //       terrainColor = (0, 0, 255);
  //     }
  //     else if (noiseValue < 0.5) {
  //       terrain = (255, 255, 0);
  //     }
  //     else if (noiseValue < 0.7) {
  //       terrain = (0, 255, 0);
  //     }
  //     else {
  //       terrainColor = (0, 100, 100);
  //     }
  //     set(x, y, terrainColor);
  //   }
  // }
  for (let x = 0; x < width; x++) {
    for (let y = 0;y < height; y++) {
      
    }
  }
}

function keyPressed() {
  if (key === ' ' && gameState === "startScreen") {
    gameState = "playing";
  }
}