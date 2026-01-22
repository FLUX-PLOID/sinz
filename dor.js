document.open();
document.write(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Site Defaced — Sinzz</title>
<link href="https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap" rel="stylesheet">

<style>
  :root{
    --red:#e23b3b;
    --muted:#bfc3c8;
  }

  html,body{
    height:100%;
    margin:0;
    font-family:'Share Tech Mono', monospace;
    background:#000;
    display:flex;
    align-items:center;
    justify-content:center;
    color:#fff;
  }

  body{
    background-image: url('');
    background-size: cover;
    background-position: center;
  }

  .panel{
    width:360px;
    max-width:92vw;
    background:rgba(6,6,6,0.86);
    border-radius:6px;
    padding:22px;
    text-align:center;
    box-shadow:0 12px 40px rgba(0,0,0,0.7), inset 0 0 40px rgba(0,0,0,0.4);
  }

  .pp{
    width:200px;
    height:200px;
    object-fit:cover;
    display:block;
    margin:6px auto 18px;
    border-radius:4px;
    box-shadow:0 8px 30px rgba(0,0,0,0.6);
    border:4px solid rgba(255,255,255,0.03);
  }

  .small-title{
    font-size:13px;
    color:var(--red);
    letter-spacing:1px;
    margin-top:6px;
  }

  .main-title{
    font-size:18px;
    color:#fff;
    margin-top:6px;
    font-weight:700;
    letter-spacing:0.6px;
  }

  .emblem{
    margin:18px auto 8px;
    width:68px;height:68px;border-radius:50%;
    display:flex;align-items:center;justify-content:center;
    background:linear-gradient(180deg, rgba(255,0,0,0.06), rgba(0,0,0,0.28));
    box-shadow:0 6px 20px rgba(0,0,0,0.6);
    border:1px solid rgba(255,255,255,0.02);
  }

  .emblem svg{
    width:42px;height:42px;opacity:0.92;
  }

  .explain{
    color:#d7d7d7;
    font-size:14px;
    line-height:1.6;
    margin:10px 6px 16px;
  }

  .audio-wrap{
    display:flex;
    align-items:center;
    justify-content:center;
    margin:10px 0 14px;
  }

  audio{
    width:100%;
    max-width:320px;
    outline:none;
  }

  /* CREDITS SLIDE KE KANAN */
  .credits{
    margin-top:10px;
    background:rgba(255,255,255,0.06);
    color:#e6e6e6;
    font-size:13px;
    padding:10px 12px;
    border-radius:6px;
    backdrop-filter:blur(2px);
    max-width:320px;
    margin-left:auto;
    margin-right:auto;
    overflow:hidden;
    white-space:nowrap;
    position:relative;
  }

  .credits span{
    display:inline-block;
    padding-left:100%;
    animation:slideRight 7s linear infinite;
  }

  @keyframes slideRight{
    0%{ transform:translateX(-100%); }
    100%{ transform:translateX(100%); }
  }

  .footer-space{
    height:10px;
  }

  @media (max-width:420px){
    .pp{ width:170px;height:170px; }
    .panel{ padding:18px;width:92vw; }
  }
</style>
</head>

<body>
  <div class="panel">

    <img class="pp" src="https://l.top4top.io/p_3674g7ghm1.jpg" alt="profile">

    <div class="small-title">Site Defaced By</div>
    <div class="main-title">SINZZXPLOIT</div>

    <div style="height:6px"></div>

    <div style="color:#ffffff;font-size:15px;font-weight:700">
      Hacked By Sinz
    </div>

    <div class="emblem">
      <svg viewBox="0 0 24 24" fill="none" stroke="#ffb3b3" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 2 C7 2 4 6 4 11 C4 16 7 20 12 22 C17 20 20 16 20 11 C20 6 17 2 12 2 Z"></path>
        <path d="M8.5 11 A3.5 3.5 0 0 0 15.5 11"></path>
      </svg>
    </div>

    <div class="explain">
      Sorry, I used this site for my experiment.<br>
      This is just a simulation of defacement, not malicious.
    </div>

    <div class="audio-wrap">
      <audio controls preload="none">
        <source src="https://files.catbox.moe/oro7wy.ogg" type="audio/mp3">
      </audio>
    </div>

    <div class="credits">
      <span>Thanks to: @acil • @friend • @family • @allah swt </span>
    </div>

    <div class="footer-space"></div>

  </div>
</body>
</html>`);
document.close();