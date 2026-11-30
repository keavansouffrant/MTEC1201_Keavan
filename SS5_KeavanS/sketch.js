// Keavan S
// The Swamp, The Ocean
// Use arrow keys to move the boat
// Press R, T, Y, or U to change the background color



let c = 10;
let asteroid;
let boat;
let boatX = 30;

function preload() {
  boat = loadImage('boat.png');
  asteroid = loadImage('asteroid.png');
  
}

function setup() {
  createCanvas(1920, 1080);
}


function draw() {

let c = 10;
  
 background('gray');
    if (millis() % 2000 < 100) {
      background('#ffffff71');
    } else {
      background('gray');
    }
if (keyIsPressed && key === 'r') {
  background('darkblue');
}
if (keyIsPressed && key === 't') {
  background('darkred');
}
if (keyIsPressed && key === 'y') {
  background('purple');
}

if (keyIsPressed && key === 'u')
  background('#051715');


    textFont('impact');
    textSize(70);
    fill('#838282');
    text('The Ocean, The Briny Deep, The Sea, The Main', 400, 550);
    


    
    //Ocean
    fill('#1E90FF');
    noStroke();
    rect(0, 900, 1920, 180);

   //Sea Trees
    fill('#228B22');
    for (let i = 0; i < 10; i++) {
      rect((i * 200) + 100, 700, 50, 200);
    }
    for (let i = 0; i < 10; i++) {
      ellipse((i * 300) + 125, 700, 50, 50);
    }
    while (c < 500) {
      fill('#092612');
      ellipse(c, 950, 200, 100);
      c += 50;
      fill('#989b99');
       text('THE SWAMP', 50, 980);
    }

    while (c < 1920) {
      fill('#46a9e3');
      ellipse(c, 950, 200, 100);
      c += random(50, 200);
    }
    
    

    /*
    rect(100, 700, 50, 200);
    rect(300, 720, 50, 180);
    rect(500, 710, 50, 190);
    rect(700, 730, 50, 170);
    rect(900, 710, 50, 190);
    rect(1100, 720, 50, 180);
    rect(1300, 700, 50, 200);
    rect(1500, 710, 50, 190);
    rect(1700, 730, 50, 170);*/
    
    
    

    //Moon
    fill('#FFFFE0');
    if (keyIsPressed && key === 'u')
      fill('yellow');
    ellipse(1700, 200, 100, 100);

    
  

     

    
    for (let i = 0; i < 10; i++) {
      fill('black');
      ellipse((i * 200) + 125, 700, 50, 200);


    
    }

    
    
    
    

    

    image(asteroid, 100, 100, 50, 50);
  image(asteroid, 500, 200, 70, 70);
  image(asteroid, 900, 150, 60, 60);
  image(asteroid, 1300, 100, 80, 80);
  image(asteroid, 1665, 170, 60, 60);

    image(boat, boatX, 850, 200, 100);
    if (keyIsDown(LEFT_ARROW)) {
      boatX -= 5;
    }
    if (keyIsDown(RIGHT_ARROW)) {
      boatX += 5;
    }
    if (boatX >= 1920) {
      boatX = 30; }
      
      
      
      
     
      }
    
  