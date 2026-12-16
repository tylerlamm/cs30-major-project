// Endless Mini Golf
// Tyler Lam
// January 15, 2026
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

// shortcuts so you can write Bodies instead of Matter.Bodies
const { Engine, Bodies, Composite } = Matter;

let engine;
let box;
let ground;

function setup() {
  createCanvas(1400, 900);

  engine = Engine.create();
  engine.gravity.y = 0;
  engine.gravity.x = 0;

  walls = Bodies.rectangle(400, 400, 300, 0);
  box = Bodies.rectangle(700, 100, 80, 80, { restitution: 0.5 });
  ball = Bodies.circle(500, 200, 40, { restitution: 0.75 });
  ground = Bodies.rectangle(700, 880, 1400, 200, { isStatic: true });

  Composite.add(engine.world, [box, ball, ground]);
}

function draw() {
  background(220);

  Engine.update(engine);

  push();
  translate(walls.position.x, walls.position.y);
  rotate(walls.angle);
  rectMode(CENTER);
  rect(0, 0, 300, 0);
  pop();

  push();
  translate(box.position.x, box.position.y);
  rotate(box.angle);
  rectMode(CENTER);
  rect(0, 0, 80, 80);
  pop();

  push();
  translate(ball.position.x, ball.position.y);
  rotate(ball.angle);
  circle(0, 0, 40*2);
  pop();

  // draw the ground
  rectMode(CENTER);
  rect(ground.position.x, ground.position.y, 1400, 200);
}



















// let gameState = "startScreen";
// let lowerPixelFont;
// let canvasWidth = 1400, canvasHeight = 900;

// async function setup() {
//   createCanvas(canvasWidth, canvasHeight);
//   lowerPixelFont = await loadFont("lower-pixel.otf");
// }

// function draw() {
//   if (gameState === "startScreen") {
//     background(225);
//     startScreen();
//   }
//   if (gameState === "playing") {
//     console.log(gameState);
//     generateMap();
//   }
// }

// function startScreen() {
//   fill(0, 175, 75);
//   textSize(80);
//   textFont(lowerPixelFont);
//   textAlign(CENTER);
//   text("Infinite Mini Golf", canvasWidth/2, canvasHeight/2);
// }

// // https://www.youtube.com/watch?v=ZoqPQ0sFo6A
// function generateMap() {
//   // for (let x = 0; x < width; x++) {
//   //   for (let y = 0;y < height; y++) {
//   //     let noiseValue = noise(x/zoomFactor, y/zoomFactor);
//   //     let terrainColor;
//   //     if (noiseValue < 0.4) {
//   //       terrainColor = (0, 0, 255);
//   //     }
//   //     else if (noiseValue < 0.5) {
//   //       terrain = (255, 255, 0);
//   //     }
//   //     else if (noiseValue < 0.7) {
//   //       terrain = (0, 255, 0);
//   //     }
//   //     else {
//   //       terrainColor = (0, 100, 100);
//   //     }
//   //     set(x, y, terrainColor);
//   //   }
//   // }
//   for (let x = 0; x < width; x++) {
//     for (let y = 0;y < height; y++) {
      
//     }
//   }
// }

// function keyPressed() {
//   if (key === ' ' && gameState === "startScreen") {
//     gameState = "playing";
//   }
// }