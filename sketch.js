let particles  = [];
let maxParticles = 80;
let maxWidth, maxHeight;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  background(0);

  

  for (let i = 0; i < maxParticles; i++)
  {

    particles.push(new particle(random(0,width),random(0,height),random(1,30)));

  }

  maxWidth = 20;
  maxHeight = 60;
  

}

function draw() {

  push();
  for (let i = 0; i < maxParticles; i++)
{

  particles[i].display(0.01);
  particles[i].update(0.001);

}
  pop();
// 
  push();

  for(let i=0;i<15;i++){

    textSize(45);
    text('💿',maxWidth,maxHeight+50*i);

}
  pop();
//
  push();

  for(let i=0;i<30;i++){

    textSize(45);
    text('💿',20+50*i,760);

}
  pop();
//
  push();

  for(let i=0;i<30;i++){

    textSize(45);
    text('💿',maxWidth+50*i,maxHeight);

}
  pop();
// 
  push();

  for(let i=0;i<15;i++){

    textSize(45);
    text('💿',1370,60+50*i);

}
  pop();
  // 
  push();

  strokeWeight(5);

  stroke(255);
  line(80,80,1356,80);

  stroke(255);
  line(80,705,1356,705);

  stroke(255);
  line(80,80,80,705);

  stroke(255);
  line(1356,80,1356,705);

  pop();
  // 
  push();

  stroke(255);
  line(90,90,1345,90);

  stroke(255);
  line(90,695,1345,695);

  stroke(255);
  line(90,90,90,695);

  stroke(255);
  line(1345,90,1345,695);

  pop();

}
