/* ==========================================================
   One brain, three kinds of work (+ the proof row)
   Shared by index.html and portfolio.html. Styles: css/brain.css.
     <div class="lbrain" data-brain [data-dark] [data-results="#id"]></div>
       data-dark     ink theme (portfolio's featured box)
       data-results  id of a proof row: the "see the results" link filters and scrolls to it
     <div class="lproof" id="results" data-proof></div>
     <div class="lproof" data-proof="learning"></div>
       data-proof    which card set to show (see SETS); empty is the homepage set;
                     a set with grid:true shows every card at once, with no arrows;
                     a <figure data-a> inside the div joins the grid as its last note
   Picking an area in the brain also filters the proof row.
   Sample requests are illustrative; the proof numbers come from client work.
   ========================================================== */
(function(){
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rep(s,a,b){ return s.split(a).join(b); }
  function esc(t){ return String(t).replace(/&(?!\w+;|#)/g,'&amp;'); }

  /* light hand-drawn wobble, defined once per page */
  function filters(){
    if(document.getElementById('lbd-rough')) return;
    var d=document.createElement('div');
    d.innerHTML='<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>'
      +'<filter id="lbd-rough"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter>'
      +'<filter id="lbd-rough2"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="11"/><feDisplacementMap in="SourceGraphic" scale="3.4"/></filter>'
      +'</defs></svg>';
    document.body.appendChild(d.firstChild);
  }

  /* ---------------- the three areas ---------------- */
  var SVG0='<svg viewBox="0 0 60 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#lbd-rough)">';
  var TAB={
    know:SVG0+'<rect x="9" y="7" width="26" height="33" rx="3"/><path d="M15 15 h14 M15 21 h14 M15 27 h9"/><circle class="acc" cx="40" cy="30" r="8"/><path class="acc" d="M46 36 l7 7"/></svg>',
    gtm:SVG0+'<rect x="14" y="16" width="32" height="22" rx="3"/><path d="M14 16 L30 29 L46 16"/><path class="acc" d="M14 24 C6 20 3 12 5 7 C9 11 12 14 15 17 M46 24 C54 20 57 12 55 7 C51 11 48 14 45 17"/></svg>',
    proto:SVG0+'<rect x="6" y="7" width="46" height="33" rx="3"/><path d="M6 14 H52"/><rect x="11" y="19" width="12" height="16" rx="1.5"/><path d="M28 20 h17 M28 26 h11"/><path class="acc" d="M41 30 l7 7 l-3 .5 l2.5 4.5 l-2.2 1.2 l-2.5 -4.5 l-2 2 z"/></svg>'
  };
  var AREAS={
    know:{ name:'Knowledge and analysis', tag:'Find, analyze, decide',
      title:'Every answer, from every system, with sources.',
      desc:'One governed brain sits over your data, research and documents. Skills on top answer in plain English and show where each answer came from.',
      src:['Deal data','Company data','Research','Data room','CRM','Email','Internal docs','Meeting notes'],
      mid:{label:'Skills',dots:58,name:'skill'}, out:['Comparables','Deal prep','Pipeline','Research brief'],
      asks:[
        {who:'Analyst', q:'Pull comparables for a Series B gene-therapy company, with sources.', s:[0,1,2], m:[12], o:0},
        {who:'Partner', q:'Prep me for Thursday\'s pitch: their last raise, their board, and our history with them.', s:[1,4,5,7], m:[31], o:1},
        {who:'Head of research', q:'Which deals moved stages this week, and what is stuck?', s:[0,4,6], m:[47], o:2},
        {who:'Associate', q:'What have we learned about this sector in the last six months of meetings?', s:[2,6,7], m:[5], o:3}],
      proof:'<b>Locust Walk</b>, a global life science investment bank, runs on a brain we built: <b>8 data systems</b>, <b>58 skills</b>, and analysts who ask in plain English.',
      more:{href:'/assets/pdfs/lxd-ai-capability-loop.pdf', t:'See it on the loop (PDF) &rarr;'} },
    gtm:{ name:'GTM agents', tag:'Find, write, book',
      title:'Agents that find buyers and draft the outreach.',
      desc:'Agents build the list, check every address, research each person and write in your voice. A person approves every batch on one daily list.',
      src:['CRM','Buying signals','Website','Past emails','Call notes','ICP and voice files'],
      mid:{label:'Agents',agents:['List builder','Verifier','Researcher','Copywriter','Reply triage'],name:'agent'},
      out:['ICP list','Drafts to approve','Booked meetings','Ads, inside caps'],
      asks:[
        {who:'Founder', q:'Find 50 L&D leaders with a public AI initiative, and draft notes in my voice.', s:[0,1,5], m:[0,1,2,3], o:1},
        {who:'Founder', q:'Sort this week\'s replies and draft answers to the warm ones.', s:[0,3,4], m:[4,3], o:2},
        {who:'Marketing lead', q:'Make 20 ad variants for the conference, inside our spend cap.', s:[2,5], m:[3], o:3}],
      proof:'<b>Roo</b> had an ads agent live in two weeks: <b>500+ ads</b>, to the team\'s parameters. An outbound agent books <b>~1 ICP meeting a week</b> for a ~$1.5M ARR company with no salesperson.',
      more:{href:'/gtm', t:'See our GTM work &rarr;'} },
    proto:{ name:'Product prototyping', tag:'Spec, build, demo',
      title:'Working prototypes on your real codebase.',
      desc:'Agents turn feedback and sales calls into specs, then build clickable prototypes in your design system, so buyers can react before you commit.',
      src:['Codebase','Design system','User feedback','Sales calls','Roadmap'],
      mid:{label:'Agents',agents:['Spec writer','Prototype builder','Reviewer'],name:'agent'},
      out:['Clickable prototype','Demo environment','Roadmap input'],
      asks:[
        {who:'Founder', q:'Prototype a team dashboard for enterprise buyers, in our design system.', s:[0,1,3], m:[0,1,2], o:0},
        {who:'Sales lead', q:'Set up a demo for Thursday\'s buyer, with sample data from their industry.', s:[0,1,3], m:[1,2], o:1},
        {who:'Product lead', q:'Turn this month\'s feedback into three roadmap bets.', s:[2,3,4], m:[0], o:2}],
      proof:'<b>100 School</b> went from a consumer brand to B2B: from $0 to <b>$1M+ in pipeline</b> and <b>$200K+ closed</b>, with buyers like BCG, Vanta and Ocado Retail.',
      more:{href:'/b2b#full-story', t:'Read the case study &rarr;'} }
  };
  var AKEYS=['know','gtm','proto'];
  var STAMP={know:'Knowledge',gtm:'GTM',proto:'Prototyping'};

  function cH(x1,y1,x2,y2){ var m=(x1+x2)/2; return 'M'+x1+' '+y1+' C '+m+' '+y1+', '+m+' '+y2+', '+x2+' '+y2; }
  function cV(x1,y1,x2,y2){ var m=(y1+y2)/2; return 'M'+x1+' '+y1+' C '+x1+' '+m+', '+x2+' '+m+', '+x2+' '+y2; }

  function mountBrain(root){
    if(root.hasAttribute('data-dark')) root.classList.add('dark');
    var results=root.getAttribute('data-results');
    root.innerHTML='<div class="b-areas" role="tablist" aria-label="Kinds of work">'
      +AKEYS.map(function(k){ return '<button type="button" class="b-area" role="tab" aria-selected="false" data-a="'+k+'">'+TAB[k]+'<span><b>'+AREAS[k].name+'</b><small>'+AREAS[k].tag+'</small></span></button>'; }).join('')
      +'</div><div class="b-panel"><div class="b-copy"><h3 class="b-title"></h3><p class="b-desc"></p><div class="b-log" aria-live="polite"></div>'
      +'<div class="b-askrow"><button type="button" class="b-ask">Send another request</button><small>Sample requests · illustrative</small></div>'
      +'<p class="b-proof"></p><a class="b-more" href="#"></a></div>'
      +'<svg class="b-svg" role="img" aria-label="Sources feed one brain, which powers skills or agents. A person approves on one daily list, and the work goes out."></svg></div>';
    var $=function(s){ return root.querySelector(s); };
    var svg=$('.b-svg'), panel=$('.b-panel'), log=$('.b-log');
    var area='know', qi=0, timers=[], vertical=null, started=false;

    function draw(){
      var A=AREAS[area]; vertical=panel.clientWidth<600;
      var h='', W, H, src=[], mid=[], out=[], hub, gate, midIn, midOut;
      if(!vertical){
        W=760; H=380; var cy=205;
        var spread=function(n,sp){ var a=[]; for(var i=0;i<n;i++) a.push(cy-(n-1)*sp/2+i*sp); return a; };
        spread(A.src.length,Math.min(40,300/A.src.length)).forEach(function(y){ src.push({x:16,y:y-13,w:150,h:26,px:166,py:y}); });
        hub={x:298,y:cy,r:50};
        if(A.mid.dots){
          var cols=6, rows=Math.ceil(A.mid.dots/cols);
          for(var i=0;i<A.mid.dots;i++) mid.push({x:404+(i%cols)*18, y:cy-(rows-1)*10+Math.floor(i/cols)*20});
          midIn=[{x:392,y:cy}]; midOut=[{x:508,y:cy}];
        } else {
          spread(A.mid.agents.length,46).forEach(function(y){ mid.push({x:388,y:y-15,w:146,h:30,ix:388,ox:534,py:y}); });
        }
        gate={x:566,y:cy,r:17};
        spread(A.out.length,48).forEach(function(y){ out.push({x:608,y:y-15,w:146,h:30,px:608,py:y}); });
        h+='<text class="b-col" x="16" y="26">SOURCES</text><text class="b-col" x="'+hub.x+'" y="26" text-anchor="middle">ONE BRAIN</text><text class="b-col" x="390" y="26">'+A.mid.label.toUpperCase()+'</text><text class="b-col" x="'+gate.x+'" y="26" text-anchor="middle">YOU</text><text class="b-col" x="608" y="26">OUTPUTS</text>';
        src.forEach(function(s,i){ h+='<path class="b-wire ws'+i+'" d="'+cH(s.px,s.py,hub.x-hub.r,hub.y)+'"/>'; });
        if(A.mid.dots) h+='<path class="b-wire wm0" d="'+cH(hub.x+hub.r,hub.y,midIn[0].x,midIn[0].y)+'"/><path class="b-wire wg0" d="'+cH(midOut[0].x,midOut[0].y,gate.x-gate.r,gate.y)+'"/>';
        else mid.forEach(function(m,i){ h+='<path class="b-wire wm'+i+'" d="'+cH(hub.x+hub.r,hub.y,m.ix,m.py)+'"/><path class="b-wire wg'+i+'" d="'+cH(m.ox,m.py,gate.x-gate.r,gate.y)+'"/>'; });
        out.forEach(function(o,i){ h+='<path class="b-wire wo'+i+'" d="'+cH(gate.x+gate.r,gate.y,o.px,o.py)+'"/>'; });
        h+='<text class="b-note" x="'+gate.x+'" y="'+(gate.y+36)+'" text-anchor="middle">daily list</text>';
      } else {
        W=380; var y=26, colX=[12,196], cw=172;
        h+='<text class="b-col" x="12" y="16">SOURCES</text>';
        A.src.forEach(function(t,i){ var r=Math.floor(i/2), c=i%2; src.push({x:colX[c],y:y+r*34,w:cw,h:26,px:colX[c]+cw/2,py:y+r*34+26}); });
        y+=Math.ceil(A.src.length/2)*34+46;
        hub={x:190,y:y+40,r:40}; y=hub.y+hub.r+40;
        h+='<text class="b-col" x="12" y="'+(y-12)+'">'+A.mid.label.toUpperCase()+'</text>';
        if(A.mid.dots){
          var cols2=12, rows2=Math.ceil(A.mid.dots/cols2);
          for(var j=0;j<A.mid.dots;j++) mid.push({x:190-(cols2-1)*9+(j%cols2)*18, y:y+8+Math.floor(j/cols2)*18});
          midIn=[{x:190,y:y-2}]; y+=rows2*18+6; midOut=[{x:190,y:y}];
        } else {
          A.mid.agents.forEach(function(t,i){ var r=Math.floor(i/2), c=i%2; mid.push({x:colX[c],y:y+r*40,w:cw,h:30,ix:colX[c]+cw/2,iy:y+r*40,ox:colX[c]+cw/2,oy:y+r*40+30}); });
          y+=Math.ceil(A.mid.agents.length/2)*40-10;
        }
        gate={x:190,y:y+52,r:16}; y=gate.y+gate.r+50;
        h+='<text class="b-col" x="12" y="'+(y-12)+'">OUTPUTS</text>';
        A.out.forEach(function(t,i){ var r=Math.floor(i/2), c=i%2; out.push({x:colX[c],y:y+r*40,w:cw,h:30,px:colX[c]+cw/2,py:y+r*40}); });
        H=y+Math.ceil(A.out.length/2)*40+4;
        src.forEach(function(s,i){ h+='<path class="b-wire ws'+i+'" d="'+cV(s.px,s.py,hub.x,hub.y-hub.r)+'"/>'; });
        if(A.mid.dots) h+='<path class="b-wire wm0" d="'+cV(hub.x,hub.y+hub.r,midIn[0].x,midIn[0].y)+'"/><path class="b-wire wg0" d="'+cV(midOut[0].x,midOut[0].y,gate.x,gate.y-gate.r)+'"/>';
        else mid.forEach(function(m,i){ h+='<path class="b-wire wm'+i+'" d="'+cV(hub.x,hub.y+hub.r,m.ix,m.iy)+'"/><path class="b-wire wg'+i+'" d="'+cV(m.ox,m.oy,gate.x,gate.y-gate.r)+'"/>'; });
        out.forEach(function(o,i){ h+='<path class="b-wire wo'+i+'" d="'+cV(gate.x,gate.y+gate.r,o.px,o.py)+'"/>'; });
        h+='<text class="b-note" x="'+(gate.x+gate.r+10)+'" y="'+(gate.y+4)+'">you approve, daily list</text>';
      }
      src.forEach(function(s,i){ h+='<rect class="b-src s'+i+'" x="'+s.x+'" y="'+s.y+'" width="'+s.w+'" height="'+s.h+'" rx="5"/><text x="'+(s.x+s.w/2)+'" y="'+(s.y+s.h/2+4)+'" text-anchor="middle">'+esc(A.src[i])+'</text>'; });
      h+='<circle class="b-hub" cx="'+hub.x+'" cy="'+hub.y+'" r="'+hub.r+'"/><text class="b-hubt" x="'+hub.x+'" y="'+(hub.y-2)+'" text-anchor="middle">one brain</text><text class="b-hubs" x="'+hub.x+'" y="'+(hub.y+14)+'" text-anchor="middle">your files</text>';
      if(A.mid.dots){
        mid.forEach(function(m,i){ h+='<circle class="b-sk m'+i+'" cx="'+m.x+'" cy="'+m.y+'" r="5.5"/>'; });
        h+=vertical ? '<text class="b-note" x="'+(mid[11].x+14)+'" y="'+(mid[11].y+4)+'">'+A.mid.dots+' skills</text>'
          : '<text class="b-note" x="449" y="'+(mid[mid.length-1].y+26)+'" text-anchor="middle">'+A.mid.dots+' skills</text>';
      } else mid.forEach(function(m,i){ h+='<rect class="b-ag m'+i+'" x="'+m.x+'" y="'+m.y+'" width="'+m.w+'" height="'+m.h+'" rx="15"/><text x="'+(m.x+m.w/2)+'" y="'+(m.y+m.h/2+4)+'" text-anchor="middle">'+A.mid.agents[i]+'</text>'; });
      h+='<circle class="b-gate" cx="'+gate.x+'" cy="'+gate.y+'" r="'+gate.r+'"/><path class="b-tick" d="M'+(gate.x-7)+' '+gate.y+' l5 5 l9 -10"/>';
      out.forEach(function(o,i){ h+='<rect class="b-out o'+i+'" x="'+o.x+'" y="'+o.y+'" width="'+o.w+'" height="'+o.h+'" rx="15"/><text x="'+(o.x+o.w/2)+'" y="'+(o.y+o.h/2+4)+'" text-anchor="middle">'+esc(A.out[i])+'</text>'; });
      svg.setAttribute('viewBox','0 0 '+W+' '+H); svg.innerHTML=h;
    }

    function clear(){ timers.forEach(clearTimeout); timers=[]; svg.querySelectorAll('.on,.wait').forEach(function(e){ e.classList.remove('on','wait'); }); }
    function ask(){
      clear(); started=true;
      var A=AREAS[area], q=A.asks[qi%A.asks.length]; qi++;
      var dots=!!A.mid.dots, n=q.m.length, unit=A.mid.name+(n>1?'s':'');
      var on=function(sel){ var e=svg.querySelector(sel); if(e) e.classList.add('on'); };
      var line=function(t,ok){ log.insertAdjacentHTML('beforeend','<span class="stp'+(ok?' ok':'')+'">'+t+'</span>'); };
      var T=function(ms,f){ timers.push(setTimeout(f,ms)); };
      log.innerHTML='<b>'+q.who+' asks:</b> '+esc(q.q);
      T(200,function(){ q.s.forEach(function(i){ on('.s'+i); on('.ws'+i); }); line('&rarr; Reads '+q.s.length+' sources: '+q.s.map(function(i){ return esc(A.src[i]); }).join(', ')); });
      T(800,function(){ q.m.forEach(function(i){ on('.m'+i); on('.wm'+(dots?0:i)); }); line('&rarr; '+n+' '+unit+' at work'+(dots?'':': '+q.m.map(function(i){ return A.mid.agents[i]; }).join(', '))); });
      T(1400,function(){ q.m.forEach(function(i){ on('.wg'+(dots?0:i)); }); svg.querySelector('.b-gate').classList.add('wait'); line('&rarr; Waiting on your daily list'); });
      T(2300,function(){ var g=svg.querySelector('.b-gate'); g.classList.remove('wait'); g.classList.add('on'); on('.wo'+q.o); on('.o'+q.o);
        log.lastElementChild.remove(); line('&check; Approved. Out goes: '+esc(A.out[q.o])+(area==='know'?', with sources':'')+'.',true); });
    }
    function setArea(k,quiet){
      area=k; qi=0;
      root.querySelectorAll('.b-area').forEach(function(b){ var on=b.getAttribute('data-a')===k; b.classList.toggle('on',on); b.setAttribute('aria-selected',on); });
      var A=AREAS[k];
      $('.b-title').textContent=A.title; $('.b-desc').textContent=A.desc; $('.b-proof').innerHTML=A.proof;
      var more=$('.b-more');
      if(results){ more.href=results; more.innerHTML='See the results for this area &darr;'; }
      else { more.href=A.more.href; more.innerHTML=A.more.t; }
      draw();
      if(quiet) return;
      ask();
      document.dispatchEvent(new CustomEvent('lbd:area',{detail:k}));
    }
    root.querySelectorAll('.b-area').forEach(function(b){ b.addEventListener('click',function(){ setArea(b.getAttribute('data-a')); }); });
    $('.b-ask').addEventListener('click',ask);
    $('.b-more').addEventListener('click',function(){ if(results) document.dispatchEvent(new CustomEvent('lbd:area',{detail:area})); });
    if(window.ResizeObserver) new ResizeObserver(function(){ if((panel.clientWidth<600)!==vertical){ clear(); draw(); } }).observe(panel);

    /* start on Knowledge; the first request runs when the diagram scrolls into view */
    setArea('know',true);
    log.innerHTML='<b>Press the button,</b> or scroll here, to send a request through the brain.';
    if(window.IntersectionObserver){
      new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting && !started) ask(); }); },{threshold:.35}).observe(svg);
    }
  }

  /* ---------------- the proof row ---------------- */
  var ICON={
    mailwing:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><rect x="55" y="45" width="70" height="46" rx="4"/><path d="M55 45 L90 72 L125 45"/><path d="M55 60 C35 50 25 30 30 20 C40 30 48 36 55 40 M125 60 C145 50 155 30 150 20 C140 30 132 36 125 40"/><path d="M40 110 h100" stroke-dasharray="4 6" opacity=".5"/></svg>',
    flow:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><circle cx="24" cy="65" r="14"/><rect x="58" y="20" width="40" height="22" rx="5"/><rect x="58" y="54" width="40" height="22" rx="5"/><rect x="58" y="88" width="40" height="22" rx="5"/><path d="M38 65 L58 31 M38 65 L58 65 M38 65 L58 99"/><path d="M98 65 L126 65"/><circle cx="146" cy="65" r="16" stroke="#FFB77D"/><path d="M140 65 l5 5 l9 -10" stroke="#FFB77D"/></svg>',
    growth:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><path d="M20 112 H164 M20 112 V16"/><rect x="34" y="92" width="16" height="20"/><rect x="62" y="80" width="16" height="32"/><rect x="90" y="62" width="16" height="50"/><rect x="118" y="30" width="16" height="82" stroke="#FFB77D"/><path d="M30 86 C70 76 100 50 150 20" stroke="#FFB77D" stroke-dasharray="4 5"/></svg>',
    brain:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="1.8" stroke-linecap="round" filter="url(#rough)">'+[0,1,2,3,4,5,6,7].map(function(i){ return '<rect x="14" y="'+(8+i*15)+'" width="14" height="10" rx="2"/>'; }).join('')+'<circle cx="90" cy="65" r="22" stroke="#FFB77D"/>'+Array.apply(null,{length:24}).map(function(_,i){ return '<circle cx="'+(132+(i%4)*11)+'" cy="'+(22+Math.floor(i/4)*16)+'" r="2.6"/>'; }).join('')+'<path d="M30 65 H68 M112 65 H128"/></svg>',
    check:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><rect x="44" y="14" width="92" height="104" rx="8"/>'+[34,56,78,100].map(function(y,i){ return '<rect x="56" y="'+(y-7)+'" width="12" height="12" rx="2" '+(i<2?'stroke="#FFB77D"':'')+'/>'+(i<2?'<path d="M58 '+y+' l3 3 l6 -7" stroke="#FFB77D"/>':'')+'<path d="M76 '+y+' H'+(124-i*6)+'"/>'; }).join('')+'</svg>',
    calendar:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><rect x="40" y="22" width="100" height="90" rx="6"/><path d="M40 44 H140 M64 14 V30 M116 14 V30"/><path d="M98 62 h12 M122 62 h8 M60 88 h12 M90 88 h12 M120 88 h10"/><circle cx="70" cy="63" r="11" stroke="#FFB77D"/><path d="M64 63 l4 4 l8 -9" stroke="#FFB77D"/></svg>',
    ads:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><rect x="58" y="14" width="78" height="56" rx="5" opacity=".45"/><rect x="46" y="27" width="78" height="56" rx="5" opacity=".7"/><rect x="34" y="40" width="78" height="56" rx="5"/><path d="M44 54 h40 M44 64 h28"/><rect x="44" y="74" width="26" height="12" rx="3" stroke="#FFB77D"/><path d="M122 110 a22 22 0 0 1 44 0" stroke="#FFB77D"/><path d="M144 110 L156 96"/><path d="M162 92 l4 -4" stroke="#FFB77D"/></svg>',
    window:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><rect x="24" y="16" width="132" height="96" rx="6"/><path d="M24 32 H156"/><circle cx="34" cy="24" r="2"/><circle cx="42" cy="24" r="2"/><rect x="36" y="42" width="40" height="58" rx="3"/><path d="M88 46 h54 M88 56 h40 M88 70 h54 M88 80 h30"/><path d="M120 92 l12 12 l-5 1 l4 7 l-4 2 l-4 -7 l-4 4 z" stroke="#FFB77D"/></svg>',
    loop:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><circle cx="34" cy="65" r="12"/><circle cx="146" cy="65" r="12"/><path d="M50 52 C64 24 116 24 130 52"/><path d="M121 46 l9 6 l3 -10"/><path d="M130 78 C116 106 64 106 50 78" stroke="#FFB77D"/><path d="M59 84 l-9 -6 l-3 10" stroke="#FFB77D"/><path d="M80 18 l20 -6 M78 40 l24 -8" stroke-dasharray="2 5" opacity=".5"/></svg>',
    plug:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><path d="M20 65 H66"/><rect x="66" y="46" width="28" height="38" rx="5"/><path d="M94 55 H110 M94 75 H110"/><rect x="118" y="46" width="14" height="38" rx="4" stroke="#FFB77D"/><path d="M132 65 H162" stroke="#FFB77D"/><path d="M112 40 l-4 -8 M116 92 l4 8 M104 36 l-8 -4" stroke-dasharray="2 4"/></svg>',
    cap:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><path d="M90 24 L156 54 L90 84 L24 54 Z"/><path d="M52 68 V94 C66 110 114 110 128 94 V68"/><path d="M156 54 V92" stroke="#FFB77D"/><circle cx="156" cy="98" r="5" stroke="#FFB77D"/></svg>',
    voice:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><rect x="34" y="18" width="30" height="54" rx="15"/><path d="M22 56 C22 98 76 98 76 56 M49 88 V110 M34 110 H64"/><path d="M98 52 V78 M112 38 V92 M126 26 V104 M140 44 V86 M154 56 V74" stroke="#FFB77D"/></svg>',
    headset:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><path d="M38 44 H142 C150 44 154 50 154 58 V84 C154 92 150 98 142 98 H112 L98 84 H82 L68 98 H38 C30 98 26 92 26 84 V58 C26 50 30 44 38 44 Z"/><path d="M46 44 C54 14 126 14 134 44"/><circle cx="62" cy="68" r="10" stroke="#FFB77D"/><circle cx="118" cy="68" r="10" stroke="#FFB77D"/></svg>',
    road:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><path d="M22 108 C62 108 52 74 88 74 C124 74 110 38 146 38"/><circle cx="22" cy="108" r="6"/><circle cx="66" cy="86" r="6"/><circle cx="112" cy="62" r="6"/><path d="M148 38 V10 L170 18 L148 27" stroke="#FFB77D"/></svg>',
    blocks:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><rect x="26" y="76" width="38" height="36" rx="3"/><rect x="70" y="76" width="38" height="36" rx="3"/><rect x="114" y="76" width="38" height="36" rx="3"/><rect x="48" y="36" width="38" height="36" rx="3"/><rect x="94" y="30" width="38" height="36" rx="3" stroke="#FFB77D" transform="rotate(8 113 48)"/></svg>',
    bulb:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><path d="M76 86 C76 74 58 68 58 46 C58 26 72 14 90 14 C108 14 122 26 122 46 C122 68 104 74 104 86 Z"/><path d="M78 96 H102 M82 106 H98"/><path d="M82 50 L90 58 L98 50 M90 58 V84" stroke="#FFB77D"/><path d="M36 46 H46 M134 46 H144 M46 16 L54 22 M134 16 L126 22"/></svg>',
    shake:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><path d="M42 24 H118 L138 44 V112 H42 Z"/><path d="M118 24 V44 H138 M56 50 H104 M56 62 H122 M56 74 H112"/><path d="M58 98 C66 84 72 84 72 96 C78 84 86 88 84 98 C94 92 100 96 116 92" stroke="#FFB77D"/></svg>',
    abacus:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><rect x="34" y="16" width="112" height="98" rx="6"/><path d="M34 40 H146 M34 65 H146 M34 90 H146"/><circle cx="52" cy="40" r="8"/><circle cx="70" cy="40" r="8"/><circle cx="128" cy="40" r="8"/><circle cx="52" cy="65" r="8"/><circle cx="110" cy="65" r="8" stroke="#FFB77D"/><circle cx="128" cy="65" r="8" stroke="#FFB77D"/><circle cx="52" cy="90" r="8"/><circle cx="70" cy="90" r="8"/><circle cx="88" cy="90" r="8"/></svg>',
    flame:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><path d="M92 12 C96 36 124 48 124 80 C124 102 108 116 90 116 C70 116 56 102 56 82 C56 66 66 58 70 44 C78 50 80 56 80 62 C90 50 94 32 92 12 Z"/><path d="M90 112 C78 112 74 100 78 92 C82 84 90 82 90 70 C102 80 108 112 90 112 Z" stroke="#FFB77D"/></svg>',
    board:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><rect x="54" y="14" width="100" height="62" rx="4"/><path d="M68 58 L88 40 L104 50 L136 28" stroke="#FFB77D"/><circle cx="32" cy="52" r="10"/><path d="M16 112 V88 C16 66 48 66 48 88 V112 M44 78 L62 64"/><path d="M76 112 C76 96 96 96 96 112 M112 112 C112 96 132 96 132 112"/></svg>',
    ship:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><path d="M90 10 C112 28 114 60 106 88 H74 C66 60 68 28 90 10 Z"/><circle cx="90" cy="46" r="10"/><path d="M71 62 L52 84 V100 L74 88 M109 62 L128 84 V100 L106 88"/><path d="M82 96 V118 M90 96 V124 M98 96 V118" stroke="#FFB77D"/></svg>',
    globe:'<svg viewBox="0 0 180 130" fill="none" stroke="#FBF4E5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" filter="url(#rough)"><circle cx="90" cy="65" r="50"/><path d="M40 65 H140 M90 15 C62 40 62 90 90 115 M90 15 C118 40 118 90 90 115"/><circle cx="66" cy="44" r="5" stroke="#FFB77D"/><circle cx="118" cy="52" r="5" stroke="#FFB77D"/><circle cx="84" cy="90" r="5" stroke="#FFB77D"/><path d="M66 44 L118 52 L84 90 Z" stroke="#FFB77D"/></svg>'
  };
  /* pen colors on paper: navy ink, red pen */
  function ink(s){ return rep(rep(rep(s,'#FBF4E5','#1E3A5F'),'#FFB77D','#C0573C'),'url(#rough)','url(#lbd-rough2)').replace(/stroke-width="(1.8|2)"/,'stroke-width="2.6"'); }
  var MARK={
    circle:'<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M8 24 C4 10 38 3 68 4 C94 6 99 18 93 28 C84 38 32 40 13 33 C3 28 2 18 9 12" fill="none" stroke="#C0573C" stroke-width="2.2" stroke-linecap="round" vector-effect="non-scaling-stroke" filter="url(#lbd-rough)"/></svg>',
    under:'<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="M6 37 C30 33 60 39 97 33 M18 40 C40 37 66 40 88 38" fill="none" stroke="#C0573C" stroke-width="2.2" stroke-linecap="round" vector-effect="non-scaling-stroke" filter="url(#lbd-rough)"/></svg>'
  };
  /* Named clients are the ones already named on the homepage. The rest stay anonymized, as on the Enkira page. */
  var PROOF=[
    {a:'know', ico:'brain', name:'Locust Walk', big:'58 skills', lbl:'On 8 data systems', p:'A global life science investment bank. Analysts ask in plain English and get answers with sources.', scrawl:'one governed brain', mark:'under'},
    {a:'gtm', ico:'mailwing', big:'~1 a week', lbl:'ICP meetings, no salesperson', p:'A <b>~$1.5M ARR</b> company. One outbound agent, 1,000+ emails a week.', scrawl:'every batch approved by a person', mark:'circle'},
    {a:'proto', ico:'window', name:'100 School', big:'$0 &rarr; $1M+', lbl:'B2B pipeline · $200K+ closed', p:'A 20,000-learner consumer brand went B2B. Buyers include <b>BCG, Vanta and Ocado Retail</b>.', scrawl:'from a consumer product', mark:'circle'},
    {a:'gtm', ico:'ads', name:'Roo', big:'500+', lbl:'Ads, live in two weeks', p:'An ads agent for the VP of Marketing at a vet talent marketplace, posting to Facebook and Instagram to the team\'s parameters.', scrawl:'nothing ships unapproved', mark:'under'},
    {a:'gtm', ico:'growth', big:'$300K &rarr; $1.5M', lbl:'On track · one year', p:'A growth-stage company. <b>2 to 3x</b> impact at the year\'s biggest industry conference, then a strategic distribution partner.', scrawl:'5x, if it holds', mark:'under'},
    {a:'proto', ico:'flow', name:'ReachAll AI', big:'Under 300ms', lbl:'Voice AI latency · 3x lower cost', p:'We built it from zero, at 99.99% uptime. <b>Acquired by IKEA\'s parent company.</b>', scrawl:'most answer in 700ms+', mark:'under'},
    {a:'know', ico:'check', big:'18 agents', lbl:'One daily list · our own setup', p:'We run on this ourselves. When 78% of agent output went unread, we fixed the review first.', scrawl:'honest numbers', mark:'circle'},
    {a:'gtm', ico:'calendar', big:'Week 1', lbl:'Meetings booked', p:'An <b>a16z-backed</b> insurtech\'s BDR was booking meetings by the end of the first week.', scrawl:'not month 3', mark:'circle'},
    {a:'proto', ico:'loop', big:'25%+', lbl:'Less founder and engineer back-and-forth', p:'A prototyping engine on the real codebase, so ideas arrive as working screens.', scrawl:'fewer meetings about meetings', mark:'under'},
    {a:'proto', ico:'plug', big:'LMS + agents', lbl:'Prototyped for a Microsoft partner', p:'Agents and integrations for a learning platform, shown working before the build.', scrawl:'demo, then decide', mark:'under'}
  ];
  var SYSTEMS=[
    {a:'know', ico:'brain', logo:'locust-walk.png', name:'Locust Walk', big:'58 skills', lbl:'On 8 connected data systems', p:'A <b>governed AI brain</b> for a global life science investment bank. Analysts pull comparables, deal prep and pipeline by asking in plain English.', scrawl:'sources and access governed', mark:'circle'},
    {a:'gtm', ico:'ads', logo:'roo.png', name:'Roo', big:'500+ ads', lbl:'Shipped to Facebook and Instagram', p:'An autonomous ads agent for a veterinary staffing marketplace, with <b>hard spend caps, approval routing</b> and a full action log. The marketing team owns it.', scrawl:'runs daily, inside guardrails', mark:'circle'},
    {a:'prod', ico:'voice', logo:'reachall.jpg', sq:1, name:'ReachAll AI', big:'&lt;300ms', lbl:'Latency, against a typical 700 to 800', p:'We built this voice AI platform at 3x lower cost and 99.99% uptime. It was <b>acquired by IKEA\'s parent company</b>.', scrawl:'built, then acquired', mark:'circle'},
    {a:'gtm', ico:'mailwing', logo:'edstruments.png', name:'Edstruments', big:'1,500+', lbl:'Validated leads · ~1,000 emails a week', p:'A GTM agent, callable over MCP, that finds school-district finance contacts and drafts campaigns. <b>A person reviews and launches each one.</b>', scrawl:'first deal in progress', mark:'circle'},
    {a:'prod', ico:'check', logo:'mindset-copilot.png', name:'Mindset CoPilot', big:'~80%', lbl:'Completion across nearly 500 educators', p:'As fractional product lead, we helped rebuild the product to <b>replace an external tool</b>, launching first with an early childhood literacy assessment.', scrawl:'launched on time', mark:'circle'},
    {a:'prod', ico:'window', logo:'trustvet.png', name:'TrustVet', big:'&gt;25%', lbl:'Less founder-engineering back and forth', p:'An AI prototyping lab for a veterinary software company, live with the CEO, on their <b>existing codebase and design system</b>.', scrawl:'in their own demo environment', mark:'circle'},
    {a:'prod', ico:'flow', logo:'cloudforce.png', name:'Cloudforce', big:'AI lab', lbl:'For rapid product prototyping', p:'With the CEO and CTO of a Microsoft partner serving government and higher ed, we prototyped <b>course-management and Canvas</b> capabilities that shaped the roadmap.', scrawl:'LMS agents, MCP, integrations', mark:'under'},
    {a:'know', ico:'loop', logo:'lxd-mark.png', sq:1, name:'Learning By Design', big:'20+', lbl:'Skills, plugins and scheduled tasks', p:'Our own operating system: a <b>shared brain, orchestrator and review queue</b> behind our proposals, follow-ups, outreach, research and learning materials.', scrawl:'we run on what we build', mark:'circle'}
  ];
  var LEARNING=[
    {a:'product', ico:'voice', logo:'cna-simulations.png', name:'CNA Simulations', big:'$850K', lbl:'Workforce grant we helped land', p:'As VP Product, we built AI translation and voice-over across <b>4 languages and 100,000+ words</b> to train nursing assistants, and ran an RFP for training partners across California.', scrawl:'voiced in four languages', mark:'circle'},
    {a:'growth', ico:'growth', logo:'leanlab.png', sq:1, name:'LeanLab Education', big:'$250K', lbl:'Closed in 90 days', p:'Fractional business development for edtech efficacy research, as the <b>first sales hire who wasn\'t a founder</b>. Clients include Magic School and McGraw Hill.', scrawl:'then handed to a full-time hire', mark:'circle'},
    {a:'product', ico:'headset', logo:'jff.png', name:'JFF', big:'4 projects', lbl:'AI, XR and talent strategy', p:'A <a href="https://www.jff.org/idea/use-cases-for-generative-ai-in-workforce-development/" target="_blank" rel="noopener">published report</a> on generative AI in workforce development, two use cases explored to incubate, an XR learning project, and a talent intelligence strategy for a higher ed client.', scrawl:'from research to XR', mark:'under'},
    {a:'growth', ico:'abacus', logo:'xtramath.png', name:'XtraMath', big:'$200K', lbl:'In funding delivered', p:'We shaped an AI math concept, helped win a <b>NewSchools</b> grant, and opened doors in philanthropy and to Learning Commons and its knowledge graph.', scrawl:'concept, then capital', mark:'circle'},
    {a:'product', ico:'shake', logo:'100-school.png', name:'100 School', big:'$0 &rarr; $200K+', lbl:'B2B enterprise revenue closed', p:'As they pivoted their AI upskilling product <b>from B2C to B2B</b>, we helped the CEO sharpen the strategy, get the right people in the right roles, and turn pilots into paid deals.', scrawl:'a new focus, a new business', mark:'circle'},
    {a:'growth', ico:'mailwing', logo:'willow.png', name:'Willow Education', big:'50+', lbl:'Meetings from 500+ target accounts', p:'We built the B2B GTM engine for a K-12 career and college readiness company, with <b>2,000+ best-fit accounts</b> identified.', scrawl:'warm, personal outreach', mark:'circle'},
    {a:'product', ico:'road', logo:'imagine-worldwide.png', name:'Imagine Worldwide', big:'5 years', lbl:'Of roadmap, informed by our research', p:'Product research and strategy for a K-12 edtech nonprofit, mapping AI products and partners across <b>4 countries in Africa</b>.', scrawl:'research first, then the roadmap', mark:'under'},
    {a:'product', ico:'blocks', logo:'shine.png', h:52, name:'Shine Early Learning', big:'5 areas', lbl:'Researched for productization', p:'Product research for an early childhood organization, with a reusable framework for when to <b>build, buy or partner</b>.', scrawl:'expertise into products', mark:'under'},
    {a:'product', ico:'bulb', logo:'diffusion.png', name:'Diffusion Venture Studio', big:'1 concept', lbl:'Still being pursued', p:'Early discovery that shaped a <b>dual enrollment</b> idea, plus a process for turning research and data into new concepts.', scrawl:'from insight to incubation', mark:'under'},
    {a:'growth', ico:'flame', logo:'rekindle.png', name:'Rekindle Learning', big:'New CEO', lbl:'Hired to succeed the founder', p:'We helped a South African microlearning company focus on <b>top-down enterprise GTM</b> and its best-fit customer, then hire its next leader.', scrawl:'strategy, then succession', mark:'under'}
  ];
  var TRAINING=[
    {a:'design', ico:'cap', logo:'general-assembly.png', sq:1, name:'General Assembly &times; Disney', big:'NPS 92', lbl:'All 12 women moved into product', p:'We co-taught and created content for a <b>6-week product cohort</b> for women reskilling from across Disney. Instructor rating: 4.92 out of 5.', scrawl:'12 for 12', mark:'circle'},
    {a:'teach', ico:'globe', logo:'hibob.png', name:'HiBob', big:'150+', lbl:'People across live Gemini sessions', p:'Hands-on workshops for a global team, from <b>first prompt to deck, plan and working prototype</b>, with strong NPS and engagement.', scrawl:'one day, many time zones', mark:'circle'},
    {a:'design', ico:'growth', logo:'promise-venture-studio.png', h:46, name:'Promise Venture Studio', big:'$100K+', lbl:'Raised by one founder afterward', p:'We supported founders in the <b>inaugural fund cohort</b>. One went on to raise more than $100K for their idea.', scrawl:'idea first, then funding', mark:'circle'},
    {a:'teach', ico:'board', logo:'penn-gse.png', name:'Penn GSE', big:'3rd year', lbl:'Teaching the capstone', p:'In the part-time <b>executive master\'s in education entrepreneurship</b>, part of the University of Pennsylvania.', scrawl:'back every year', mark:'under'},
    {a:'teach', ico:'ship', logo:'aspireship.png', name:'Aspireship', big:'10 leaders', lbl:'Nontechnical, in 4 weeks', p:'A hands-on AI cohort. <b>Two landed new jobs</b> along the way, and one built five skills and started a website in Claude Code.', scrawl:'skills, then agents', mark:'under'},
    {a:'design', ico:'loop', logo:'transcend-network.png', name:'Transcend Network', big:'0 &rarr; 1', lbl:'Founders helped to product-market fit', p:'We supported founders in the program as they worked to find <b>product-market fit</b>.', scrawl:'test, learn, repeat', mark:'under'},
    {a:'teach', ico:'window', logo:'springboard.png', h:56, name:'Springboard', big:'5 cohorts', lbl:'Taught live, for enterprise', p:'Beyond the agentic course we designed: <b>2 cohorts</b> of intermediate AI and <b>3 cohorts</b> of AI for programmers, about 6 weeks each.', scrawl:'nontechnical and technical', mark:'under'}
  ];
  /* one component, several card sets: data-proof="learning" picks the set */
  var SETS={
    '':{cards:PROOF, tabs:AKEYS.map(function(k){ return [k,AREAS[k].name,STAMP[k]]; }), auto:true},
    systems:{cards:SYSTEMS, tabs:[['know','Knowledge and operations','Knowledge'],['gtm','GTM agents','GTM'],['prod','Products and prototyping','Product']], grid:true},
    learning:{cards:LEARNING, tabs:[['product','Product and strategy','Product'],['growth','Growth and funding','Growth']]},
    training:{cards:TRAINING, tabs:[['design','Programs we built','Program'],['teach','Where we teach','Teaching']]}
  };
  var TILT=[-1.3,.9,-.6,1.2,-.9,.5,-1.5,1,-.4,.8];

  function mountProof(root){
    var SET=SETS[root.getAttribute('data-proof')||'']||SETS[''], CARDS=SET.cards, STAMPS={};
    SET.tabs.forEach(function(t){ STAMPS[t[0]]=t[2]; });
    if(SET.grid) root.classList.add('pf-grid');
    var note=root.querySelector('figure');
    var filter='all', touched=false, hovering=false, inView=false, raf=0;
    root.innerHTML='<div class="pf-row"><div class="pf-tabs" role="tablist" aria-label="Filter results"></div>'
      +'<div class="pf-nav"><span class="pf-count" aria-live="polite"></span><button type="button" class="pf-prev" aria-label="Previous result">&larr;</button><button type="button" class="pf-next" aria-label="Next result">&rarr;</button></div></div>'
      +'<div class="pf-track" tabindex="0" aria-label="Results, one row. Use the arrow keys to move."></div>';
    var tabs=root.querySelector('.pf-tabs'), track=root.querySelector('.pf-track'), count=root.querySelector('.pf-count');
    tabs.innerHTML=[['all','All '+CARDS.length]].concat(SET.tabs)
      .map(function(t){ return '<button type="button" role="tab" data-f="'+t[0]+'">'+t[1]+'</button>'; }).join('');

    function card(c,i){
      return '<article class="pf-card" data-a="'+c.a+'" style="--r:'+TILT[i%TILT.length]+'deg">'
        +'<span class="pf-tape" aria-hidden="true"></span><span class="pf-stamp">'+STAMPS[c.a]+'</span>'
        +'<div class="pf-ico" aria-hidden="true">'+ink(ICON[c.ico])+'</div>'
        +(c.logo?'<img class="pf-logo'+(c.sq?' sq':'')+'" src="/assets/logos/'+c.logo+'"'+(c.h?' style="height:'+c.h+'px;margin:-8px 0 4px -4px"':'')+' alt="'+(c.sq?'':c.name)+'" onerror="this.outerHTML=\'<div class=pf-name>\'+this.alt+\'</div>\'">':'')
        +(c.name&&(!c.logo||c.sq)?'<div class="pf-name">'+c.name+'</div>':'')
        +'<div class="pf-big">'+c.big+MARK[c.mark]+'</div>'
        +'<div class="pf-lbl">'+c.lbl+'</div><p>'+c.p+'</p>'
        +'<div class="pf-scrawl">&larr; '+c.scrawl+'</div></article>';
    }
    function gap(){ return parseFloat(getComputedStyle(track).columnGap)||0; }
    function cardW(){ var c=track.firstElementChild; return c ? c.getBoundingClientRect().width+gap() : track.clientWidth; }
    function measure(){
      var w=cardW(), total=track.children.length;
      var per=Math.max(1,Math.round((track.clientWidth+gap())/w));
      var first=Math.min(Math.round(track.scrollLeft/w),Math.max(0,total-per));
      var last=Math.min(total,first+per);
      count.textContent=(per===1||last===first+1 ? (first+1) : (first+1)+'–'+last)+' of '+total;
    }
    /* quick repeat clicks count from where the last one is heading, so no step is lost */
    var target=null, tmr=0;
    function step(dir,byHand){
      if(byHand) touched=true;
      var w=cardW(), max=track.scrollWidth-track.clientWidth, cur=target!=null?target:track.scrollLeft, left;
      if(dir>0 && cur>=max-4) left=0;
      else if(dir<0 && cur<=4) left=max;
      else left=Math.max(0,Math.min(max,(Math.round(cur/w)+dir)*w));
      target=left; clearTimeout(tmr); tmr=setTimeout(function(){ target=null; },800);
      track.scrollTo({left:left,behavior:reduce?'auto':'smooth'});
    }
    function setFilter(k){
      filter=k;
      tabs.querySelectorAll('button').forEach(function(b){ var on=b.getAttribute('data-f')===k; b.classList.toggle('on',on); b.setAttribute('aria-selected',on); });
      track.innerHTML=CARDS.filter(function(c){ return k==='all'||c.a===k; }).map(card).join('');
      if(note&&(k==='all'||note.getAttribute('data-a')===k)) track.appendChild(note);
      target=null; track.scrollTo({left:0,behavior:'auto'}); measure();
      requestAnimationFrame(function(){ track.scrollTo({left:0,behavior:'auto'}); measure(); });
    }
    tabs.querySelectorAll('button').forEach(function(b){ b.addEventListener('click',function(){ touched=true; setFilter(b.getAttribute('data-f')); }); });
    root.querySelector('.pf-prev').addEventListener('click',function(){ step(-1,true); });
    root.querySelector('.pf-next').addEventListener('click',function(){ step(1,true); });
    track.addEventListener('scroll',function(){ if(!raf) raf=requestAnimationFrame(function(){ raf=0; measure(); }); },{passive:true});
    ['pointerdown','wheel','touchstart'].forEach(function(ev){ track.addEventListener(ev,function(){ touched=true; },{passive:true}); });
    track.addEventListener('keydown',function(e){ if(e.key==='ArrowRight'){ e.preventDefault(); step(1,true); } if(e.key==='ArrowLeft'){ e.preventDefault(); step(-1,true); } });
    root.addEventListener('mouseenter',function(){ hovering=true; });
    root.addEventListener('mouseleave',function(){ hovering=false; });
    if(SET.auto) document.addEventListener('lbd:area',function(e){ if(e.detail!==filter) setFilter(e.detail); });
    if(window.ResizeObserver) new ResizeObserver(measure).observe(track);
    if(window.IntersectionObserver) new IntersectionObserver(function(es){ es.forEach(function(e){ inView=e.isIntersecting; }); },{threshold:.5}).observe(track);
    /* moves over one card at a time until the visitor takes over */
    if(SET.auto && !reduce) setInterval(function(){
      if(touched||hovering||!inView||document.hidden||track.scrollWidth<=track.clientWidth+4) return;
      step(1);
    },4500);
    setFilter('all');
  }

  function init(){
    var b=document.querySelectorAll('[data-brain]'), p=document.querySelectorAll('[data-proof]');
    if(!b.length&&!p.length) return;
    filters();
    p.forEach(mountProof);
    b.forEach(mountBrain);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
