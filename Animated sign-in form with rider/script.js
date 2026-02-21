// Stars
  const starsEl = document.getElementById('stars');
  for (let i = 0; i < 90; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const sz = Math.random() * 2 + 0.5;
    s.style.cssText = `width:${sz}px;height:${sz}px;top:${Math.random()*70}%;left:${Math.random()*100}%;animation-delay:${Math.random()*3}s;animation-duration:${2+Math.random()*3}s`;
    starsEl.appendChild(s);
  }

  // Buildings
  const bEl = document.getElementById('buildings');
  const bData = [65,140,50,110,85,240,55,170,95,300,60,160,75,220,45,130,100,280,70,190,80,250,50,150,90,310,60,180,70,200,55,160,85,270,65,210,40,120,75,230];
  for (let i = 0; i < bData.length; i += 2) {
    const b = document.createElement('div');
    b.className = 'building';
    const d = Math.floor(Math.random()*8 + 7);
    b.style.cssText = `width:${bData[i]}px;height:${bData[i+1]}px;background:rgb(${d},${d+5},${d+16});margin-right:${Math.random()*4}px`;
    bEl.appendChild(b);
  }

  // Rider — precise edge-to-edge using requestAnimationFrame
  const riderEl = document.getElementById('rider');
  const RIDER_W = 170;   // px width of SVG
  const DURATION = 7000; // ms for one full crossing

  let startTime = null;

  function tick(ts) {
    if (!startTime) startTime = ts;
    const elapsed = ts - startTime;
    const vw = window.innerWidth;

    // From -RIDER_W (fully off left) to vw (fully off right)
    const total = vw + RIDER_W;
    const x = -RIDER_W + (elapsed / DURATION) * total;

    riderEl.style.transform = `translateX(${x}px)`;

    if (elapsed >= DURATION) {
      startTime = null; // restart
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);

  // Sign in feedback
  function handleSignIn(e) {
    e.preventDefault();
    const btn = document.getElementById('signInBtn');
    btn.textContent = '✓ Signed in!';
    btn.style.background = 'linear-gradient(135deg,#166534,#22c55e)';
    btn.style.boxShadow = '0 8px 28px rgba(34,197,94,.4)';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Sign In';
      btn.style.background = '';
      btn.style.boxShadow = '';
      btn.disabled = false;
      e.target.reset();
    }, 2500);
  }