/* Sons da apresentação (teste 18/12/2026).
   - Tudo opcional: se o navegador bloquear ou faltar arquivo, o deck segue mudo.
   - O áudio destrava no 1º clique/tecla do apresentador (regra dos navegadores).
   - Tecla M liga/desliga todo o som.
   - Gatilhos lidos do próprio deck (window.__deck): tempo da cena atual e os contadores na tela.
     Só dispara andando para frente; voltar ou pular (#N) não toca nada.
   Ajuste de volume: VOL abaixo. */
(function(){
'use strict';
var VOL = { geral:.9, cultura:1, moedas:.16, caixa:.7, cliques:.07, pop:.25, festa:1 };
var SONS = {
  prato:  'kit/som/prato-invertido.wav',
  impacto:'kit/som/impacto.wav',
  caixa:  'kit/som/caixa-registradora.wav',
  uau:    'kit/som/criancas-uau.wav',
  festa:  'kit/som/grupo-comemora.wav'
};

var LOG=window.__somLog=[]; function reg(x){ LOG.push(x); if(LOG.length>200) LOG.shift(); }
var AC=null, MASTER=null, BUF={}, ligado=true, VERB=null;
function ctx(){
  if(AC) return AC;
  var C=window.AudioContext||window.webkitAudioContext; if(!C) return null;
  AC=new C(); MASTER=AC.createGain(); MASTER.gain.value=VOL.geral; MASTER.connect(AC.destination);
  /* reverb simples (ruído decaindo) para dar tamanho ao boom */
  var len=AC.sampleRate*2.6, ir=AC.createBuffer(2,len,AC.sampleRate);
  for(var c=0;c<2;c++){ var d=ir.getChannelData(c); for(var i=0;i<len;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6); }
  VERB=AC.createConvolver(); VERB.buffer=ir; VERB.connect(MASTER);
  Object.keys(SONS).forEach(function(k){
    fetch(SONS[k]).then(function(r){ if(!r.ok) throw 0; return r.arrayBuffer(); })
      .then(function(a){ return new Promise(function(ok,ko){ AC.decodeAudioData(a,ok,ko); }); })
      .then(function(b){ BUF[k]=b; }).catch(function(){ BUF[k]=SONS[k]; /* file:// : cai para <audio> */ });
  });
  return AC;
}
function destravar(){ var a=ctx(); if(a && a.state==='suspended') a.resume(); }
['keydown','mousedown','touchstart'].forEach(function(ev){ addEventListener(ev,destravar,{capture:true,passive:true}); });

function arquivo(k,vol,quando){
  if(!AC||!ligado) return null;
  var b=BUF[k]; if(!b) return null;
  if(typeof b==='string'){ try{ var el=new Audio(b); el.volume=Math.min(1,vol*VOL.geral); el.play().catch(function(){}); }catch(e){} return null; }
  var s=AC.createBufferSource(), g=AC.createGain(); s.buffer=b; g.gain.value=vol;
  s.connect(g); g.connect(MASTER); s.start(quando||AC.currentTime); return {s:s,g:g};
}

/* ---------- 1 · Cultura: grave contínuo que sobe -> prato invertido -> BRAAAM de trailer -> corte seco ---------- */
var CULT=null;
function culturaInicio(){
  if(!AC||!ligado) return; culturaFim(true);
  var t=AC.currentTime, out=AC.createGain(); out.gain.value=0; out.connect(MASTER);
  var lp=AC.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=180; lp.Q.value=4; lp.connect(out);
  var osc=[55,55.4,82.4,110].map(function(f,i){
    var o=AC.createOscillator(); o.type=i<2?'sawtooth':'triangle'; o.frequency.value=f; o.connect(lp); o.start(t); return o; });
  /* ruído que sobe (riser) */
  var nb=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate), nd=nb.getChannelData(0); for(var i=0;i<nd.length;i++) nd[i]=Math.random()*2-1;
  var ns=AC.createBufferSource(); ns.buffer=nb; ns.loop=true;
  var bp=AC.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=300; bp.Q.value=1.2;
  var ng=AC.createGain(); ng.gain.value=0; ns.connect(bp); bp.connect(ng); ng.connect(out); ns.start(t);
  CULT={out:out,lp:lp,osc:osc,ns:ns,ng:ng,bp:bp};
}
function culturaSobe(t0,dur){
  if(!CULT) return; var t=AC.currentTime;
  CULT.out.gain.cancelScheduledValues(t); CULT.out.gain.setValueAtTime(CULT.out.gain.value,t);
  CULT.out.gain.linearRampToValueAtTime(.42*VOL.cultura,t+dur);
  CULT.lp.frequency.setValueAtTime(CULT.lp.frequency.value,t); CULT.lp.frequency.exponentialRampToValueAtTime(1600,t+dur);
  CULT.osc.forEach(function(o){ o.detune.setValueAtTime(o.detune.value,t); o.detune.linearRampToValueAtTime(300,t+dur); });
  CULT.ng.gain.setValueAtTime(0,t); CULT.ng.gain.linearRampToValueAtTime(.5,t+dur);
  CULT.bp.frequency.setValueAtTime(300,t); CULT.bp.frequency.exponentialRampToValueAtTime(5000,t+dur);
}
function culturaGrave(){ if(!CULT) return; var t=AC.currentTime; CULT.out.gain.setValueAtTime(0,t); CULT.out.gain.linearRampToValueAtTime(.16*VOL.cultura,t+1.6); }
function culturaFim(seco){
  if(!CULT||!AC) return; var c=CULT, t=AC.currentTime; CULT=null;
  c.out.gain.cancelScheduledValues(t); c.out.gain.setValueAtTime(c.out.gain.value,t); c.out.gain.linearRampToValueAtTime(0,t+(seco?.03:.4));
  setTimeout(function(){ try{ c.osc.forEach(function(o){o.stop();}); c.ns.stop(); c.out.disconnect(); }catch(e){} },600);
}
var BOOM=null;
function braaam(){
  if(!AC||!ligado) return;
  culturaFim(true);                                   /* o riser corta exatamente no impacto */
  var t=AC.currentTime, out=AC.createGain(), dry=AC.createGain(), wet=AC.createGain();
  out.gain.setValueAtTime(0,t); out.gain.linearRampToValueAtTime(.95*VOL.cultura,t+.025);
  out.gain.setTargetAtTime(.55*VOL.cultura,t+.3,.5);
  out.connect(dry); out.connect(wet); dry.gain.value=1; wet.gain.value=.55; dry.connect(MASTER); wet.connect(VERB);
  /* metais graves: serras desafinadas com filtro que "abre" e fecha (o BRAAAM) */
  var sh=AC.createWaveShaper(), cv=new Float32Array(1024); for(var i=0;i<1024;i++){ var x=i/512-1; cv[i]=Math.tanh(2.4*x); } sh.curve=cv;
  var lp=AC.createBiquadFilter(); lp.type='lowpass'; lp.Q.value=6;
  lp.frequency.setValueAtTime(140,t); lp.frequency.exponentialRampToValueAtTime(2600,t+.09); lp.frequency.exponentialRampToValueAtTime(520,t+1.4);
  lp.connect(sh); sh.connect(out);
  var oscs=[];
  [[49,-14],[49,9],[49,23],[98,-7],[98,12],[73.4,-5],[73.4,6],[146.8,0]].forEach(function(p){
    var o=AC.createOscillator(), g=AC.createGain(); o.type='sawtooth'; o.frequency.value=p[0]; o.detune.value=p[1];
    g.gain.value=p[0]<60?.26:.15; o.connect(g); g.connect(lp); o.start(t); oscs.push(o); });
  /* sub que despenca */
  var sub=AC.createOscillator(), sg=AC.createGain(); sub.type='sine';
  sub.frequency.setValueAtTime(62,t); sub.frequency.exponentialRampToValueAtTime(31,t+1.6);
  sg.gain.setValueAtTime(.9,t); sg.gain.setTargetAtTime(0,t+.5,.6); sub.connect(sg); sg.connect(out); sub.start(t); oscs.push(sub);
  BOOM={out:out,wet:wet,oscs:oscs};
  arquivo('impacto',.9*VOL.cultura);
}
function silencio(){            /* corte seco: some tudo, inclusive a cauda do reverb */
  if(!BOOM||!AC) return; var b=BOOM, t=AC.currentTime; BOOM=null;
  b.out.gain.cancelScheduledValues(t); b.out.gain.setValueAtTime(b.out.gain.value,t); b.out.gain.linearRampToValueAtTime(0,t+.04);
  b.wet.gain.setValueAtTime(b.wet.gain.value,t); b.wet.gain.linearRampToValueAtTime(0,t+.04);
  setTimeout(function(){ try{ b.oscs.forEach(function(o){o.stop();}); }catch(e){} },200);
  try{ VERB.disconnect(); VERB.connect(MASTER); }catch(e){}
}

/* ---------- 2 · moedas (altura sobe com o contador) ---------- */
var ultMoeda=0;
function moeda(p){
  if(!AC||!ligado) return; var agora=performance.now(); if(agora-ultMoeda<55) return; ultMoeda=agora;
  var t=AC.currentTime, f=1500*(1+p*1.3)*(0.96+Math.random()*.08);
  [1,2.76,5.4].forEach(function(m,i){
    var o=AC.createOscillator(), g=AC.createGain(); o.type='sine'; o.frequency.value=f*m;
    g.gain.setValueAtTime(VOL.moedas*(i?.35/i:1),t); g.gain.exponentialRampToValueAtTime(.0001,t+.09+(i?0:.08));
    o.connect(g); g.connect(MASTER); o.start(t); o.stop(t+.2); });
}
/* ---------- 3 · cliques abafados + pop ---------- */
var ultClique=0, ruido=null;
function clique(){
  if(!AC||!ligado) return; var agora=performance.now(); if(agora-ultClique<28+Math.random()*50) return; ultClique=agora;
  if(!ruido){ ruido=AC.createBuffer(1,AC.sampleRate*.02,AC.sampleRate); var d=ruido.getChannelData(0); for(var i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,6); }
  var s=AC.createBufferSource(), bp=AC.createBiquadFilter(), g=AC.createGain();
  s.buffer=ruido; bp.type='bandpass'; bp.frequency.value=1800+Math.random()*1400; bp.Q.value=2.5;
  g.gain.value=VOL.cliques*(.6+Math.random()*.6); s.connect(bp); bp.connect(g); g.connect(MASTER); s.start();
}
function pop(){
  if(!AC||!ligado) return; var t=AC.currentTime, o=AC.createOscillator(), g=AC.createGain();
  o.type='sine'; o.frequency.setValueAtTime(520,t); o.frequency.exponentialRampToValueAtTime(1250,t+.07);
  g.gain.setValueAtTime(VOL.pop,t); g.gain.exponentialRampToValueAtTime(.0001,t+.22); o.connect(g); g.connect(MASTER); o.start(t); o.stop(t+.25);
}

/* ---------- gatilhos ---------- */
function num(txt){ var s=String(txt||'').replace(/[^\d,.-]/g,''); if(!s) return NaN; s=s.replace(/\./g,'').replace(',','.'); return parseFloat(s); }
var DECK=null, cenaAtual=null, tAnt=0;
var CUES={
  'cap-cultura':[
    [.2,  function(){ culturaInicio(); culturaGrave(); }],
    [2.65,function(){ culturaSobe(2.65,5.6); }],
    [6.47,function(){ arquivo('prato',.8*VOL.cultura); }],   /* termina junto com o flash de EXCELENTES */
    [8.38,braaam],
    [10.0,silencio]                                          /* escurece: silêncio total */
  ],
  'colegio':[
    [2.66,function(){ arquivo('uau',1*VOL.festa); arquivo('festa',.7*VOL.festa, AC?AC.currentTime+.05:0); pop(); }]
  ]
};
function tick(){
  if(!DECK) return;
  var B=DECK.beats[DECK.cur]; if(!B) return; var sc=DECK.scenes[B.s]; if(!sc) return;
  var id=sc.el.id, t=sc.tl.time();
  if(id!==cenaAtual){
    if(cenaAtual==='cap-cultura'){ culturaFim(true); silencio(); }
    cenaAtual=id; tAnt=(t<.05)?-1:t; return;              /* entrou pulando no meio: não dispara o que ficou para trás */
  }
  if(t>tAnt && CUES[id]) CUES[id].forEach(function(c){ if(tAnt<c[0] && t>=c[0]){ reg(id+"@"+c[0]); try{ c[1](); }catch(e){} } });
  if(t<tAnt && id==='cap-cultura'){ culturaFim(true); silencio(); }  /* voltou: cala */
  tAnt=t;
}
/* contadores: observa o texto mudando na tela, só quando está subindo e a cena é a atual */
function observar(sel,cena,fn){
  var el=document.querySelector(sel); if(!el) return; var ant=NaN;
  new MutationObserver(function(){
    var v=num(el.textContent); if(cenaAtual!==cena||isNaN(v)){ ant=v; return; }
    if(!isNaN(ant) && v>ant) fn(v,ant); ant=v;
  }).observe(el,{childList:true,characterData:true,subtree:true});
}
function iniciar(){
  DECK=window.__deck; if(!DECK||!window.gsap){ return setTimeout(iniciar,300); }
  gsap.ticker.add(tick);
  var D=window.DADOS||{}, fatTotal=+(D.faturamento&&D.faturamento.total)||0, deu=false;
  observar('#fat-ex','faturamento',function(v){
    if(!fatTotal) return; var p=Math.min(1,v/fatTotal);
    if(p>=.9995){ if(!deu){ deu=true; reg('caixa'); arquivo('caixa',VOL.caixa); } } else { deu=false; reg('moeda'); moeda(p); }
  });
  var vt=+((window.__redesViews||{}).total)||0, popou=false;
  observar('#so-views','redes',function(v){
    if(vt && v>=vt){ if(!popou){ popou=true; reg('pop'); pop(); } } else { popou=false; reg('clique'); clique(); }
  });
  addEventListener('keydown',function(e){
    if(e.altKey||e.ctrlKey||e.metaKey||(e.key!=='m'&&e.key!=='M')) return;
    ligado=!ligado; if(MASTER) MASTER.gain.value=ligado?VOL.geral:0; if(!ligado){ culturaFim(true); silencio(); }
    aviso(ligado?'Som ligado':'Som desligado');
  });
}
function aviso(txt){
  var a=document.getElementById('som-aviso');
  if(!a){ a=document.createElement('div'); a.id='som-aviso';
    a.style.cssText='position:fixed;left:50%;bottom:4vh;transform:translateX(-50%);z-index:99;padding:.5em 1.1em;border:1px solid rgba(229,160,0,.5);border-radius:99px;background:rgba(0,0,0,.75);color:#f2c867;font:600 15px/1.2 system-ui,sans-serif;letter-spacing:.04em;pointer-events:none;transition:opacity .4s';
    document.body.appendChild(a); }
  a.textContent=txt; a.style.opacity=1; clearTimeout(a._t); a._t=setTimeout(function(){ a.style.opacity=0; },1300);
}
iniciar();
})();
