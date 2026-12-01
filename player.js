let canvas;
let ctx;
let canvaswidth = 1400;
let canvasheigth = 1000;
let keys = [];
let player;

document.addEventListener('DOMContentLoaded', setupcanvas);

function setupcanvas(){
  canvas = document.getElementById('my-canvas');
  ctx = canvas.getContext('2d');
  canvas.width = canvaswidth;
  canvas.heighy = canvasheigth;
  ctx.fillStyle = 'black';
  ctx.fillRect(0,0,canvas.width, canvas.heigth);
  document.body.addEventListener("keydown", function(e) {
    keys[e.keycode] = true;
  })
  document.body.addEventListener("keyup", function(e){
    keys[e.keycode] = false;
  })
  Render();
}

class ship{
  constructor(){
    this.visible = true;
    this.x = canvaswidth / 2;
    this.y = canvasheigth/2 ;
    this.movingfoward = false;
    this.speed = 0.1;
    this.velX= 0;
    this.velY = 0;
    this.rotationSpeed = 0.01;
    this.radius = 15;
    this.angle = 0;
    this.strokeColor = 'white';
    this.noseX = canvaswidth / 2+15;
    this.noseX = canvasheigth/ 2;
  }

    Update(){
    let radians = this.angle /Math.PI *180;
    if(this.movingfoward){
      this.velX += Math.cos(radians) * this.speed;
      this.velY += Math.sin(radians) * this.speed;
    }
    if(this.x < this.radius){
      this.x = canvaswidth;
    }
    if(this.x > canvaswidth){
      this.x = this.radius;
    }
    if (this.y < this.radius){
      this.y = canvas.height;
    }
    if(this.y > canvas.heigth){
      this.y = this.radius;
    }
    this.velX *= 0.98;
    this.velY *= 0.98;

    this.x -= this.velX;
    this.y -= this.velY;
  }

  Rotate(direction){
    this.angle += this.rotationSpeed * direction;
  }

  Draw(){
    ctx.strokeStyle = this.strokeColor;
    ctx.beginPath();
    let vertAngle = (Math.PI * 2) / 3;
    let radians =this.angle / Math.PI *180;
    this.noseX = this.x - this.radius * Math.cos(radians);
    this.noseY = this.y - this.radius * Math.sin(radians);
    for(let i=0; i < 3; i++){
      ctx.lineTo(this.x - this.radius * Math.cos(vertAngle * i + radians), this.y - this.radius * Math.sin(vertAngle * i + radians));
    }
    ctx.closePath();
    ctx.stroke();
  }
}
player = new ship();

class bullet {
  constructor(angle) {
    this.visible = true;
    this.x = ship.noseX; 
    this.y = ship.noseY;
    this.angle = angle;
    this.height = 4;
    this.width = 4;
    this.speed = 5;
    this.velX= 0;
    this.velY= 0;
  }

  Update(){
    var radians = this.angle / Math.PI * 180;
    this.x -= Math.cos(radians)* this.speed;
    this.y -= Math.sin(radians)* this.speed;
  }

  Draw(){
    ctx.fillStyle = 'white';
    ctx.fillRect(this.x, this.y, this.width, this.height);
  }
}

function Render(){
  player.movingfoward = (keys[87]);
  if(keys[68]){
    player.rotate(1);
  }
  if(keys[65]){
    player.rotate(-1);
  }
  ctx.clearRect(0,0, canvaswidth, canvasheigth);
  player.Update();
  player.Draw();
  requestAnimationFrame(Render);
}