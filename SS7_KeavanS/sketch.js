// Keavan S
// Outer Space
// Use arrow keys to move the UFO
// Press 'o' to turn the mars floor orange
// Press 'b' to turn the mars floor black
// Outer Space built from short study 6 and midterm project


let alien;
let alienWalkerX = 900;
let alienStrollerX = 900;
let alienMoverX = 900;
let setting = ['Outer Space', 'Cosmos', 'The Void', 'The Abyss'];
let starColors = ['white', 'gray', 'red', 'green', 'yellow'];
let length = 4;
let asteroid;
let ufoX = 30;
let settingIndex = 0;
let lastTextChange = 0;
let alien1;
let alien2;
let alien3;

function preload() {
  ufo = loadImage('ufo.png');
  asteroid = loadImage('asteroid.png');
  alienStroller = loadImage('alienstroller.png');
  alienWalker = loadImage('alienwalker.png');
  alienMover = loadImage('alienmover.png');
  
}

function setup() {
  createCanvas(1920, 1080);

  alien1 = new Alien(700, 626, 200, alienStroller, 5);
  alien2 = new Alien(900, 116, 200, alienWalker, 8);
  alien3 = new Alien(700, 636, 200, alienMover, 10);



}


function draw() {

  
background('black');

alien1.show();
alien2.show();
alien3.show();
alien1.move();
alien2.move();
alien3.move();
alien1.grow();
alien2.grow();
alien3.grow();

    
    if (millis() - lastTextChange >= 2000) {
      settingIndex = (settingIndex + 1) % setting.length;
      lastTextChange = millis();
    }

    textFont('impact');
    textSize(64);
    fill('#838282');
    text(setting[settingIndex], 400, 550);
    

    //The Moon
    fill('#6b6969');
    ellipse(1600, 200, 100, 100);

    //Moon craters
    fill('#4c4c4b');
    ellipse(1590, 190, 10, 10);
    ellipse(1610, 210, 10, 10);
    ellipse(1580, 220, 10, 10);
    ellipse(1620, 190, 10, 10);
    ellipse(1600, 180, 10, 10);

    //Stars
    fill('#FFFFFF');
    if (millis() % 2000 < 1000) {
      fill('#4c4c4b');
    } else {
      fill(starColors[int(random(starColors.length))]);
    }
    ellipse(300, 100, 10, 10);
    ellipse(500, 150, 10, 10);
    ellipse(700, 80, 10, 10);
    ellipse(900, 120, 10, 10);
    ellipse(1100, 90, 10, 10);
    ellipse(1300, 140, 10, 10);
    ellipse(1500, 100, 10, 10);
    ellipse(1700, 120, 10, 10);
    ellipse(1900, 80, 10, 10);
    ellipse(200, 50, 10, 10);
    ellipse(400, 60, 10, 10);
    ellipse(600, 70, 10, 10);
    ellipse(800, 90, 10, 10);
    ellipse(1000, 110, 10, 10);
    ellipse(300, 300, 10, 10);
    ellipse(500, 350, 10, 10);
    ellipse(700, 280, 10, 10);
    ellipse(900, 320, 10, 10);
    ellipse(1100, 290, 10, 10);
    ellipse(1300, 340, 10, 10);
    ellipse(1500, 300, 10, 10);
    ellipse(1700, 320, 10, 10);
    ellipse(1900, 280, 10, 10);
    ellipse(200, 280, 10, 10);
    ellipse(400, 300, 10, 10);
    ellipse(600, 320, 10, 10);
    ellipse(800, 340, 10, 10);
    ellipse(1000, 360, 10, 10);
    ellipse(1200, 380, 10, 10);
    ellipse(1400, 400, 10, 10);
    ellipse(1600, 420, 10, 10);
    ellipse(1800, 440, 10, 10);
    ellipse(100, 100, 10, 10);
    ellipse(300, 150, 10, 10);
    ellipse(150, 150, 10, 10);
    ellipse(25, 100, 10, 10);
    ellipse(75, 150, 10, 10);
    

    //Mars
    if (keyIsPressed && key === 'o') {
      fill('orange');
      
    } else if (keyIsPressed && key === 'b') {
      fill('#000000');
      
    } else {
      fill('#b22222');
    }
    rect(0, 800, 1920, 280);
    
    image(asteroid, 100, 100, 50, 50);
  image(asteroid, 500, 200, 70, 70);
  image(asteroid, 900, 150, 60, 60);
  image(asteroid, 1300, 100, 80, 80);
  image(asteroid, 1500, 60, 60, 60);

    
    image(ufo, ufoX, 600, 200, 200);
    if (keyIsDown(LEFT_ARROW)) {
      ufoX -= 5;
    }
    if (keyIsDown(RIGHT_ARROW)) {
      ufoX += 5;
    }
    if (ufoX >= 1920) {
      ufoX = 0;
    }
  }

    class Alien
{

constructor(x,y,size,img,speed){
this.x = x;
this.y = y;
this.size = size;
this.img = img;
this.speed = speed;


}

//The show function displays the aliens on mars
show(){

 image(this.img, this.x, this.y, this.size, this.size); 



}

//The move functions glides the aliens across the x-axis
move(){

 this.x += this.speed;
 
if(this.x >= width){

this.x = 0;

}

}

//The grow function increases the size of the aliens over time
grow(){

  this.size += 1; 
  

}
 
}






/*
    image(alienWalker, alienWalkerX, 700, 200, 200);
    if (keyIsDown(LEFT_ARROW)) {
      alienWalkerX -= 5;
    }
    if (keyIsDown(RIGHT_ARROW)) {
      alienWalkerX += 5;
    }
    if (alienWalkerX >= 1920) {
      alienWalkerX = 0;
    }

    image(alienStroller, alienStrollerX, 700, 200, 200);
    if (keyIsDown(LEFT_ARROW)) {
      alienStrollerX += 5;
    }
    if (keyIsDown(RIGHT_ARROW)) {
      alienStrollerX -= 5;
    }
    if (alienStrollerX >= 1920) {
      alienStrollerX = 0;
    }
}
  */