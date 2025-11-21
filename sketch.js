function setup() {
  createCanvas(400, 400);
  angleMode(DEGREES)
  rectMode(CENTER)
  pixelDensity(1)
}

//Sketch by I Tungsatitchai

let fc = 0;
let cc = 0;
let rc = 0;
let fm = 0;
let cm = 0;
let bc = 0;
let bm = 0;
let xc = 0;
let xm = 0;
let xo = 0;
let mc =0;
colors = ["#ef2a24","#f36773","#94c84a","#bce784","#687dbe","#f99b1d","#f89f6f","#f6a3c1"]
reshuffle = 0;

function preload() {
  // loads your image before setup() runs
  screenImg = loadImage("SCREEN.png");
  grassImg = loadImage("GRASS.png");
  skyImg = loadImage("SKY.png");
}

function draw() {
  noStroke()
  print(frameRate())
  if(bm == 0){
    background(237, 233, 185);
  }
  
  if(bm == 1){
    background(237, 233, 185);
      fill(250, 60, 82)
  n = 0
  for(x=0;x<20;x++){
    n=1-n
    for(y=0;y<20;y++){
      n=1-n
      if(n == 1){
        rect(30*x,30*y,30,30)
      }
    }
   }
  }
  
  if(bm == 2){
    image(skyImg, 0, 0, width, height);
  }
  
  if(bm == 3){
    for(x=0;x<30;x++){
      fill(49 + (236/30)*x, 0 + (208/30)*x, 63 + (67/30)*x)

      circle(200,200,600-20*x)
    }
  }
  
    if(bm == 4){
    image(grassImg, 0, 0, width, height);
  }
  
    if(bm == 5){
    image(screenImg, 0, 0, width, height);
  }
  
  if(bm == 6){
    background(60)
  }

  fill(0,255,0)
  noStroke(0)
  
  //circle(150,150,200)
  fill(colors[cm])
  //rect(200,200,150,200,100,120)
  //triangle(100,100,300,100,200,300)
  
  if(fm == 0){
    rect(200,200,200,150,10,10,60,60)
    triangle(80,80,100,150,200,150)
    triangle(320,80,300,150,200,150)
    ellipse(200,170,200,100)
  }
  
  if(fm == 1){
    push()
    translate (250,170)
    rotate(20)
    ellipse(0,0,200,200)
    translate(-250,-170)
    rotate(-20)
    translate(120,300)
    rotate(70)
    ellipse(0,0,150,200)
    pop()
  }
  
  if(fm == 2){
    push()
    translate(200,200)
    circle(0,0,180)
    for(x=0;x<12;x++){
      triangle(85,-30,85,30,170,0)
      rotate(30)
    }
    pop()
    
  }
  

  
  if(fm == 3){
    quad(70,170,200,40,330,170,200,370)
  }
  
  if(fm == 4){
     push()
  arc(190,170,330,370,45,135)
  arc(190,171,170,170,135,45)
  pop()
  }
  
  if(xm == 0& xo == 1){
    
    pixelDensity(1)
    xo = 0
  }
  
    if(xm == 1 && xo == 1){
    
    pixelDensity(0.5)
    xo = 0
  }
  
  
  zshift = mouseX + reshuffle
  intensity = mouseY

displaceCanvas(0.005,intensity*0.6,zshift/600)
Leye = discoord(150,140,0.005,intensity*0.6,zshift/600)
Reye = discoord(250,140,0.005,intensity*0.6,zshift/600)
Mouth = discoord(100,200,0.005,intensity*0.6,zshift/600)
  
fill(0) 
circle(Leye[0],Leye[1],20,20)
circle(Reye[0],Reye[1],20,20)
stroke(0);
strokeWeight(10)
line(Mouth[0],Mouth[1],Mouth[0]+150,Mouth[1])
  
if(fc == 0){
  fill(0)
  textSize(20)
  strokeWeight(1)
  text('press [F] to change face type',100,40)
}
  
if(cc == 0 ){
  fill(0)
  textSize(20)
  strokeWeight(1)
  text('press [C] to change face color',100,60)
}
  
if(rc == 0 ){
  fill(0)
  textSize(20)
  strokeWeight(1)
  text('press [R] to reshuffle',100,100)
}
  
if(bc == 0 ){
  fill(0)
  textSize(20)
  strokeWeight(1)
  text('press [B] to change background',100,80)
  textSize(30)
  text('enjoy!',290,150)
}
  
  if(xc == 0){
      fill(25)
  textSize(20)
  strokeWeight(0)
  text('press [X] to ???',80,390)
 
}
  
  if(mc == 0){
      fill(25)
  textSize(30)
  strokeWeight(0)
  text('Move you mouse',100,300)
  text('around!',100,330)
 
}
  
  if(mouseX > 350 && mouseY > 350){
    mc = 1
  }





  
// stroke(1)
// line(200,0,200,400)
// line(100,0,100,400)
// line(300,0,300,400)
// line(0,200,400,200)
// line(0,300,400,300)
// line(0,100,400,100)

  
}

function keyPressed() {
  if (key === 'f') {
     fc = 1;
    fm = (fm+1)%5
  } else if (key === 'c') {
    cc =1;
    cm = (cm+1)%8
  } else if (key === 'r') {
    rc = 1;
    reshuffle = random(-1000,1000)
    cm = int(random(0,8))
    fm = int(random(0,5))
    bm = int(random(0,7))
  } else if (key === 'b') {
    bc = 1;
    bm = (bm+1)%7
  }
     else if (key === 'x') {
    xc = 1
    xm = 1-xm
    xo = 1
  }
}



function makenoise(nx,ny,ns,z){
  
 grid = []
  
 for(y=0;y<ny;y++){
   grid[y] = [];
   for(x=0;x<nx;x++){
     n = noise((x*ns)+z,(y*ns)+z)
     grid[y][x]=n
     
   }
  
 }
  return grid;
}

function displaceCanvas(ns,strength,z){
  
  const noiseX = makenoise(width, height,ns,z)
  const noiseY = makenoise(width,height,ns,z+1503)
  
  loadPixels()
  const src = pixels.slice()
  
   for ( y = 0; y < height; y++) {
    for ( x = 0; x < width; x++) {
      vx = noiseX[y][x]-0.5
      vy = noiseY[y][x]-0.5
      
      sx = Math.round(Math.max(0, Math.min(width - 1, x - strength * vx)))
      sy = Math.round(Math.max(0, Math.min(height - 1, y - strength * vy)))
      
      source = idx(sx,sy)
      displaced = idx(x,y)
      
      pixels[displaced+0] = src[source+0]
      pixels[displaced+1] = src[source+1]
      pixels[displaced+2] = src[source+2]
      pixels[displaced+3] = src[source+3]
      
    }
   }
  
  
  updatePixels()
}

function discoord(x,y,ns,strength,z){
  grid = []
  
  vx=noise((x*ns)+z,(y*ns)+z)-0.5
  vy=noise((x*ns)+z+1503,(y*ns)+z+1503)-0.5
  
  grid[0]=x-strength*vx
  grid[1]=y-strength*vy
  
  
  return grid
}




function idx(x, y) {
  return 4 * (x + y * width);
}


// function getcanvas(){
//   grid = []
//   for(y=0;y<height;y++){
//     grid[y] = []
    
//     for(x=0;x<width;x++){
//       index =4*(x+y*width)
//       r = pixels[index+0]
//       g = pixels[index+1]
//       b = pixels[index+2]
//       a = pixels[index+3]
      
//       grid[y][x] = [r,g,b,a]
//     }
//   }
  
//   return grid
  
// }

