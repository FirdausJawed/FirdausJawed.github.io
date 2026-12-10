/* ============================================================
   EDIT ONLY THIS BLOCK. Every link on the page is wired from it.
   A value left as '' renders as a muted "pending" row instead of
   a dead link, so nothing on the page ever 404s a recruiter.
   ============================================================ */
var CONTACT = {
  email: 'jawedfirdaus01@gmail.com',
  phone: '+919065020761'
};
var LINKS = {
  github:   'https://github.com/FirdausJawed',
  linkedin: 'https://www.linkedin.com/in/firdaus-jawed/',
  medium:   'https://medium.com/@firdaus-jawed',
  leetcode: 'https://leetcode.com/u/peplup_world/',
  resume:   'Firdaus_Jawed_Resume.pdf',
  gumroad:  'https://firdaus367.gumroad.com/'
};
/* Contact form delivery. Accepts a Web3Forms access key or a full Formspree URL;
   the provider is detected from the value's shape.

   This is a PUBLIC form id, not a secret. Web3Forms states so on the key's own
   page: it is designed to live in client-side code. It can do exactly one
   thing — post a message to this form, which is delivered to the owner's
   inbox. It grants no account access and reads nothing. A static site has no
   server to hide it behind, so there is nowhere else it could live.
   To revoke it, create a new key at web3forms.com and replace this line.

   >>> PASTE YOUR WEB3FORMS ACCESS KEY BETWEEN THE QUOTES BELOW <<<
   Everything else is wired; this is the only line left to fill. */
var FORM_KEY = '';

/* ---------- wire every link from the config above ---------- */
(function(){
  function prettyPhone(p){ return p.replace(/^(\+\d{2})(\d{5})(\d{5})$/,'$1 $2 $3'); }
  document.querySelectorAll('[data-link]').forEach(function(el){
    var k=el.getAttribute('data-link');
    var slot=el.querySelector('[data-slot]');
    if(k==='email'||k==='phone'){
      var v=CONTACT[k];
      if(!v){ el.remove(); return; }        // nothing set: drop the row, never show a placeholder
      el.href=(k==='email'?'mailto:':'tel:')+v;
      if(slot) slot.textContent=(k==='phone'?prettyPhone(v):v);
      el.removeAttribute('hidden');
      return;
    }
    var u=LINKS[k];
    if(!u){ el.remove(); return; }
    el.href=u;
  });

  /* Résumé: open the in-page viewer. The PDF stays a real href so right-click
     "save link as" and middle-click still work on the live site. */
  var wrap=document.getElementById('rwrap'), lastFocus=null;
  if(!wrap){                      // sub-pages carry no viewer: open the PDF itself
    document.querySelectorAll('a[data-link="resume"]').forEach(function(el){
      el.setAttribute('target','_blank'); el.setAttribute('rel','noopener');
    });
    return;
  }
  function openR(e){
    if(e){e.preventDefault();lastFocus=e.currentTarget;}
    wrap.classList.add('on');
    document.body.style.overflow='hidden';
    var c=wrap.querySelector('.rclose'); c&&c.focus();
  }
  function closeR(){
    wrap.classList.remove('on');
    document.body.style.overflow='';
    if(lastFocus&&lastFocus.focus) lastFocus.focus();
  }
  document.querySelectorAll('a[data-link="resume"]').forEach(function(el){
    el.removeAttribute('target'); el.addEventListener('click',openR);
  });
  wrap.querySelectorAll('[data-close]').forEach(function(el){ el.addEventListener('click',closeR); });
  addEventListener('keydown',function(e){ if(e.key==='Escape'&&wrap.classList.contains('on')) closeR(); });

  /* contact line inside the viewer, built from the config above */
  (function(){
    var line=document.getElementById('rcontact'); if(!line)return;
    function add(text,href){
      var n=document.createElement(href?'a':'span');
      n.textContent=text; if(href){n.href=href;if(/^https?:/.test(href)){n.target='_blank';n.rel='noopener';}}
      line.appendChild(n);
    }
    if(CONTACT.phone) add(CONTACT.phone.replace(/^(\+\d{2})(\d{5})(\d{5})$/,'$1 $2 $3'),'tel:'+CONTACT.phone);
    if(CONTACT.email) add(CONTACT.email,'mailto:'+CONTACT.email);
    [['GitHub','github'],['LinkedIn','linkedin'],['Medium','medium'],['LeetCode','leetcode']].forEach(function(p){
      if(LINKS[p[1]]) add(p[0],LINKS[p[1]]);
    });
  })();

  /* Inside an embedded preview the host refuses top-level navigation to the
     PDF, so say so instead of opening a blocked tab. On a normal domain
     (not framed) the link behaves as an ordinary PDF link. */
  var framed=(function(){try{return window.top!==window.self}catch(err){return true}})();
  var pdf=document.getElementById('rpdf');
  if(pdf&&framed){
    pdf.addEventListener('click',function(e){
      e.preventDefault();
      if(document.getElementById('rnote'))return;
      var n=document.createElement('div');
      n.id='rnote';
      n.style.cssText='margin:14px 30px 0;padding:12px 15px;border:1px solid var(--red-deep);background:rgba(122,12,21,.12);border-radius:8px;font-size:13.5px;color:var(--mute)';
      n.innerHTML='The PDF cannot be opened from inside an embedded preview. The full résumé is below, and the download works on the live site.';
      pdf.closest('.rtop').insertAdjacentElement('afterend',n);
    });
  }
})();

/* ---------- impact meters: correct at rest, grow once on first view ---------- */
(function(){
  var fills=document.querySelectorAll('.meter .fill');
  if(!fills.length)return;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  if(!('IntersectionObserver' in window))return;      // widths already correct in markup
  var io=new IntersectionObserver(function(es){
    es.forEach(function(en){
      if(!en.isIntersecting)return;
      var el=en.target, target=el.style.width;
      el.style.transition='none'; el.style.width='0';
      void el.offsetWidth;                            // force the reflow before restoring
      el.style.transition=''; el.style.width=target;
      io.unobserve(el);
    });
  },{threshold:.35});
  fills.forEach(function(f){ io.observe(f); });
})();

/* ---------- project accordion: one open at a time, first open at rest ---------- */
(function(){
  var items=document.querySelectorAll('.accitem');
  if(!items.length)return;
  items.forEach(function(item){
    var head=item.querySelector('.acchead');
    head.addEventListener('click',function(){
      var wasOpen=item.classList.contains('open');
      items.forEach(function(o){
        o.classList.remove('open');
        o.querySelector('.acchead').setAttribute('aria-expanded','false');
      });
      if(!wasOpen){ item.classList.add('open'); head.setAttribute('aria-expanded','true'); }
    });
  });
})();

/* ---------- product shelf: buttons + arrow keys drive a native scroller ---------- */
(function(){
  document.querySelectorAll('.shelfwrap').forEach(function(wrap){
    var shelf=wrap.querySelector('.shelf');
    var prev=wrap.querySelector('[data-shelf="prev"]');
    var next=wrap.querySelector('[data-shelf="next"]');
    if(!shelf)return;
    function step(dir){
      var card=shelf.querySelector('.cov');
      var by=card?card.getBoundingClientRect().width+16:300;
      shelf.scrollBy({left:dir*by,behavior:'smooth'});
    }
    function sync(){
      var max=shelf.scrollWidth-shelf.clientWidth-2;
      wrap.classList.toggle('static', max<=0);   // nothing to scroll: hide the arrows
      if(prev) prev.disabled = shelf.scrollLeft<=2;
      if(next) next.disabled = shelf.scrollLeft>=max;
    }
    prev&&prev.addEventListener('click',function(){step(-1)});
    next&&next.addEventListener('click',function(){step(1)});
    shelf.addEventListener('scroll',sync,{passive:true});
    shelf.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'){e.preventDefault();step(1)}
      if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}
    });
    addEventListener('resize',sync,{passive:true});
    sync();
  });
})();

/* ---------- code window tabs ---------- */
(function(){
  var tabs=document.querySelectorAll('.cwtab');
  if(!tabs.length)return;
  tabs.forEach(function(tab){
    tab.addEventListener('click',function(){
      var win=tab.closest('.codewin');
      win.querySelectorAll('.cwtab').forEach(function(t){ t.setAttribute('aria-selected', t===tab?'true':'false'); });
      win.querySelectorAll('.cwbody pre').forEach(function(p){ p.hidden = (p.id!==tab.getAttribute('data-pane')); });
    });
  });
})();

/* ---------- scroll progress ---------- */
(function(){
  var bar=document.getElementById('progress'),t=false;
  function upd(){
    var h=document.documentElement.scrollHeight-window.innerHeight;
    bar.style.width=(h>0?(window.scrollY/h)*100:0)+'%';t=false;
  }
  addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(upd);}},{passive:true});
  upd();
})();

/* ---------- 3D marquee ---------- */
(function(){
  var items=['Java','Spring Boot','Python','Kafka','Elasticsearch kNN','LangChain','LangGraph','RAG','OpenAI API','Redis','MongoDB','MySQL','Kubernetes','Docker','AWS','OCI','Grafana','Prometheus','JUnit','Tavern','Allure','C++','Microservices','HLD / LLD'];
  var hot={'Elasticsearch kNN':1,'LangGraph':1,'RAG':1,'Kafka':1,'OpenAI API':1};
  var t=document.getElementById('mtrack'),h='';
  if(!t)return;
  for(var k=0;k<2;k++) items.forEach(function(s){ h+='<span'+(hot[s]?' class="hot"':'')+'>'+s+'</span>'; });
  t.innerHTML=h;
})();

/* ---------- custom cursor ---------- */
(function(){
  if(matchMedia('(hover:none),(pointer:coarse)').matches)return;
  var d=document.getElementById('cur'),r=document.getElementById('curr');
  var x=innerWidth/2,y=innerHeight/2,rx=x,ry=y;
  addEventListener('pointermove',function(e){
    x=e.clientX;y=e.clientY;
    if(!document.body.classList.contains('pointing')) document.body.classList.add('pointing');
    d.style.transform='translate('+x+'px,'+y+'px)';
  },{passive:true});
  (function loop(){ rx+=(x-rx)*.16; ry+=(y-ry)*.16;
    r.style.transform='translate('+rx+'px,'+ry+'px)'; requestAnimationFrame(loop); })();
  document.querySelectorAll('a,button,.card,.proj,.prod').forEach(function(el){
    el.addEventListener('pointerenter',function(){r.classList.add('big')});
    el.addEventListener('pointerleave',function(){r.classList.remove('big')});
  });
})();

/* ---------- card tilt + cursor glare ---------- */
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  if(matchMedia('(hover:none)').matches)return;
  document.querySelectorAll('.card,.proj,.prod').forEach(function(el){
    var g=el.querySelector('.glare');
    el.addEventListener('pointermove',function(e){
      var b=el.getBoundingClientRect();
      var px=(e.clientX-b.left)/b.width, py=(e.clientY-b.top)/b.height;
      el.style.transform='perspective(900px) rotateY('+((px-.5)*7).toFixed(2)+'deg) rotateX('+((.5-py)*7).toFixed(2)+'deg) translateY(-4px)';
      if(g){ g.style.setProperty('--gx',(px*100).toFixed(1)+'%'); g.style.setProperty('--gy',(py*100).toFixed(1)+'%'); }
    });
    el.addEventListener('pointerleave',function(){el.style.transform=''});
  });
})();

/* ---------- portrait: pointer tilt + scroll-linked rotation ---------- */
(function(){
  var c=document.getElementById('pcard'), sec=document.getElementById('about');
  if(!c||!sec)return;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var tx=0,ty=0,cx=0,cy=0;
  if(!matchMedia('(hover:none)').matches){
    sec.addEventListener('pointermove',function(e){
      var b=c.getBoundingClientRect();
      tx=((e.clientX-(b.left+b.width/2))/Math.max(b.width,1))*13;
      ty=((e.clientY-(b.top+b.height/2))/Math.max(b.height,1))*-13;
    });
    sec.addEventListener('pointerleave',function(){tx=0;ty=0});
  }
  (function loop(){
    var b=c.getBoundingClientRect();
    var mid=(b.top+b.height/2-innerHeight/2)/innerHeight;
    var st=Math.max(-6,Math.min(6,mid*-9));
    cx+=(tx-cx)*.07; cy+=(ty-cy)*.07;
    c.style.transform='rotateY('+cx.toFixed(2)+'deg) rotateX('+(cy+st).toFixed(2)+'deg)';
    requestAnimationFrame(loop);
  })();
})();

/* ---------- magnetic buttons ---------- */
(function(){
  if(matchMedia('(hover:none)').matches)return;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  document.querySelectorAll('.btn').forEach(function(b){
    b.addEventListener('pointermove',function(e){
      var r=b.getBoundingClientRect();
      b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.17).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.3).toFixed(1)+'px)';
    });
    b.addEventListener('pointerleave',function(){b.style.transform=''});
  });
})();

/* ---------- hero: WebGL neural lattice (nodes + edges), canvas-2D fallback ---------- */
(function(){
  var cv=document.getElementById('gl'); if(!cv)return;
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var small=matchMedia('(max-width:700px)').matches;
  var N=small?90:170, LINK=small?.52:.44;

  var nd=[];
  for(var i=0;i<N;i++){
    var u=Math.random()*2-1, th=Math.random()*Math.PI*2, rr=Math.pow(Math.random(),.42), s=Math.sqrt(1-u*u);
    nd.push([rr*s*Math.cos(th)*1.55, rr*u*0.92, rr*s*Math.sin(th)*1.55]);
  }
  var pts=new Float32Array(N*3);
  nd.forEach(function(p,i){pts[i*3]=p[0];pts[i*3+1]=p[1];pts[i*3+2]=p[2];});
  var ed=[],MAXE=small?260:620;
  outer: for(var a=0;a<N;a++){
    for(var b=a+1;b<N;b++){
      var dx=nd[a][0]-nd[b][0],dy=nd[a][1]-nd[b][1],dz=nd[a][2]-nd[b][2];
      if(dx*dx+dy*dy+dz*dz < LINK*LINK){
        ed.push(nd[a][0],nd[a][1],nd[a][2],nd[b][0],nd[b][1],nd[b][2]);
        if(ed.length/6>=MAXE) break outer;
      }
    }
  }
  var lines=new Float32Array(ed);
  var mx=0,my=0,tmx=0,tmy=0;
  addEventListener('pointermove',function(e){tmx=e.clientX/innerWidth-.5;tmy=e.clientY/innerHeight-.5;},{passive:true});
  function size(){
    var dpr=Math.min(devicePixelRatio||1,2);
    cv.width=Math.max(1,Math.round(cv.clientWidth*dpr));
    cv.height=Math.max(1,Math.round(cv.clientHeight*dpr));
    return dpr;
  }
  var gl=null;
  try{ gl=cv.getContext('webgl',{alpha:true,antialias:true}); }catch(e){}

  if(gl){
    var DPR=Math.min(devicePixelRatio||1,2);
    var vs='attribute vec3 p;uniform float t;uniform vec2 m;uniform float a;varying float d;'+
      'void main(){float c=cos(t+m.x*1.1),s=sin(t+m.x*1.1);'+
      'vec3 q=vec3(p.x*c-p.z*s,p.y,p.x*s+p.z*c);'+
      'float c2=cos(m.y*0.55),s2=sin(m.y*0.55);'+
      'q=vec3(q.x,q.y*c2-q.z*s2,q.y*s2+q.z*c2);'+
      'float z=q.z+3.1;d=clamp((3.7-z)/2.4,0.0,1.0);'+
      'gl_Position=vec4(q.x/(z*a),q.y/z,0.0,1.0);'+
      'gl_PointSize=(1.4+d*3.2)*'+DPR.toFixed(2)+';}';
    var fs='precision mediump float;varying float d;uniform float pt;'+
      'void main(){float al;'+
      'if(pt>0.5){vec2 u=gl_PointCoord-0.5;float l=dot(u,u);if(l>0.25)discard;'+
      'al=smoothstep(0.25,0.02,l)*(0.26+d*0.74);}else{al=0.05+d*0.30;}'+
      'vec3 col=mix(vec3(0.40,0.05,0.08),vec3(1.0,0.19,0.25),d);'+
      'col=mix(col,vec3(1.0),pow(d,5.0)*0.7);'+
      'gl_FragColor=vec4(col,al);}';
    function sh(ty,src){var o=gl.createShader(ty);gl.shaderSource(o,src);gl.compileShader(o);return o;}
    var pr=gl.createProgram();
    gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));
    gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));
    gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){ gl=null; }
    else{
      gl.useProgram(pr);
      var bN=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,bN); gl.bufferData(gl.ARRAY_BUFFER,pts,gl.STATIC_DRAW);
      var bL=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,bL); gl.bufferData(gl.ARRAY_BUFFER,lines,gl.STATIC_DRAW);
      var loc=gl.getAttribLocation(pr,'p'); gl.enableVertexAttribArray(loc);
      var uT=gl.getUniformLocation(pr,'t'),uM=gl.getUniformLocation(pr,'m'),
          uA=gl.getUniformLocation(pr,'a'),uP=gl.getUniformLocation(pr,'pt');
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      var t0=performance.now(),running=true;
      function frame(now){
        if(!running)return;
        size(); gl.viewport(0,0,cv.width,cv.height);
        gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT);
        mx+=(tmx-mx)*.045; my+=(tmy-my)*.045;
        gl.uniform1f(uT,reduce?0.6:(now-t0)/11000);
        gl.uniform2f(uM,mx,my);
        gl.uniform1f(uA,Math.max(.55,cv.clientWidth/Math.max(1,cv.clientHeight))/1.4);
        gl.bindBuffer(gl.ARRAY_BUFFER,bL); gl.vertexAttribPointer(loc,3,gl.FLOAT,false,0,0);
        gl.uniform1f(uP,0.0); gl.drawArrays(gl.LINES,0,lines.length/3);
        gl.bindBuffer(gl.ARRAY_BUFFER,bN); gl.vertexAttribPointer(loc,3,gl.FLOAT,false,0,0);
        gl.uniform1f(uP,1.0); gl.drawArrays(gl.POINTS,0,N);
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
      if('IntersectionObserver' in window){
        new IntersectionObserver(function(es){
          es.forEach(function(en){
            if(en.isIntersecting){ if(!running){running=true;requestAnimationFrame(frame);} }
            else running=false;
          });
        },{threshold:0}).observe(cv);
      }
    }
  }

  if(!gl){
    var ctx=cv.getContext('2d'); if(!ctx)return;
    function f2(now){
      var dpr=size(); ctx.setTransform(dpr,0,0,dpr,0,0);
      var w=cv.clientWidth,h=cv.clientHeight;
      ctx.clearRect(0,0,w,h);
      var ang=reduce?0.6:now/11000,c=Math.cos(ang),s=Math.sin(ang);
      mx+=(tmx-mx)*.045;
      function proj(p){
        var rx=p[0]*c-p[2]*s, rz=p[0]*s+p[2]*c, zz=rz+3.1;
        return [w/2+(rx/zz)*w*0.33-mx*24, h/2+(p[1]/zz)*h*0.5, Math.max(0,Math.min(1,(3.7-zz)/2.4))];
      }
      ctx.lineWidth=1;
      for(var i=0;i<lines.length;i+=6){
        var A=proj([lines[i],lines[i+1],lines[i+2]]), B=proj([lines[i+3],lines[i+4],lines[i+5]]);
        var d=(A[2]+B[2])/2;
        ctx.strokeStyle='rgba('+Math.round(102+153*d)+','+Math.round(13+35*d)+','+Math.round(20+45*d)+','+(0.05+d*0.28)+')';
        ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);ctx.stroke();
      }
      for(var k=0;k<N;k++){
        var P=proj([pts[k*3],pts[k*3+1],pts[k*3+2]]),r=1+P[2]*2.2;
        ctx.fillStyle='rgba('+Math.round(102+153*P[2])+','+Math.round(13+35*P[2])+','+Math.round(20+45*P[2])+','+(0.26+P[2]*0.7)+')';
        ctx.beginPath();ctx.arc(P[0],P[1],r,0,6.2832);ctx.fill();
      }
      requestAnimationFrame(f2);
    }
    requestAnimationFrame(f2);
  }
})();

/* ---------- contact form ---------- */
(function(){
  var form=document.getElementById('cform'), out=document.getElementById('formmsg');
  if(!form||!out)return;
  function addr(){ return CONTACT.email || 'the email address in CONTACT.email'; }
  function compose(){
    var d=new FormData(form);
    return 'To: '+addr()+'\nSubject: Role enquiry from '+(d.get('name')||'')+
      (d.get('company')?' ('+d.get('company')+')':'')+
      '\n\n'+(d.get('message')||'')+'\n\n— '+(d.get('name')||'')+'\n'+(d.get('email')||'');
  }
  /* say() builds nodes instead of parsing HTML. `lead` is ours and bold;
     `rest` and `detail` may contain text from the form provider, so they go
     in as text nodes and can never execute. */
  function say(lead, rest, detail){
    out.textContent='';
    var b=document.createElement('b'); b.textContent=lead; out.appendChild(b);
    if(rest) out.appendChild(document.createTextNode(' '+rest));
    if(detail){
      var code=document.createElement('code');
      code.style.cssText='color:var(--red);word-break:break-word';
      code.textContent=String(detail).slice(0,200);
      out.appendChild(document.createTextNode(' ('));
      out.appendChild(code);
      out.appendChild(document.createTextNode(')'));
    }
    out.classList.add('on');
  }

  var embedded=(function(){try{return window.top!==window.self}catch(err){return true}})();

  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(!form.checkValidity()){ say('Check the form.','Name, a valid email and a message are all required.'); return; }
    if(form.querySelector('[name=botcheck]').checked){ form.reset(); say('Thanks.'); return; }
    if(!FORM_KEY){
      say('The form is not connected yet.','Use “Copy as email text” and send it to '+addr()+', or click the email row.');
      return;
    }
    if(embedded){
      say('The form can’t submit from an embedded preview.','The frame blocks outbound requests; it works on the live site. For now use “Copy as email text” and write to '+addr()+'.');
      return;
    }
    var d=new FormData(form), btn=form.querySelector('button[type=submit]');
    btn.disabled=true; btn.textContent='Sending…';

    var req = /^https?:/.test(FORM_KEY)
      ? fetch(FORM_KEY,{method:'POST',headers:{'Accept':'application/json'},body:d})
      : fetch('https://api.web3forms.com/submit',{
          method:'POST',
          headers:{'Content-Type':'application/json','Accept':'application/json'},
          body:JSON.stringify({
            access_key:FORM_KEY,
            subject:'Portfolio enquiry from '+(d.get('name')||'someone'),
            from_name:'firdausjawed.github.io',
            name:d.get('name'), email:d.get('email'),
            company:d.get('company')||'—', message:d.get('message')
          })
        });

    req.then(function(r){
        return r.json().catch(function(){ return {success:r.ok}; }).then(function(j){
          if(!r.ok||j.success===false) throw new Error(j.message||('HTTP '+r.status));
          form.reset();
          say('Message sent.','It’s in Firdaus’s inbox — expect a reply within a day or two.');
        });
      })
      .catch(function(err){ say('That didn’t send.','Use “Copy as email text” and write to '+addr()+' directly.',err&&err.message); })
      .finally(function(){ btn.disabled=false; btn.textContent='Send message →'; });
  });

  document.getElementById('copymsg').addEventListener('click',function(){
    var b=this;
    try{
      navigator.clipboard.writeText(compose()).then(function(){
        b.textContent='Copied'; setTimeout(function(){b.textContent='Copy as email text';},1800);
      },function(){ say('Copy was blocked by the browser.','Write to '+addr()+' directly.'); });
    }catch(e){ say('Copy is unavailable here.','Write to '+addr()+' directly.'); }
  });
})();