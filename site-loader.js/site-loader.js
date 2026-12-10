(function(){
  var root=document.documentElement;
  var styles=document.createElement('style');
  styles.id='site-loader-styles';
  styles.textContent=
    '.site-loader{position:fixed;inset:0;z-index:10000;display:none;place-items:center;padding:20px;background:rgba(7,6,12,.94);backdrop-filter:blur(8px);opacity:1;transition:opacity .32s ease}' +
    'html.site-loader-active .site-loader{display:grid}' +
    '.site-loader.is-done{opacity:0;pointer-events:none}' +
    '.site-loader-card{width:min(330px,calc(100vw - 36px));padding:24px 22px 18px;border:1px solid #a963ff70;background:linear-gradient(145deg,#171220,#0b0910);box-shadow:0 0 42px #9f58ff2b;text-align:center}' +
    '.site-loader-brand{display:flex;align-items:center;justify-content:center;gap:10px;color:#f5f2fb;font:700 13px "Space Grotesk",sans-serif;letter-spacing:.1em}' +
    '.site-loader-brand b{font-weight:400;color:#aaa5b3}' +
    '.site-loader-mark{display:grid;place-items:center;width:30px;height:30px;background:linear-gradient(135deg,#d469ff,#7135dc);color:white;font-size:12px;letter-spacing:0}' +
    '.site-loader-label{margin:20px 0 14px;color:#cfc7d8;font:600 10px "Space Grotesk",sans-serif;letter-spacing:.15em}' +
    '.site-loader-label .bg-translation{display:block;margin-top:6px;color:#aaa0b5;font:400 11px "DM Sans",sans-serif;letter-spacing:0}' +
    '.site-loader-track{height:6px;overflow:hidden;border:1px solid #3b3048;background:#100d16}' +
    '.site-loader-fill{display:block;width:1%;height:100%;background:linear-gradient(90deg,#8c45ee,#d16dff);box-shadow:0 0 14px #b15fff;transition:width .09s linear}' +
    '.site-loader-percent{margin-top:11px;color:#efe2ff;font:700 18px "Space Grotesk",sans-serif;font-variant-numeric:tabular-nums}' +
    '@media(prefers-reduced-motion:reduce){.site-loader,.site-loader-fill{transition:none!important}}';
  document.head.appendChild(styles);
  var loader=document.createElement('div');
  loader.className='site-loader';
  loader.id='site-loader';
  loader.setAttribute('role','status');
  loader.setAttribute('aria-live','polite');
  loader.innerHTML='<div class="site-loader-card"><div class="site-loader-brand"><span class="site-loader-mark">VX</span><span>VYREXEL <b>GAMING</b></span></div><p class="site-loader-label">LOADING YOUR NEXT LEVEL<span class="bg-translation">(Зареждане на сайта)</span></p><div class="site-loader-track" id="site-loader-track" role="progressbar" aria-label="Page loading" aria-valuemin="1" aria-valuemax="100" aria-valuenow="1"><span class="site-loader-fill" id="site-loader-fill"></span></div><div class="site-loader-percent"><span id="site-loader-value">1</span>%</div></div>';
  root.classList.add('site-loader-active');
  document.body.insertBefore(loader,document.body.firstChild);
  var fill=loader.querySelector('#site-loader-fill');
  var value=loader.querySelector('#site-loader-value');
  var track=loader.querySelector('#site-loader-track');
  var started=performance.now();
  var progress=1;
  var finished=false;
  function paint(){var shown=Math.floor(progress);fill.style.width=shown+'%';value.textContent=String(shown);track.setAttribute('aria-valuenow',String(shown));}
  paint();
  var ticker=window.setInterval(function(){if(progress<90){progress=Math.min(90,progress+Math.max(1,Math.ceil((90-progress)*.055)));paint();}},65);
  function finish(){if(finished)return;finished=true;window.clearInterval(ticker);var wait=Math.max(0,620-(performance.now()-started));window.setTimeout(function(){function complete(){progress=Math.min(100,progress+1);paint();if(progress>=100){window.setTimeout(function(){loader.classList.add('is-done');window.setTimeout(function(){root.classList.remove('site-loader-active');loader.remove();},360);},220);}else window.requestAnimationFrame(complete);}window.requestAnimationFrame(complete);},wait);}
  if(document.readyState==='complete')finish();else window.addEventListener('load',finish,{once:true});
  window.setTimeout(finish,12000);
})();
