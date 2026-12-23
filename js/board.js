/* ==========================================================
   Portfolio set pieces. Styles: css/board.css. Needs js/brain.js first.
   1. The compounding board: [data-board] is a card row; the board is added above it,
      with a switch between the two. Card copy comes from SYSTEMS in js/brain.js.
   2. Sketch to shipped: a slider inside the opened note, for names listed in SKETCH.
   3. The red pen: one line from the hero to the last heading, drawn as you scroll.
   Without this script the page still shows the card row.
   ========================================================== */
(function(){
  'use strict';
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(tag,cls,html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; }

  /* where each note is pinned on wide screens: left %, top px, tilt */
  var PINS=[[2,34,-1.6],[27,62,1.3],[52,30,-.9],[76,66,1.7],[3,292,1.4],[27.5,322,-1.5],[52,288,1],[75.5,326,-1.2]];
  var ORDER=['Locust Walk','Roo','Edstruments','Learning By Design','Cloudforce','TrustVet','Mindset CoPilot','ReachAll AI'];
  /* which builds share which part */
  var BLOCKS=[
    ['Guardrails and approval',['Locust Walk','Roo','Edstruments','Learning By Design'],'half of our builds ship with limits, approvals or governed access'],
    ['MCP connections',['Locust Walk','Edstruments','Cloudforce'],'three builds plug into live tools the same way'],
    ['A shared brain',['Locust Walk','Learning By Design'],'we run our own firm on the idea we ship'],
    ['Runs on a schedule',['Roo','Learning By Design'],'work that gets done without a prompt'],
    ['Products and prototyping',['Cloudforce','TrustVet','Mindset CoPilot','ReachAll AI'],'the other half are products, or the lab where teams invent them']
  ];

  /* ---------------- sketch to shipped ---------------- */
  function box(x,y,w,h,f,t,s){ return '<rect data-f="'+f+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10"/><text x="'+(x+w/2)+'" y="'+(y+h/2+6)+'" text-anchor="middle" font-size="'+(s||17)+'">'+t+'</text>'; }
  function line(d){ return '<path d="M'+d+'"/>'; }
  var SKETCH={
    'Roo':{
      caps:['Discovery: which ad decisions are rules, and which need judgment?','Guardrails: hard spend caps, publishing limits, approval routing and a full action log.','Shipped: 500+ ads to Facebook and Instagram, and the marketing team owns it.'],
      start:'Campaign brief', agent:'Ads agent', rails:['Spend caps','Action log'], gate:'Approval', out:['Facebook','Instagram']},
    'Edstruments':{
      caps:['Discovery: how do we find the right finance contact in each school district?','Guardrails: every lead is verified, every campaign loads paused, and a person launches it.','Shipped: 1,500+ validated leads, about 1,000 emails a week, and the first deal in progress.'],
      start:'Find contacts', agent:'GTM agent', rails:['Verify each lead','Loads paused'], gate:'Person launches', out:['Campaign live']}
  };
  /* left to right on wide screens, top to bottom on phones */
  function drawing(k,tall){
    var two=k.out.length>1, sand='#F2EADA', gold='#FAD392', sky='#D8E6EE', pink='#F6C9B8';
    if(tall) return {vb:'0 0 420 460',
      base:line('210 70 L210 110')+(two?line('210 190 L105 390')+line('210 190 L315 390'):line('210 190 L210 390'))+box(110,12,200,58,sand,k.start,19)+box(110,110,200,80,gold,k.agent,25)
        +(two?box(10,390,190,58,sky,k.out[0],19)+box(220,390,190,58,sky,k.out[1],19):box(110,390,200,58,sky,k.out[0],19)),
      rails:line('150 190 L95 222')+line('270 190 L325 222')+box(6,222,178,46,pink,k.rails[0],18)+box(236,222,178,46,pink,k.rails[1],18)+box(120,304,180,46,pink,k.gate,18)};
    return {vb:'0 0 900 320',
      base:line('190 160 L260 160')+(two?line('450 160 L700 90')+line('450 160 L700 230'):line('450 160 L700 160'))+box(20,120,170,80,sand,k.start)+box(260,110,190,100,gold,k.agent,23)
        +(two?box(700,50,180,80,sky,k.out[0])+box(700,190,180,80,sky,k.out[1]):box(700,110,180,100,sky,k.out[0],19)),
      rails:line('355 70 L355 110')+line('355 210 L355 250')+box(260,26,190,44,pink,k.rails[0])+box(490,138,160,44,pink,k.gate)+box(260,250,190,44,pink,k.rails[1])};
  }
  function sketch(name){
    var k=SKETCH[name], g=drawing(k,innerWidth<=720), w=el('div','sk');
    w.innerHTML='<svg viewBox="'+g.vb+'" role="img" aria-label="Drawing of the '+name+' system">'
      +'<defs><filter id="sk-wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="8"/><feDisplacementMap in="SourceGraphic" scale="22" xChannelSelector="R" yChannelSelector="G"/></filter></defs>'
      +'<g class="all">'+g.base+'<g class="rails">'+g.rails+'</g></g></svg>'
      +'<input type="range" min="0" max="100" value="0" aria-label="From sketch to shipped"><div class="ends" aria-hidden="true"><span>discovery</span><span>guardrails</span><span>shipped</span></div>'
      +'<p class="cap" aria-live="polite"></p><p class="fine">Drag to watch it take shape. The drawing is an illustration, not a client screen.</p>';
    var r=w.querySelector('input'), all=w.querySelector('.all'), disp=w.querySelector('feDisplacementMap'), cap=w.querySelector('.cap'), last=-1;
    w.querySelectorAll('.all path').forEach(function(p){ p.setAttribute('style','stroke:#C0573C;stroke-width:3;fill:none'); });
    function upd(){
      var v=r.value/100, s=v<.34?0:v<.8?1:2;
      disp.setAttribute('scale',22*(1-v));
      if(v>.97) all.removeAttribute('filter'); else all.setAttribute('filter','url(#sk-wob)');
      w.querySelector('.rails').style.opacity=Math.max(0,Math.min(1,(v-.25)/.25));
      w.querySelectorAll('rect').forEach(function(b){ b.setAttribute('style','stroke:#1E3A5F;stroke-width:2.4;fill:color-mix(in srgb,'+b.getAttribute('data-f')+' '+Math.round(Math.max(0,(v-.3)/.7)*100)+'%,#FFFDF8)'); });
      w.querySelectorAll('text').forEach(function(t){ t.setAttribute('style','fill:#081828;font-weight:600;font-family:'+(v<.6?"Caveat,cursive":"'Space Grotesk',sans-serif")); });
      if(s!==last){ last=s; cap.textContent=k.caps[s]; }
    }
    r.addEventListener('input',function(){ w.touched=true; upd(); });
    upd();
    /* a short nudge shows that the drawing moves */
    w.play=function(){
      if(still) return; var t0=0;
      requestAnimationFrame(function f(t){ if(w.touched||!w.isConnected) return; t0=t0||t; var q=Math.min(1,(t-t0)/1500); r.value=42*(1-Math.pow(1-q,3)); upd(); if(q<1) requestAnimationFrame(f); });
    };
    return w;
  }

  /* ---------------- the board ---------------- */
  function mountBoard(row){
    var by={}; window.LBDsystems.forEach(function(c){ by[c.name]=c; });
    var cards=ORDER.map(function(n){ return by[n]; }).filter(Boolean);
    var view=el('div','bd-view','<div class="pf-tabs" role="group" aria-label="Choose a view"><button type="button" data-v="board">The board</button><button type="button" data-v="cards">The cards</button></div><p class="bd-hint">what do our builds have in common? pick a part &darr;</p>');
    var pane=el('div'), blocks=el('div','pf-tabs bd-blocks'), bd=el('div','bd'), say=el('p','bd-say');
    blocks.setAttribute('role','group'); blocks.setAttribute('aria-label','Shared parts'); say.setAttribute('aria-live','polite');
    bd.innerHTML='<svg aria-hidden="true"></svg>';
    pane.append(blocks,bd,say); row.before(view,pane);
    var svg=bd.querySelector('svg'), cur=null, open=el('dialog','bd-open'); document.body.append(open);
    open.addEventListener('click',function(e){ if(e.target===open) open.close(); });

    function wide(){ return innerWidth>720; }
    function show(c){
      open.innerHTML='<div><button type="button" class="x">Close</button><h3>'+c.name+'</h3><div class="big">'+c.big+'</div><p class="lbl">'+c.lbl+'</p><p class="txt">'+c.p+'</p></div>';
      open.setAttribute('aria-label',c.name);
      open.querySelector('.x').addEventListener('click',function(){ open.close(); });
      var s=SKETCH[c.name]&&sketch(c.name); if(s) open.firstChild.append(s);
      open.showModal(); if(s) s.play();
    }
    var notes=cards.map(function(c,i){
      var n=el('div','bd-note','<strong><img src="/assets/logos/'+c.logo+'" alt="">'+(c.sq?c.name:'')+'</strong><b>'+c.big+'</b><span class="l">'+c.lbl+'</span><em>'+(SKETCH[c.name]?'open the sketch &rarr;':'read more &rarr;')+'</em>');
      n.tabIndex=0; n.setAttribute('role','button'); n.setAttribute('aria-label',c.name+': open'); n.style.setProperty('--r',PINS[i][2]+'deg');
      var img=n.querySelector('img'); img.draggable=false; img.addEventListener('error',function(){ img.replaceWith(c.sq?'':c.name); });
      var d=null;
      n.addEventListener('pointerdown',function(e){ if(e.button) return; d={x:e.clientX,y:e.clientY,l:n.offsetLeft,t:n.offsetTop,moved:false,can:wide()&&e.pointerType!=='touch'}; if(d.can) n.setPointerCapture(e.pointerId); });
      n.addEventListener('pointermove',function(e){
        if(!d||!d.can) return; var dx=e.clientX-d.x, dy=e.clientY-d.y;
        if(!d.moved&&Math.abs(dx)+Math.abs(dy)<6) return;
        d.moved=true; n.classList.add('drag'); put(n,d.l+dx,d.t+dy); string(false);
      });
      function end(){ n.classList.remove('drag'); }
      n.addEventListener('pointerup',end); n.addEventListener('pointercancel',function(){ end(); d=null; });
      n.addEventListener('click',function(){ var m=d&&d.moved; d=null; if(!m) show(c); });
      n.addEventListener('keydown',function(e){
        if(e.key==='Enter'||e.key===' '){ e.preventDefault(); show(c); return; }
        var k={ArrowLeft:[-14,0],ArrowRight:[14,0],ArrowUp:[0,-14],ArrowDown:[0,14]}[e.key];
        if(k&&wide()){ e.preventDefault(); put(n,n.offsetLeft+k[0],n.offsetTop+k[1]); string(false); }
      });
      n.name=c.name; bd.append(n); return n;
    });
    function put(n,x,y){ n.style.left=Math.max(6,Math.min(bd.clientWidth-n.offsetWidth-6,x))+'px'; n.style.top=Math.max(12,Math.min(bd.clientHeight-n.offsetHeight-8,y))+'px'; }
    function lay(){
      notes.forEach(function(n,i){ if(wide()) put(n,PINS[i][0]/100*bd.clientWidth,PINS[i][1]); else n.style.left=n.style.top=''; });
      string(false);
    }
    function string(anim){
      if(!cur){ svg.innerHTML=''; return; }
      var p=notes.filter(function(n){ return n.classList.contains('hit'); }).map(function(n){ return [n.offsetLeft+n.offsetWidth/2,n.offsetTop+1]; });
      svg.innerHTML=p.slice(1).map(function(b,i){ var a=p[i];
        return '<path pathLength="1" style="'+(anim&&!still?'animation-delay:'+i*.35+'s':'animation:none;stroke-dashoffset:0')+'" d="M'+a+' Q'+(a[0]+b[0])/2+' '+(Math.max(a[1],b[1])+(wide()?22:34))+' '+b+'"/>'; }).join('');
    }
    function pick(b){
      cur=b; bd.classList.add('sel');
      notes.forEach(function(n){ n.classList.toggle('hit',b[1].indexOf(n.name)>-1); });
      blocks.querySelectorAll('button').forEach(function(x,i){ var on=BLOCKS[i]===b; x.classList.toggle('on',on); x.setAttribute('aria-pressed',on); });
      say.textContent='← '+b[1].length+' of '+notes.length+': '+b[2]; string(true);
    }
    BLOCKS.forEach(function(b){ var x=el('button','',b[0]); x.type='button'; x.addEventListener('click',function(){ pick(b); }); blocks.append(x); });
    function setView(v){
      pane.hidden=v!=='board'; row.hidden=v==='board'; view.querySelector('.bd-hint').hidden=v!=='board';
      view.querySelectorAll('button').forEach(function(x){ var on=x.dataset.v===v; x.classList.toggle('on',on); x.setAttribute('aria-pressed',on); });
      if(v==='board') lay();
    }
    view.querySelectorAll('button').forEach(function(x){ x.addEventListener('click',function(){ setView(x.dataset.v); }); });
    setView('board'); pick(BLOCKS[0]);
    var lastW=0; new ResizeObserver(function(){ if(bd.clientWidth&&bd.clientWidth!==lastW){ lastW=bd.clientWidth; lay(); } }).observe(bd);
    /* the string draws when the board comes into view */
    var io=new IntersectionObserver(function(es){ if(es[0].isIntersecting){ io.disconnect(); string(true); } },{threshold:.35}); io.observe(bd);
    bd.querySelectorAll('img').forEach(function(m){ if(!m.complete) m.addEventListener('load',lay,{once:true}); });
  }

  /* ---------------- the red pen ---------------- */
  function redPen(){
    var main=document.querySelector('main'), from=document.querySelector('[data-pen-start]'), to=document.querySelector('[data-pen-end]');
    if(!main||!from||!to) return;
    document.documentElement.classList.add('pen-on');
    var seen=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('seen'); seen.unobserve(e.target); } }); },{threshold:.3});
    document.querySelectorAll('.lproof,.sheet,.wall-top').forEach(function(x){ seen.observe(x); });
    var NS='http://www.w3.org/2000/svg', svg=document.createElementNS(NS,'svg'), path=document.createElementNS(NS,'path');
    svg.id='redpen'; svg.setAttribute('aria-hidden','true'); svg.append(path); main.append(svg);
    var len=0, reach=[], raf=0, N=500;

    function build(){
      var m=main.getBoundingClientRect(), W=m.width, H=main.offsetHeight;
      function box(e){ var r=e.getBoundingClientRect(); return {l:r.left-m.left,r:r.right-m.left,t:r.top-m.top,b:r.bottom-m.top}; }
      var wr=main.querySelector('.wrap'), cs=getComputedStyle(wr), wb=box(wr), L=wb.l+parseFloat(cs.paddingLeft), R=wb.r-parseFloat(cs.paddingRight);
      var gl=L/2, gr=W-gl, wob=Math.min(9,L*.12), a=box(from), z=box(to), P=[];
      function add(x,y){ P.push([x,y]); }
      function down(x,y0,y1){ var n=Math.max(1,Math.round((y1-y0)/240)); for(var i=0;i<=n;i++) add(x+(i%2?wob:-wob),y0+(y1-y0)*i/n); }
      function sec(id){ return box(document.getElementById(id)); }
      function curl(h){ /* a loop in the empty space beside a heading */
        if(R-h.r<230) return; var x=(h.r+R)/2+20, y=(h.t+h.b)/2, k=Math.min(46,(h.b-h.t)*.24);
        add(x+k*1.7,y-k*1.1); add(x,y-k); add(x-k,y); add(x,y+k); add(x+k,y); add(x+k*.2,y-k*.9); add(x-k*1.5,y+k*.5); add(x-k*.6,y+k*2); add(x+k*2,y+k*1.9);
      }
      function head(id){ return box(document.querySelector('#'+id+' .sec-head')); }
      var f=box(document.querySelector('.feature')), b=sec('builds'), l=sec('learning'), t=sec('training'), c=sec('contact');
      /* underline the hero word, then drop to the right margin */
      add(a.l,a.b+1); add((a.l+a.r)/2,a.b-3); add(a.r+4,a.b);
      add(Math.min(a.r+34,gr),a.b+34);
      var gap=f.t-6; add(Math.min(a.r+20,gr-20),gap-30); add((a.r+gr)/2,gap-8);
      down(gr,f.t+30,b.t-30); curl(head('builds')); down(gr,head('builds').b+30,b.b-70);
      add((gl+gr)/2,b.b-34);
      down(gl,l.t+20,l.b-50);
      add((gl+gr)/2,l.b-26);
      down(gr,t.t+24,head('training').t); curl(head('training')); down(gr,head('training').b+30,c.t+10);
      if(L<40) add(gr,z.b-14); /* phones: stay clear of the heading */
      add(z.r+(gr-z.r)*.45,z.b+4); add(z.r+2,z.b+3); add((z.l+z.r)/2,z.b-1); add(z.l,z.b+4);
      var d='M'+P[0];
      for(var i=0;i<P.length-1;i++){ var p0=P[i-1]||P[i], p1=P[i], p2=P[i+1], p3=P[i+2]||p2;
        d+=' C'+[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6,p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6,p2[0],p2[1]].map(function(v){ return v.toFixed(1); }).join(' '); }
      svg.setAttribute('width',W); svg.setAttribute('height',H); path.setAttribute('d',d);
      len=path.getTotalLength(); path.style.strokeDasharray=len+' '+len;
      reach=[]; var top=0; for(var j=0;j<=N;j++){ top=Math.max(top,path.getPointAtLength(len*j/N).y); reach.push(top); }
      draw();
    }
    function draw(){
      raf=0; if(still){ path.style.strokeDashoffset=0; return; }
      var y=innerHeight*.68-main.getBoundingClientRect().top, lo=0, hi=N;
      if(scrollY+innerHeight>=document.documentElement.scrollHeight-4) lo=N;
      while(lo<hi){ var mid=(lo+hi)>>1; if(reach[mid]<y) lo=mid+1; else hi=mid; }
      path.style.strokeDashoffset=len*(1-lo/N);
    }
    addEventListener('scroll',function(){ if(!raf) raf=requestAnimationFrame(draw); },{passive:true});
    var tmr; new ResizeObserver(function(){ clearTimeout(tmr); tmr=setTimeout(build,120); }).observe(main);
    if(document.fonts) document.fonts.ready.then(build);
    build();
  }

  function init(){
    if(window.LBDsystems) document.querySelectorAll('[data-board]').forEach(mountBoard);
    redPen();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
