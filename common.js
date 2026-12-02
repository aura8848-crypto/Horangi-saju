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

  // ===== 신비로운 국악풍 BGM (코드로 직접 연주: 저작권·비용 없음) =====
  // 낮게 깔리는 울림 + 바람 소리 + 가야금 같은 퉁김(계면조 D·F·G·A·C) + 메아리 + 가끔 은은한 징
  var bg=null;
  function bgmStart(){
    var c=ac();if(!c||bg)return;
    var out=c.createGain();out.gain.value=0;out.connect(c.destination);
    out.gain.linearRampToValueAtTime(.55,c.currentTime+4);
    // 메아리
    var dl=c.createDelay(2),fb=c.createGain(),dlf=c.createBiquadFilter();dl.delayTime.value=.62;fb.gain.value=.48;dlf.type='lowpass';dlf.frequency.value=1300;
    dl.connect(dlf).connect(fb).connect(dl);dlf.connect(out);
    var nodes=[];
    // 낮은 울림(드론): D2·A2·D3, 천천히 숨 쉬듯
    [[73.42,.065],[73.9,.03],[110,.032],[146.83,.014]].forEach(function(f,i){
      var o=c.createOscillator(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();
      o.type=i?'sine':'triangle';o.frequency.value=f[0];g.gain.value=f[1];
      l.frequency.value=.025+i*.012;lg.gain.value=f[1]*.6;l.connect(lg).connect(g.gain);
      o.connect(g).connect(out);o.start();l.start();nodes.push(o,l);
    });
    // 바람 소리
    var n=c.sampleRate*3,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(var i=0;i<n;i++)d[i]=Math.random()*2-1;
    var ws=c.createBufferSource();ws.buffer=b;ws.loop=true;var wf=c.createBiquadFilter();wf.type='bandpass';wf.Q.value=.7;wf.frequency.value=500;
    var wl=c.createOscillator(),wlg=c.createGain();wl.frequency.value=.07;wlg.gain.value=300;wl.connect(wlg).connect(wf.frequency);
    var wg=c.createGain();wg.gain.value=.014;ws.connect(wf).connect(wg).connect(out);ws.start();wl.start();nodes.push(ws,wl);
    // 가야금 퉁김
    var SC=[146.83,174.61,196,220,261.63,293.66,349.23,392,440],last=4;
    function pluck(f,t,v){
      var o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();
      o.type='triangle';o2.type='sine';o.frequency.setValueAtTime(f*1.012,t);o.frequency.exponentialRampToValueAtTime(f,t+.08);o2.frequency.value=f*2;
      // 농현(떨림)
      var vb=c.createOscillator(),vg=c.createGain();vb.frequency.value=5.5;vg.gain.setValueAtTime(0,t);vg.gain.linearRampToValueAtTime(f*.012,t+.6);vb.connect(vg);vg.connect(o.frequency);
      lp.type='lowpass';lp.frequency.setValueAtTime(3200,t);lp.frequency.exponentialRampToValueAtTime(700,t+1.5);
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+4.5);
      var g2=c.createGain();g2.gain.value=.25;o2.connect(g2).connect(g);
      o.connect(g);g.connect(lp);lp.connect(out);lp.connect(dl);
      o.start(t);o2.start(t);vb.start(t);o.stop(t+4.6);o2.stop(t+4.6);vb.stop(t+4.6);
    }
    // 싱잉볼: 명상할 때 울리는 그릇 소리 (맥놀이로 웅웅 길게)
    function bowl(t){
      var base=[220,233.08,196][Math.floor(Math.random()*3)];
      [[1,.05],[1.006,.04],[2.71,.018],[5.4,.006]].forEach(function(h){
        var o=c.createOscillator(),g=c.createGain();o.frequency.value=base*h[0];
        g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(h[1],t+.04);g.gain.exponentialRampToValueAtTime(.0001,t+9);
        o.connect(g);g.connect(out);g.connect(dl);o.start(t);o.stop(t+9.1);
      });
    }
    function phrase(){
      if(!bg)return;var t=c.currentTime+.05,k=1+Math.floor(Math.random()*3);
      for(var i=0;i<k;i++){last=Math.max(0,Math.min(SC.length-1,last+[-2,-1,-1,1,1,2][Math.floor(Math.random()*6)]));pluck(SC[last],t,.07+Math.random()*.04);t+=.7+Math.random()*.9}
      if(Math.random()<.35)bowl(t+1.2);if(Math.random()<.12){[110,220,331].forEach(function(f,j){var o=c.createOscillator(),g=c.createGain();o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05/(j+1),t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+5);o.connect(g).connect(out);o.start(t);o.stop(t+5.1)})}
      bg.timer=setTimeout(phrase,(t-c.currentTime)*1000+3200+Math.random()*3800);
    }
    bg={out:out,nodes:nodes};bg.timer=setTimeout(phrase,1200);
  }
  function bgmStop(){
    if(!bg||!ctx)return;var b0=bg;bg=null;clearTimeout(b0.timer);
    b0.out.gain.cancelScheduledValues(ctx.currentTime);b0.out.gain.setValueAtTime(b0.out.gain.value,ctx.currentTime);b0.out.gain.linearRampToValueAtTime(0,ctx.currentTime+1);
    setTimeout(function(){b0.nodes.forEach(function(x){try{x.stop()}catch(e){}});b0.out.disconnect()},1200);
  }
  window.BGM={start:function(){if(on)bgmStart()},stop:bgmStop};
  // 첫 터치 때 자동으로 시작 (브라우저가 소리를 막지 않도록)
  document.addEventListener('pointerdown',function f(){document.removeEventListener('pointerdown',f);if(on)bgmStart()},{once:true});
  window.SFX=function(k,t){if(on&&S[k])S[k](t)};
  window.SFX.unlock=ac;
  var b=document.getElementById('snd');
  if(b){var draw=function(){b.textContent=on?'🔔':'🔕';b.setAttribute('aria-label',on?'효과음 끄기':'효과음 켜기')};draw();
    b.onclick=function(){on=!on;try{localStorage.setItem('hr-snd',on?'on':'off')}catch(e){}draw();if(on){ac();S.wind();bgmStart()}else bgmStop()}}
})();
