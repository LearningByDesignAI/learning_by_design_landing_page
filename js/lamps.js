/* ==========================================================
   Portfolio lamps. Styles: css/lamps.css.
   A cord runs down the page as you scroll. Each section has a lamp that draws itself and switches on.
   The first bulb turns the lights out: then every lamp you switch on brightens the whole room.
   Decorative: without this script the page is unchanged.
   ========================================================== */
(function(){
  'use strict';
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root=document.documentElement, NS='http://www.w3.org/2000/svg';
  /* drawings: parts are [class, path] in drawing order. at = where light comes from, box = left, top, width, height */
  var ART={
    bulb:{at:[0,88],box:[-46,-4,92,140],parts:[
      ['lite','M-12 24C-12 44 -42 52 -42 88C-42 113 -23 130 0 130C23 130 42 113 42 88C42 52 12 44 12 24'],
      ['shade','M-12 0H12V24H-12Z'],['','M-12 8L12 11'],['','M-12 16L12 19'],
      ['','M-7 25L-13 78C-9 64 -5 64 -3 78C-1 92 3 92 4 78C6 64 10 64 13 78L7 25']]},
    desk:{at:[-86,-98],box:[-116,-176,170,180],parts:[
      ['solid','M-46 0H46C44 -14 26 -17 0 -17C-26 -17 -44 -14 -46 0Z'],['','M0 -17L42 -92'],['','M42 -92L-34 -158'],
      ['lite','M-92 -125C-104 -96 -72 -80 -56 -95Z'],['shade','M-44 -168L-108 -138L-40 -82L-22 -150Q-28 -168 -44 -168Z'],
      ['solid','M36 -92a6 6 0 1 0 12 0a6 6 0 1 0 -12 0']]},
    table:{at:[0,-72],box:[-58,-132,116,136],parts:[
      ['shade','M-8 -66C-36 -52 -34 -16 -12 -8H12C34 -16 36 -52 8 -66'],['solid','M-26 0H26V-7H-26Z'],
      ['lite','M-34 -128H34L54 -66H-54Z'],['','M-16 -128L-26 -66'],['','M0 -128V-66'],['','M16 -128L26 -66'],['','M36 -66V-44']]},
    floor:{at:[-100,-130],box:[-142,-222,180,226],parts:[
      ['solid','M-34 0C-34 -9 34 -9 34 0Z'],['','M0 -7V-150C0 -222 -92 -230 -100 -178'],
      ['lite','M-114 -140C-114 -118 -86 -118 -86 -140Z'],['shade','M-140 -140C-140 -192 -60 -192 -60 -140Z']]}
  };
  var LABEL={bulb:'Hanging bulb',desk:'Desk lamp',table:'Table lamp',floor:'Floor lamp',string:'String lights'};

  function init(){
    var main=document.querySelector('main'), h1=main&&main.querySelector('.hero h1'), final=document.getElementById('contact');
    if(!h1||!final) return;
    root.classList.add('lamps-on');
    var svg=document.createElementNS(NS,'svg'); svg.id='cord'; svg.setAttribute('aria-hidden','true');
    var keys=document.createElement('div'); keys.id='lampkeys';
    var dark=document.createElement('div'); dark.id='dark'; dark.innerHTML='<div class="room"></div><i class="torch"></i>';
    var bar=document.createElement('div'); bar.id='lampbar'; bar.innerHTML='<span aria-live="polite"></span><button type="button">Lights on</button>';
    main.append(svg,keys); document.body.append(dark,bar);
    var room=dark.firstChild, torch=dark.lastChild, night=false, lamps=[], state={}, trunk, len=0, reach=[], N=400, raf=0, mx=innerWidth/2, my=innerHeight*.45;

    function build(){
      var m=main.getBoundingClientRect(), W=m.width, H=main.offsetHeight, wr=main.querySelector('.wrap'), cs=getComputedStyle(wr), wb=box(wr);
      var L=wb.l+parseFloat(cs.paddingLeft), R=wb.r-parseFloat(cs.paddingRight), gr=W-L/2, small=W<=720;
      function box(e){ var r=e.getBoundingClientRect(); return {l:r.left-m.left,r:r.right-m.left,t:r.top-m.top,b:r.bottom-m.top}; }
      function textRight(e){ var g=document.createRange(); g.selectNodeContents(e); return Math.max.apply(0,[].map.call(g.getClientRects(),function(r){ return r.right-m.left; })); }
      lamps=[];
      function lamp(id,kind,x,y,s,wire,opt){ lamps.push(Object.assign({id:id,kind:kind,x:x,y:y,s:s,wire:wire,go:y},opt)); }

      /* the last bulb hangs over the closing line, on the end of the cord */
      var c=box(final), cx=W/2, fs=small?.86:1.1, fy=c.t+34;

      var d='M'+gr+' 0', y=0, stop=c.t-46, k=Math.round(stop/330), wob=Math.min(7,L*.14);
      for(var i=1;i<=k;i++){ var y2=stop*i/k, w=(i%2?wob:-wob)*2; d+='C'+(gr+w)+' '+(y+(y2-y)/3)+' '+(gr+w)+' '+(y+(y2-y)*2/3)+' '+gr+' '+y2; y=y2; }
      d+='C'+gr+' '+(c.t+8)+' '+(gr-50)+' '+(c.t+7)+' '+Math.max(cx+70,gr-140)+' '+(c.t+7)+'L'+(cx+44)+' '+(c.t+7)+'Q'+cx+' '+(c.t+7)+' '+cx+' '+fy;

      var probe=document.createElementNS(NS,'path'); probe.setAttribute('d',d); var total=probe.getTotalLength();
      function onCord(at){ var lo=0, hi=total; for(var i=0;i<24;i++){ var q=(lo+hi)/2; if(probe.getPointAtLength(q).y<at) lo=q; else hi=q; } return probe.getPointAtLength(lo).x; }

      /* hero: a bulb hanging from the top of the page */
      var h=box(h1), hr=textRight(h1), card=box(main.querySelector('.hero-grid').lastElementChild), edge=card.t<h.b?card.l:R;
      if(edge-hr>130) lamp('hero','bulb',(hr+edge)/2,96,1,'M'+(hr+edge)/2+' 0V96',{go:0});
      else lamp('hero','bulb',R-34,10,.5,'M'+(R-34)+' 0V10',{go:0,side:true});

      /* beside a heading when there is room, otherwise string lights in the gap above it */
      function strand(id,y){
        var x0=onCord(y-24), x1=L*.4, n=small?5:9, d='M'+x0+' '+(y-24)+'Q'+(x0+x1)/2+' '+(y+30)+' '+x1+' '+(y-24), p=[];
        for(var i=1;i<=n;i++){ var t=i/(n+1), a=1-t; p.push([a*a*x0+2*a*t*(x0+x1)/2+t*t*x1, a*a*(y-24)+2*a*t*(y+30)+t*t*(y-24)]); }
        lamp(id,'string',(x0+x1)/2,y,1,d,{pts:p,w:x0-x1,go:y-24});
      }
      [['builds','desk',178],['learning','table',134],['training','floor',226]].forEach(function(q){
        var sec=box(document.getElementById(q[0])), e=document.querySelector('#'+q[0]+' .sec-head'), hd=box(e), gap=R-hd.r;
        if(gap>230){
          var s=Math.min(1.15,(hd.b-hd.t+(q[1]==='table'?22:34))/q[2]), x=hd.r+gap*.56, y=hd.b-(q[1]==='table'?10:2), ex=x+(q[1]==='desk'?46:q[1]==='floor'?34:26)*s;
          lamp(q[0],q[1],x,y,s,'M'+onCord(y-54)+' '+(y-54)+'C'+gr+' '+(y+14)+' '+(ex+90)+' '+(y+12)+' '+(ex+52)+' '+(y-5)+'S'+(ex+22)+' '+(y+1)+' '+ex+' '+(y-3),{go:y-54});
        }
        else strand(q[0]+'-string',hd.t-43);
      });

      lamp('final','bulb',cx,fy,fs,'',{go:c.t+10,end:true});

      svg.setAttribute('width',W); svg.setAttribute('height',H);
      var out='<defs><radialGradient id="lamp-halo"><stop offset="0" stop-color="#FFCF6B" stop-opacity=".75"/><stop offset=".45" stop-color="#FFD98A" stop-opacity=".34"/><stop offset="1" stop-color="#FFE3A8" stop-opacity="0"/></radialGradient></defs><path class="trunk" d="'+d+'"/>', glow='';
      keys.innerHTML='';
      lamps.forEach(function(p){
        var art=ART[p.kind], delay=0, part=function(cls,dd,t){ var o='<path pathLength="1" class="'+cls+'" style="transition-delay:'+delay.toFixed(2)+'s'+(cls?',0s':'')+'" d="'+dd+'"/>'; delay+=t; return o; };
        var body=p.wire?part('wire',p.wire,.45):'', b, gx, gy, gw, gh;
        if(art){
          gx=p.x+art.at[0]*p.s; gy=p.y+art.at[1]*p.s;
          body='<circle class="halo" cx="'+gx+'" cy="'+gy+'" r="'+150*p.s+'" fill="url(#lamp-halo)"/>'+body+'<g transform="translate('+p.x+' '+p.y+') scale('+p.s+')" filter="url(#lbd-rough)">'+art.parts.map(function(a){ return part(a[0],a[1],.2); }).join('')+'</g>';
          b=[p.x+art.box[0]*p.s,p.y+art.box[1]*p.s,art.box[2]*p.s,art.box[3]*p.s]; gw=gh=small?760:1080;
        } else {
          gx=p.x; gy=p.y+10;
          body=p.pts.map(function(q){ return '<circle class="halo" cx="'+q[0]+'" cy="'+(q[1]+15)+'" r="40" fill="url(#lamp-halo)"/>'; }).join('')+body
            +p.pts.map(function(q){ return part('lite','M'+(q[0]-4)+' '+(q[1]+6)+'C'+(q[0]-15)+' '+(q[1]+16)+' '+(q[0]-8)+' '+(q[1]+29)+' '+q[0]+' '+(q[1]+29)+'C'+(q[0]+8)+' '+(q[1]+29)+' '+(q[0]+15)+' '+(q[1]+16)+' '+(q[0]+4)+' '+(q[1]+6)+'Z',.05)+part('solid','M'+(q[0]-4)+' '+q[1]+'h8v6h-8Z',.04); }).join('');
          b=[p.x-p.w/2,p.y-18,p.w,54]; gw=W*1.5; gh=small?760:980;
        }
        p.time=(delay+.55)*1000;
        out+='<g class="lamp'+(state[p.id]&&state[p.id].lit?' now':'')+'" data-l="'+p.id+'">'+body+'</g>';
        glow+='<i style="left:'+(gx-gw/2)+'px;top:'+(gy-gh/2)+'px;width:'+gw+'px;height:'+gh+'px"></i>';
        var key=document.createElement('button'); key.type='button'; key.setAttribute('aria-label',LABEL[p.kind]);
        key.style.cssText='left:'+b[0]+'px;top:'+b[1]+'px;width:'+b[2]+'px;height:'+b[3]+'px';
        key.innerHTML='<span></span>'; if(p.id==='hero') key.className='master'+(p.side?' side':'');
        key.addEventListener('click',function(){ press(p); }); keys.append(key); p.key=key;
        state[p.id]=state[p.id]||{drawn:false,lit:false};
      });
      svg.innerHTML=out; room.innerHTML=glow; room.style.width=W+'px';
      lamps.forEach(function(p,i){ p.g=svg.querySelector('[data-l="'+p.id+'"]'); p.glow=room.children[i]; });
      trunk=svg.querySelector('.trunk'); len=trunk.getTotalLength(); trunk.style.strokeDasharray=len+' '+len;
      reach=[]; var top=0; for(var j=0;j<=N;j++){ top=Math.max(top,trunk.getPointAtLength(len*j/N).y); reach.push(top); }
      paint(); draw();
    }

    function press(p){
      if(!night&&p.id==='hero'){ lightsOut(); return; }
      state[p.id].lit=!state[p.id].lit; paint();
      if(night&&lamps.every(function(q){ return state[q.id].lit; })) setTimeout(function(){ if(night) lightsOn(); },1600);
    }
    function paint(){
      var n=0;
      lamps.forEach(function(p){
        var s=state[p.id]; if(s.lit) n++;
        p.g.classList.toggle('drawn',s.drawn); p.g.classList.toggle('lit',s.lit&&s.drawn); p.glow.classList.toggle('lit',s.lit);
        p.key.disabled=!s.drawn; p.key.setAttribute('aria-pressed',s.lit);
        if(p.id==='hero'&&!night) p.key.setAttribute('aria-label','Turn the lights out'); else p.key.setAttribute('aria-label',LABEL[p.kind]);
        p.key.firstChild.textContent=night?(s.lit?'':'switch me on'):(p.id==='hero'?'lights out?':'');
      });
      /* every lamp lifts the whole room, a little more each time */
      var q=Math.pow(n/lamps.length,1.5), mix=function(a,b){ return Math.round(a+(b-a)*q); };
      dark.style.backgroundColor=night?'rgb('+mix(26,255)+','+mix(36,250)+','+mix(58,238)+')':'#fff';
      bar.firstChild.textContent=n===lamps.length?'The whole room is lit':n+' of '+lamps.length+' lamps lit';
    }
    function lightsOut(){ night=true; root.classList.add('night'); lamps.forEach(function(p){ state[p.id].lit=false; }); paint(); draw(); }
    function lightsOn(){ night=false; root.classList.remove('night'); lamps.forEach(function(p){ state[p.id].lit=state[p.id].drawn; }); paint(); draw(); }
    bar.lastChild.addEventListener('click',lightsOn);
    addEventListener('keydown',function(e){ if(e.key==='Escape'&&night&&!document.querySelector('dialog[open]')) lightsOn(); });

    function draw(){
      raf=0; var top=main.getBoundingClientRect().top, y=innerHeight*.72-top, end=scrollY+innerHeight>=root.scrollHeight-4;
      if(still||end) y=1e6;
      var lo=0, hi=N; while(lo<hi){ var mid=(lo+hi)>>1; if(reach[mid]<y) lo=mid+1; else hi=mid; }
      trunk.style.strokeDashoffset=len*(1-lo/N);
      lamps.forEach(function(p){
        var s=state[p.id]; if(s.drawn||y<p.go) return;
        s.drawn=true; p.g.classList.add('drawn'); p.key.disabled=false;
        if(!night) setTimeout(function(){ if(!night){ s.lit=true; paint(); } },still?0:p.time);
      });
      room.style.transform='translateY('+top+'px)'; torch.style.transform='translate('+mx+'px,'+my+'px)';
    }
    function soon(){ if(!raf) raf=requestAnimationFrame(draw); }
    addEventListener('scroll',soon,{passive:true});
    addEventListener('pointermove',function(e){ if(!night) return; mx=e.clientX; my=e.clientY; soon(); },{passive:true});
    addEventListener('pointerdown',function(e){ mx=e.clientX; my=e.clientY; soon(); },{passive:true});
    var t; new ResizeObserver(function(){ clearTimeout(t); t=setTimeout(build,120); }).observe(main);
    if(document.fonts) document.fonts.ready.then(build);
    build();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
