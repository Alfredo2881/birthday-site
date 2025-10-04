const unlockPassword = 'love2026';
const releaseDate = new Date('2025-11-25T00:00:00');

function checkAccess() {
  const now = new Date();
  const passwordInput = document.getElementById('password-input').value;
  const message = document.getElementById('password-message');
  const videoSection = document.getElementById('video-section');

  if(now < releaseDate) {
    const daysLeft = Math.ceil((releaseDate - now)/(1000*60*60*24));
    message.innerText = `⏳ Patience! Only ${daysLeft} day(s) left until your birthday.`;
    return;
  }

  if(passwordInput === unlockPassword) {
    document.getElementById('password-section').style.display = 'none';
    videoSection.style.display = 'block';
    startConfetti();
  } else {
    message.innerText = "❌ Incorrect password!";
  }
}

// Confetti animation
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let confetti = [];
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function random(min,max){ return Math.random()*(max-min)+min; }

function createConfetti(){
  for(let i=0;i<150;i++){
    confetti.push({
      x: random(0,canvas.width),
      y: random(0,canvas.height),
      r: random(5,15),
      d: random(1,3),
      color:`hsl(${Math.floor(random(0,360))},100%,50%)`,
      tilt: random(-10,10)
    });
  }
}

function drawConfetti(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  confetti.forEach(p=>{
    ctx.beginPath();
    ctx.lineWidth = p.r/2;
    ctx.strokeStyle = p.color;
    ctx.moveTo(p.x + p.tilt + p.r/4, p.y);
    ctx.lineTo(p.x + p.tilt, p.y + p.r);
    ctx.stroke();
  });
  updateConfetti();
}

function updateConfetti(){
  confetti.forEach(p=>{
    p.y += p.d;
    if(p.y > canvas.height){
      p.y = 0;
      p.x = random(0,canvas.width);
    }
  });
  requestAnimationFrame(drawConfetti);
}

function startConfetti(){
  createConfetti();
  drawConfetti();
}

window.addEventListener('resize', ()=>{
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});