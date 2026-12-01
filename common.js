// 공통: 밤하늘·무등산 배경, 효과음(코드로 직접 만든 소리라 저작권·비용 없음), 도사 표정
(function(){
  // 도사 표정 12종
  window.FACE={smile:'img/smile.webp',laugh:'img/laugh.webp',think:'img/think.webp',wow:'img/wow.webp',cheer:'img/cheer.webp',warm:'img/warm.webp',warn:'img/warn.webp',fight:'img/fight.webp',play:'img/play.webp',meditate:'img/meditate.webp',comfort:'img/comfort.webp',bless:'img/bless.webp'};
  Object.values(FACE).forEach(function(s){var i=new Image();i.src=s});

  // 밤하늘 + 달 + 무등산 능선
  var sky=document.getElementById('sky');
  if(sky){
    var st='';for(var i=0;i<70;i++){var x=Math.random()*400,y=Math.random()*260,r=Math.random()*1.3+.3;st+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+r.toFixed(2)+'" fill="#fff" opacity="'+(Math.random()*.6+.2).toFixed(2)+'"><animate attributeName="opacity" values=".2;.9;.2" dur="'+(2+Math.random()*4).toFixed(1)+'s" repeatCount="indefinite"/></circle>'}
    sky.innerHTML='<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><radialGradient id="mg"><stop offset="0" stop-color="#fff8dc"/><stop offset=".55" stop-color="#ffe9a8"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs>'+st+
    '<circle cx="315" cy="95" r="70" fill="url(#mg)" opacity=".55"/><circle cx="315" cy="95" r="34" fill="#fff4cf"/>'+
    '<path d="M0 360 C40 330 70 300 110 310 S170 270 210 285 S270 250 300 268 S360 300 400 290 V500 H0Z" fill="#1d2c55"/>'+
    '<path d="M0 400 C50 370 90 360 130 372 C160 352 185 330 215 340 L232 326 L246 338 C280 330 320 360 400 350 V500 H0Z" fill="#15213f"/>'+
    '<path d="M0 450 C70 425 130 440 200 428 S320 440 400 425 V500 H0Z" fill="#0e1830"/></svg>';
  }

  // 효과음
  var ctx=null,on=true;
  try{on=localStorage.getItem('hr-snd')!=='off'}catch(e){}
  function ac(){if(!ctx){try{ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ctx&&ctx.state==='suspended')ctx.resume();return ctx}
  function tone(f,t0,dur,g,type){var c=ac();if(!c)return;var o=c.createOscillator(),v=c.createGain();o.type=type||'sine';o.frequency.value=f;v.gain.setValueAtTime(0,c.currentTime+t0);v.gain.linearRampToValueAtTime(g,c.currentTime+t0+.01);v.gain.exponentialRampToValueAtTime(.0001,c.currentTime+t0+dur);o.connect(v).connect(c.destination);o.start(c.currentTime+t0);o.stop(c.currentTime+t0+dur+.05);return o}
  function noise(t0,dur,g,f1,f2){var c=ac();if(!c)return;var n=c.sampleRate*dur,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;var s=c.createBufferSource();s.buffer=b;var bp=c.createBiquadFilter();bp.type='bandpass';bp.Q.value=1.2;bp.frequency.setValueAtTime(f1,c.currentTime+t0);bp.frequency.linearRampToValueAtTime(f2,c.currentTime+t0+dur);var v=c.createGain();v.gain.setValueAtTime(0,c.currentTime+t0);v.gain.linearRampToValueAtTime(g,c.currentTime+t0+dur*.3);v.gain.linearRampToValueAtTime(0,c.currentTime+t0+dur);s.connect(bp).connect(v).connect(c.destination);s.start(c.currentTime+t0)}
  var S={
    wind:function(){[1568,2093,2637,2349,1760].forEach(function(f,i){tone(f*(1+Math.random()*.01),i*.13+Math.random()*.05,2.2,.05)})},          // 풍경 딸랑
    moktak:function(t){t=t||0;var o=tone(620,t,.18,.35);if(o)o.frequency.exponentialRampToValueAtTime(420,ac().currentTime+t+.12);noise(t,.06,.15,1800,1200)}, // 목탁 똑
    brush:function(t){noise(t||0,.4,.12,600,2400)},                                                                                                // 붓 쓱
    pop:function(){tone(880,0,.12,.08,'triangle');tone(1320,.05,.12,.05,'triangle')},                                                              // 표정 뿅
    gong:function(){[110,220,331,442].forEach(function(f,i){tone(f,0,3.2-i*.5,.12/(i+1))})},                                                       // 징~
    dung:function(){tone(98,0,.6,.3,'triangle');tone(73,.18,.9,.3,'triangle')},                                                                     // 두둥
    sparkle:function(){[1760,2217,2637,3520].forEach(function(f,i){tone(f,i*.07,.5,.05)})}                                                          // 반짝
  };
  window.SFX=function(k,t){if(on&&S[k])S[k](t)};
  window.SFX.unlock=ac;
  var b=document.getElementById('snd');
  if(b){var draw=function(){b.textContent=on?'🔔':'🔕';b.setAttribute('aria-label',on?'효과음 끄기':'효과음 켜기')};draw();
    b.onclick=function(){on=!on;try{localStorage.setItem('hr-snd',on?'on':'off')}catch(e){}draw();if(on){ac();S.wind()}}}
})();
