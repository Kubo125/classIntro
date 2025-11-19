let angle, aSpeed, r,g,b,d;
let waveBall1,waveBall2;


function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  angleMode(DEGREES);
  angle = 0;
  aSpeed = 5;

  //create objects --- need to be the name of the class

  waveBall1 = new doubleBall();
  waveBall2 = new doubleBall();
  

}

function draw() {
background(90,100,220,10);

//First object - doubleBall
d = sinMap(30,40);
r = sinMap(20,255);
g = sinMap(100,155);
b = sinMap(50,50);

waveBall1.display(r,g,b,d);
waveBall1.update(4);
waveBall1.keepInCanvas();

//Second object - doubleball2

d = sinMap(20,80);
r = sinMap(200,255);
g = sinMap(20,255);
b = sinMap(10,50);

waveBall2.display(r,g,b,d);
waveBall2.update(4);
waveBall2.keepInCanvas();

angle += aSpeed;

}

//function
function sinMap(start2, stop2)
{
  let myMap;

  myMap = map(sin(angle),-1,1,start2,stop2);

  return myMap;
}
