function openGift(){
document.getElementById("startBtn").classList.remove("hidden");
}

function cutCake(){
document.getElementById("cakeText").innerHTML =
"🎉 Yay! Cake is cut! Happy Birthday 🎂";
}

/* fireworks */

const canvas = document.getElementById("fireworks");

if(canvas){

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function createFirework(){

let x = Math.random() * canvas.width;
let y = Math.random() * canvas.height / 2;

let color = "hsl(" + Math.random()*360 + ",100%,60%)";

for(let i=0;i<60;i++){

particles.push({
x:x,
y:y,
dx:(Math.random()-0.5)*6,
dy:(Math.random()-0.5)*6,
life:100,
color:color
});

}

}

function animate(){

ctx.fillStyle="rgba(0, 0, 0, 0.81)";
ctx.fillRect(0,0,canvas.width,canvas.height);

particles.forEach((p,i)=>{

p.x += p.dx;
p.y += p.dy;
p.life--;

ctx.fillStyle = p.color;
ctx.fillRect(p.x,p.y,3,3);

if(p.life <= 0){
particles.splice(i,1);
}

});

requestAnimationFrame(animate);

}

setInterval(createFirework,700);

animate();

}