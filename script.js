const canvas = document.getElementById('swirlCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let centerX = canvas.width / 2;
let centerY = canvas.height / 2;
const particles = [];
let hueOffset = 0;
for(i=0;i<400;i++){
  // Add particle initialization code here
  particles.push({
    angle: Math.random() * 2 * Math.PI,
    radius: Math.random() * 400 + 50,
    speed: Math.random() * 0.02 + 0.01
  });
}

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  centerX = canvas.width / 2;
  centerY = canvas.height / 2;
});

function animate() {
  // Create trails by not fully clearing
  ctx.fillStyle = 'rgba(0,0,0,0.05)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  hueOffset += 1;
  
  // Draw black hole
  ctx.fillStyle = 'black';
  ctx.beginPath();
  ctx.arc(centerX, centerY, 30, 0, Math.PI * 2);
  ctx.fill();
  
  particles.forEach(particle => {
    const x = centerX + particle.radius * Math.cos(particle.angle);
    const y = centerY + particle.radius * Math.sin(particle.angle);
    
    const hue = ((particle.angle / (2 * Math.PI)) * 360 + (particle.radius / 500) * 360 + hueOffset) % 360;
    ctx.shadowColor = 'black';
    ctx.shadowBlur = 2;
    ctx.fillStyle = `hsl(${hue}, 100%, 50%)`;
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
    
    particle.angle += particle.speed;
    particle.radius -= 0.5;
    
    if (particle.radius < 10) {
      particle.radius = 400 + 100;
      particle.angle = Math.random() * 2 * Math.PI;
    }
  });
  
  ctx.fillStyle = "#b7e7f6ee";
  ctx.font = "10px Arial";
  ctx.textAlign = "center";
  ctx.shadowColor = "white";
  ctx.shadowBlur = 10;
  ctx.fillText("Done By Kuda", centerX, centerY);
  
  requestAnimationFrame(animate);
}

animate();