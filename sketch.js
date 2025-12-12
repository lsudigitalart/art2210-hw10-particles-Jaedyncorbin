let img;
let particles = [];

function preload() {
  img = loadImage('sonic adventure png.jpeg');
}

function setup() {
  createCanvas(2000, 2000);
}

function draw() {
  background(250);
  
  if (mouseIsPressed) {
    // Create random particles
    for (let i = 0; i < 1; i++) { // spawn 1 per frame
      let p = new Particle(random(width), random(height));
      particles.push(p);
    }
  }
  
  // Update and display particles
  for (let i = particles.length - 1; i >= 0; i--) {
    particles[i].update();
    particles[i].display();
    if (particles[i].isDead()) {
      particles.splice(i, 1);
    }
  }
}

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = random(-5, 5);
    this.vy = random(-5, 5);
    this.alpha = 255;
    this.size = random(50, 100);
  }
  
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.alpha -= 1; // fade out
  }
  
  display() {
    tint(255, this.alpha);
    image(img, this.x, this.y, this.size, this.size);
  }
  
  isDead() {
    return this.alpha <= 0;
  }
}
