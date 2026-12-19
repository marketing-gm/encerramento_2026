/* Sons da apresentação (teste 18/12/2026).
   - Tudo opcional: se o navegador bloquear ou faltar arquivo, o deck segue mudo.
   - O áudio destrava no 1º clique/tecla do apresentador (regra dos navegadores).
   - Tecla M liga/desliga todo o som.
   - Gatilhos lidos do próprio deck (window.__deck): tempo da cena atual e os contadores na tela.
     Só dispara andando para frente; voltar ou pular (#N) não toca nada.
   Ajuste de volume: VOL abaixo. */
(function(){
'use strict';
var VOL = { geral:.9, cultura:1, contadora:.6, moedas:.55, caixa:.85, impacto:.9, subida:.5, cliques:.16, pop:.25, festa:1 };
var SONS = {
  prato:  'kit/som/prato-invertido.wav',
  impacto:'kit/som/impacto.wav',
  caixa:  'kit/som/caixa-registradora.wav',
  grito:  'kit/som/crianca-grita.wav',
  /* máquina contadora de cédulas real (efeito livre do YouTube), cortada em loop sem emenda */
  cont:   'kit/som/contadora.wav',
  /* moedas caindo no pote (biblioteca vidIQ): junto com o ka-ching */
  m1:'kit/som/moedas-pote.wav'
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

/* o: {ini: segundo do arquivo onde começa, dur: quanto toca (com fade no fim), fade: duração do fade,
      rate: velocidade/altura, fim: true = final natural (volume em curva + altura caindo + abafando)} */
function arquivo(k,vol,quando,o){
  if(!AC||!ligado) return null; o=o||{};
  var b=BUF[k]; if(!b) return null;
  var fd=o.dur?Math.min(o.fade||Math.min(.3,o.dur*.35),o.dur):0;
  if(typeof b==='string'){ try{
    /* fallback <audio> (file://): nunca corta seco — desce o volume até 0 e só então pausa */
    var el=new Audio(b), v0=Math.min(1,vol*VOL.geral), r0=o.rate||1; el.volume=v0;
    if(o.rate||o.fim){ el.preservesPitch=false; el.mozPreservesPitch=false; el.webkitPreservesPitch=false; el.playbackRate=r0; }
    if(o.ini) el.currentTime=o.ini; el.play().catch(function(){});
    if(o.dur) setTimeout(function(){
      var t0=performance.now(), iv=setInterval(function(){
        var p=Math.min(1,(performance.now()-t0)/(fd*1000));
        el.volume=Math.max(0,v0*(o.fim?Math.pow(1-p,2.2):1-p));
        if(o.fim) try{ el.playbackRate=r0*(1-.1*p); }catch(e){}
        if(p>=1){ clearInterval(iv); el.pause(); }
      },30);
    },(o.dur-fd)*1000); }catch(e){} return null; }
  var t=Math.max(quando||0,AC.currentTime), s=AC.createBufferSource(), g=AC.createGain(); s.buffer=b; g.gain.setValueAtTime(vol,t);
  var r0=o.rate||1; if(o.rate) s.playbackRate.value=o.rate;
  if(o.fim && o.dur){
    /* final natural: volume em curva exponencial, altura cai ~10% e um passa-baixa vai fechando */
    var lp=AC.createBiquadFilter(), tf=t+o.dur-fd; lp.type='lowpass'; lp.Q.value=.5;
    lp.frequency.setValueAtTime(18000,t); lp.frequency.setValueAtTime(18000,tf); lp.frequency.exponentialRampToValueAtTime(1500,t+o.dur);
    s.playbackRate.setValueAtTime(r0,tf); s.playbackRate.linearRampToValueAtTime(r0*.9,t+o.dur);
    g.gain.setValueAtTime(vol,tf); g.gain.setTargetAtTime(0,tf,fd/4.5);
    s.connect(lp); lp.connect(g); g.connect(MASTER); s.start(t,o.ini||0); s.stop(t+o.dur+.08); return {s:s,g:g};
  }
  if(o.dur){ g.gain.setValueAtTime(vol,t+o.dur-fd); g.gain.linearRampToValueAtTime(0,t+o.dur); }
  s.connect(g); g.connect(MASTER); s.start(t,o.ini||0,o.dur?o.dur+.02:undefined); return {s:s,g:g};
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
function culturaGrave(){ if(!CULT) return; var t=AC.currentTime, g=CULT.out.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value,t); g.linearRampToValueAtTime(.2*VOL.cultura,t+1.4); }
/* slide anterior à cultura: o grave já entra, bem baixo (quase só se sente) */
function culturaBaixo(){ if(!AC||!ligado) return; reg('cultura-baixo'); if(!CULT) culturaInicio(); var t=AC.currentTime, g=CULT.out.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value,t); g.linearRampToValueAtTime(.045*VOL.cultura,t+2.5); }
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

/* ---------- 2 · máquina contadora de cédulas: "trrrrr" das notas passando, acelera conforme o total sobe ---------- */
var CONT=null, flick=null, ultP=0, ultChamada=0;
function flickBuf(){ /* uma nota passando: estalo curto de papel */
  var n=Math.round(AC.sampleRate*.03), b=AC.createBuffer(1,n,AC.sampleRate), d=b.getChannelData(0);
  for(var i=0;i<n;i++){ var x=i/n; d[i]=(Math.random()*2-1)*Math.exp(-x*9)*(i<AC.sampleRate*.0008?i/(AC.sampleRate*.0008):1); }
  return b;
}
function contadoraInicio(){
  if(!AC||!ligado||CONT) return;
  var b=BUF.cont;
  if(b && typeof b!=='string'){ /* gravação real em loop; acelera um pouco conforme o total sobe */
    var t0=AC.currentTime, o=AC.createGain(), s=AC.createBufferSource(); s.buffer=b; s.loop=true; s.playbackRate.value=.82;
    o.gain.setValueAtTime(0,t0); o.gain.linearRampToValueAtTime(VOL.contadora*.25,t0+.9); s.connect(o); o.connect(MASTER); s.start(t0,Math.random()*b.duration*.5);
    /* riser: ruído filtrado que sobe de tom e de volume até a chegada */
    var n=AC.sampleRate*2, rb=AC.createBuffer(1,n,AC.sampleRate), rd=rb.getChannelData(0); for(var i=0;i<n;i++) rd[i]=Math.random()*2-1;
    var rs=AC.createBufferSource(), rf=AC.createBiquadFilter(), rg=AC.createGain(); rs.buffer=rb; rs.loop=true;
    rf.type='bandpass'; rf.Q.value=1.4; rf.frequency.value=500; rg.gain.value=0; rs.connect(rf); rf.connect(rg); rg.connect(MASTER); rs.start(t0);
    CONT={out:o,src:s,rs:rs,rf:rf,rg:rg,t0:t0,timer:setInterval(agenda,25),n:0,real:true}; reg('contadora'); return;
  }
  if(!flick) flick=flickBuf();
  var out=AC.createGain(); out.gain.value=0; out.connect(MASTER);
  var hp=AC.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=900; hp.connect(out);
  var bp=AC.createBiquadFilter(); bp.type='peaking'; bp.frequency.value=3200; bp.gain.value=7; bp.Q.value=.9; bp.connect(hp);
  /* motor da máquina: zumbido grave discreto */
  var mot=AC.createOscillator(), mg=AC.createGain(), mlp=AC.createBiquadFilter(); mot.type='sawtooth'; mot.frequency.value=92;
  mlp.type='lowpass'; mlp.frequency.value=380; mg.gain.value=.05; mot.connect(mlp); mlp.connect(mg); mg.connect(out); mot.start();
  var t=AC.currentTime; out.gain.setValueAtTime(0,t); out.gain.linearRampToValueAtTime(VOL.contadora,t+.12);
  CONT={out:out,bp:bp,mot:mot,prox:t+.02,timer:setInterval(agenda,25),n:0}; reg('contadora');
}
function agenda(){ /* agenda as notas ~100 ms à frente no relógio do áudio: ritmo firme de máquina */
  if(!CONT) return; var agora=AC.currentTime;
  if(performance.now()-ultChamada>260) return contadoraFim();          /* o número parou de subir */
  if(CONT.real){
    var p=ultP, k=Math.min(1,(agora-CONT.t0)/.9);                   /* k: o fade de entrada não é atropelado */
    CONT.src.playbackRate.setTargetAtTime(.82+.5*p,agora,.12);
    CONT.out.gain.setTargetAtTime(VOL.contadora*(.25+.75*p)*k,agora,.12);
    CONT.rf.frequency.setTargetAtTime(500+5500*p*p,agora,.12);
    CONT.rg.gain.setTargetAtTime(VOL.subida*p*p*p,agora,.12);
    return;
  }
  var hz=17+ultP*19;                                                   /* 17 → 36 notas por segundo */
  CONT.mot.frequency.setTargetAtTime(92+ultP*40,agora,.2);
  while(CONT.prox<agora+.1){
    var s=AC.createBufferSource(), g=AC.createGain(); s.buffer=flick; s.playbackRate.value=.9+Math.random()*.25;
    g.gain.value=.55+Math.random()*.45; s.connect(g); g.connect(CONT.bp); s.start(Math.max(CONT.prox,agora));
    CONT.prox+=1/hz*(.96+Math.random()*.08); CONT.n++;
  }
}
function contadoraFim(){
  if(!CONT) return; var c=CONT, t=AC.currentTime; CONT=null; clearInterval(c.timer); reg('notas:'+c.n);
  var fd=c.real?.35:.08;
  c.out.gain.cancelScheduledValues(t); c.out.gain.setValueAtTime(c.out.gain.value,t); c.out.gain.linearRampToValueAtTime(0,t+fd);
  if(c.rg){ c.rg.gain.cancelScheduledValues(t); c.rg.gain.setValueAtTime(c.rg.gain.value,t); c.rg.gain.linearRampToValueAtTime(0,t+.12); }
  setTimeout(function(){ try{ (c.src||c.mot).stop(); if(c.rs) c.rs.stop(); c.out.disconnect(); if(c.rg) c.rg.disconnect(); }catch(e){} },(fd+.1)*1000);
}
var travaCont=0;
function moeda(p){ if(!AC||!ligado||performance.now()-travaCont<2500) return; ultP=p; ultChamada=performance.now(); contadoraInicio(); }
/* o "ka-CHING": o sino do arquivo está em ~0,70 s; começa adiantado para o sino cair no instante em que o total para */
function kaching(){ travaCont=performance.now(); arquivo('caixa',VOL.caixa,0,{ini:.38,dur:2.2}); arquivo('m1',VOL.moedas,AC?AC.currentTime+.32:0); }
function chegada(){ travaCont=performance.now(); contadoraFim(); arquivo('impacto',VOL.impacto); }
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
var DECK=null, cenaAtual=null, tAnt=0, kCult=-1, preCult=false;
var CUES={
  'cap-cultura':[
    [.01, function(){ if(!CULT) culturaInicio(); culturaGrave(); }],   /* clicou para prosseguir: o grave que já estava baixo sobe */
    [2.65,function(){ culturaSobe(2.65,5.6); }],
    [6.47,function(){ arquivo('prato',.8*VOL.cultura); }],   /* termina junto com o flash de EXCELENTES */
    [8.38,braaam],
    [10.0,silencio]                                          /* escurece: silêncio total */
  ],
  'colegio':[
    [2.66,function(){ arquivo('grito',1*VOL.festa,0,{dur:2.9,fade:1.3,fim:true}); }]   /* crianças gritando de alegria; final natural: volume some, tom cai e abafa (sem corte) */
  ]
};
function tick(){
  if(!DECK) return;
  var B=DECK.beats[DECK.cur]; if(!B) return; var sc=DECK.scenes[B.s]; if(!sc) return;
  var id=sc.el.id, t=sc.tl.time();
  /* pré-cultura: no último passo antes da cultura o grave começa baixinho; saiu para outro lugar, some */
  if(kCult<0){ for(var q=0;q<DECK.beats.length;q++){ if(DECK.scenes[DECK.beats[q].s].el.id==='cap-cultura'){ kCult=q; break; } } }
  if(DECK.cur===kCult-1){ if(!preCult && AC && ligado){ preCult=true; culturaBaixo(); } }
  else if(preCult){ preCult=false; if(id!=='cap-cultura') culturaFim(false); }
  if(id!==cenaAtual){
    if(cenaAtual==='cap-cultura'){ culturaFim(true); silencio(); }
    cenaAtual=id; tAnt=(t<.05)?-1:t; return;              /* entrou pulando no meio: não dispara o que ficou para trás */
  }
  if(id==='faturamento' && t>tAnt){ var fi=+window.__fatIni, ff=+window.__fatFim;
    if(ff>fi && t>=fi && t<ff-.04){ if(LOG[LOG.length-1]!=='moeda') reg('moeda'); moeda((t-fi)/(ff-fi)); } }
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
  var D=window.DADOS||{}, fatTotal=+(D.faturamento&&D.faturamento.total)||0, fim=+window.__fatFim;
  if(fim>.4) CUES.faturamento=[
    [Math.max(.05,fim-1.93),function(){ arquivo('prato',.55*VOL.cultura); }],      /* prato invertido sobe e termina na batida */
    [fim-.32,function(){ reg('caixa'); kaching(); }],                               /* o sino do ka-ching cai na batida */
    [fim,function(){ reg('chegada'); chegada(); }]
  ];
  gsap.ticker.add(tick);
  var vt=+((window.__redesViews||{}).total)||0, popou=false;
  observar('#so-views','redes',function(v){
    if(vt && v>=vt){ popou=true; } else { popou=false; reg('clique'); clique(); }
  });
  addEventListener('keydown',function(e){
    if(e.altKey||e.ctrlKey||e.metaKey||(e.key!=='m'&&e.key!=='M')) return;
    ligado=!ligado; if(MASTER) MASTER.gain.value=ligado?VOL.geral:0; if(!ligado){ culturaFim(true); silencio(); contadoraFim(); }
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
