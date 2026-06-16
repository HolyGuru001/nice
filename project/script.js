// ===== CURSOR GLOW =====
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});

// ===== 3D CARD TILT =====
const card = document.getElementById("card");

document.addEventListener("mousemove",(e)=>{
    let x = (window.innerWidth/2 - e.clientX)/25;
    let y = (window.innerHeight/2 - e.clientY)/25;

    card.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});

// ===== STAR CANVAS ENGINE =====
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

for(let i=0;i<200;i++){
    stars.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        r:Math.random()*2
    });
}

function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="white";

    stars.forEach(s=>{
        ctx.beginPath();
        ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
        ctx.fill();

        s.y += 0.5;

        if(s.y > canvas.height){
            s.y = 0;
            s.x = Math.random()*canvas.width;
        }
    });

    requestAnimationFrame(animate);
}

animate();

// ===== CLICK EXPLOSION =====
document.addEventListener("click",(e)=>{
    for(let i=0;i<8;i++){
        let p = document.createElement("div");
        p.style.position="absolute";
        p.style.width="6px";
        p.style.height="6px";
        p.style.background="#a78bfa";
        p.style.borderRadius="50%";
        p.style.left=e.clientX+"px";
        p.style.top=e.clientY+"px";
        p.style.pointerEvents="none";

        document.body.appendChild(p);

        let angle = Math.random()*Math.PI*2;
        let speed = Math.random()*80;

        let x = Math.cos(angle)*speed;
        let y = Math.sin(angle)*speed;

        let frame = 0;

        function move(){
            frame++;
            p.style.transform = `translate(${x*frame/10}px,${y*frame/10}px)`;
            p.style.opacity = 1 - frame/20;

            if(frame < 20){
                requestAnimationFrame(move);
            } else {
                p.remove();
            }
        }

        move();
    }
});