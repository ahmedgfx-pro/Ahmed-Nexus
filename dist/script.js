<script>

particlesJS("particles-js",{

particles:{

number:{
value:250,
density:{
enable:true,
value_area:900
}
},

color:{
value:"#ffffff"
},

shape:{
type:"circle"
},

opacity:{
value:.5
},

size:{
value:3
},

line_linked:{
enable:true,
distance:170,
color:"#4da6ff",
opacity:.35,
width:1
},

move:{
enable:true,
speed:2,
direction:"none",
out_mode:"bounce"
}

},

interactivity:{

events:{

onhover:{
enable:true,
mode:"grab"
},

onclick:{
enable:true,
mode:"push"
}

},

modes:{

grab:{
distance:250,
line_linked:{
opacity:1
}
},

push:{
particles_nb:6
}

}

}

});

</script>
const svg = document.getElementById("connections");
const cards = document.querySelectorAll(".card");

function drawConnections(){

svg.innerHTML="";

for(let i=0;i<cards.length-1;i++){

const a = cards[i].getBoundingClientRect();
const b = cards[i+1].getBoundingClientRect();

const line=document.createElementNS(
"http://www.w3.org/2000/svg",
"line"
);

line.setAttribute("x1",a.left+a.width/2);
line.setAttribute("y1",a.top+a.height/2);

line.setAttribute("x2",b.left+b.width/2);
line.setAttribute("y2",b.top+b.height/2);

line.setAttribute("stroke","#5ec8ff");
line.setAttribute("stroke-width","2");

svg.appendChild(line);

}

requestAnimationFrame(drawConnections);

}

drawConnections();
const canvas=document.getElementById("network");

const ctx=canvas.getContext("2d");

function resize(){

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

}

resize();

window.addEventListener("resize",resize);

const nodes=[];

for(let i=0;i<40;i++){

nodes.push({

x:Math.random()*canvas.width,

y:Math.random()*canvas.height,

vx:(Math.random()-.5)*0.4,

vy:(Math.random()-.5)*0.4,

r:3+Math.random()*2

});

}

function animateNetwork(){

ctx.clearRect(0,0,canvas.width,canvas.height);

for(let i=0;i<nodes.length;i++){

let a=nodes[i];

a.x+=a.vx;

a.y+=a.vy;

if(a.x<0||a.x>canvas.width)a.vx*=-1;

if(a.y<0||a.y>canvas.height)a.vy*=-1;

ctx.beginPath();

ctx.arc(a.x,a.y,a.r,0,Math.PI*2);

ctx.fillStyle="#6bc8ff";

ctx.shadowBlur=20;

ctx.shadowColor="#6bc8ff";

ctx.fill();

for(let j=i+1;j<nodes.length;j++){

let b=nodes[j];

let dx=a.x-b.x;

let dy=a.y-b.y;

let dist=Math.sqrt(dx*dx+dy*dy);

if(dist<180){

ctx.beginPath();

ctx.moveTo(a.x,a.y);

let cx=(a.x+b.x)/2+(Math.random()*20-10);

let cy=(a.y+b.y)/2+(Math.random()*20-10);

ctx.quadraticCurveTo(

cx,

cy,

b.x,

b.y

);

ctx.strokeStyle="rgba(90,190,255,"+(1-dist/180)+")";

ctx.lineWidth=1.5;

ctx.stroke();

}
}

}

requestAnimationFrame(animateNetwork);

}

animateNetwork();
const canvas=document.getElementById("network");

const ctx=canvas.getContext("2d");

function resize(){

canvas.width=window.innerWidth;

canvas.height=window.innerHeight;

}

resize();

window.addEventListener("resize",resize);

const nodes=[];

for(let i=0;i<40;i++){

nodes.push({

x:Math.random()*canvas.width,

y:Math.random()*canvas.height,

vx:(Math.random()-.5)*0.4,

vy:(Math.random()-.5)*0.4,

r:3+Math.random()*2

});

}

function animateNetwork(){

ctx.clearRect(0,0,canvas.width,canvas.height);

for(let i=0;i<nodes.length;i++){

let a=nodes[i];

a.x+=a.vx;

a.y+=a.vy;

if(a.x<0||a.x>canvas.width)a.vx*=-1;

if(a.y<0||a.y>canvas.height)a.vy*=-1;

ctx.beginPath();

ctx.arc(a.x,a.y,a.r,0,Math.PI*2);

ctx.fillStyle="#6bc8ff";

ctx.shadowBlur=20;

ctx.shadowColor="#6bc8ff";

ctx.fill();

for(let j=i+1;j<nodes.length;j++){

let b=nodes[j];

let dx=a.x-b.x;

let dy=a.y-b.y;

let dist=Math.sqrt(dx*dx+dy*dy);

if(dist<180){

ctx.beginPath();

ctx.moveTo(a.x,a.y);

let cx=(a.x+b.x)/2+(Math.random()*20-10);

let cy=(a.y+b.y)/2+(Math.random()*20-10);

ctx.quadraticCurveTo(

cx,

cy,

b.x,

b.y

);

ctx.strokeStyle="rgba(90,190,255,"+(1-dist/180)+")";

ctx.lineWidth=1.5;

ctx.stroke();

}
}

}

requestAnimationFrame(animateNetwork);

}

animateNetwork();
// Smooth rainbow transition

hue += 0.002;

if(hue > colors.length-1){
    hue = 0;
}

const c1 = new THREE.Color(colors[Math.floor(hue)]);
const c2 = new THREE.Color(colors[(Math.floor(hue)+1)%colors.length]);

const blend = hue % 1;

c1.lerp(c2, blend);

// Globe
globe.material.emissive.copy(c1);
globe.material.color.copy(c1);

// Main light
light.color.copy(c1);

// Wireframe
wire.material.color.copy(c1);

// Rings
scene.children.forEach(obj=>{
    if(obj.geometry instanceof THREE.TorusGeometry){
        obj.material.color.copy(c1);
    }
});