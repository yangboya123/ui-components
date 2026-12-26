/* Component-level remaster. Applied to the actual exported snippet, not gallery-only CSS.
   Adapted from the public frontend-design, UI/UX Pro Max and Ibelick UI Skills guidance.
   Original compositions, callbacks, colors and intentional visual effects remain available. */
(function(root){
  "use strict";
  const RULESET="craft-20261226";
  const profiles={
    "Buttons & actions":{id:"controls",base:13,body:12,meta:11,panel:292,radius:9,gap:8,shadow:"0 2px 6px #0f172a12"},
    "Inputs & forms":{id:"forms",base:14,body:13,meta:12,panel:320,radius:10,gap:8,shadow:"0 2px 8px #0f172a0d"},
    "Cards & media":{id:"media",base:14,body:13,meta:11,panel:316,radius:12,gap:8,shadow:"0 4px 14px #0f172a12"},
    "Data display":{id:"data",base:13,body:12,meta:11,panel:340,radius:8,gap:6,shadow:"0 1px 4px #0f172a12"},
    "Navigation":{id:"nav",base:13,body:12,meta:11,panel:308,radius:8,gap:6,shadow:"0 2px 8px #0f172a12"},
    "Overlays & feedback":{id:"feedback",base:14,body:13,meta:11,panel:320,radius:12,gap:8,shadow:"0 8px 24px #0f172a1c"},
    "Page sections":{id:"section",base:14,body:13,meta:11,panel:340,radius:12,gap:8,shadow:"0 3px 12px #0f172a10"},
    "Visual effects":{id:"effect",base:13,body:12,meta:11,panel:0,radius:0,gap:0},
    "Signature effects":{id:"effect",base:13,body:12,meta:11,panel:0,radius:0,gap:0}
  };
  const effectNames=/gradient|glow|neon|spark|aurora|magnetic|liquid|ripple|shimmer|glass|spotlight|hologra|particle|marquee|canvas|shader|3d|confetti|animation|particle|orbit|kinetic|elastic|animated|beam|iridescen|shine|tilt|parallax|skeuo|pixel|vortex|meteor|noise|grain|mask|typewriter|blur|lightning|skeleton/i;
  const hex=/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;
  const normalizeHex=v=>v.length===4?"#"+v.slice(1).split("").map(c=>c+c).join(""):v;
  const rgb=v=>normalizeHex(v).slice(1).match(/../g).map(x=>parseInt(x,16));
  const luminance=v=>rgb(v).map(c=>{c/=255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4}).reduce((a,x,i)=>a+x*[.2126,.7152,.0722][i],0);
  const ratio=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
  function accessible(fg,bg,target=4.5){
    if(!hex.test(fg)||!hex.test(bg)||ratio(fg,bg)>=target)return fg;
    const end=ratio("#000000",bg)>ratio("#ffffff",bg)?0:255,c=rgb(fg);
    for(let t=.025;t<=1.001;t+=.025){const x="#"+c.map(n=>Math.round(n+(end-n)*Math.min(t,1)).toString(16).padStart(2,"0")).join("");if(ratio(x,bg)>=target)return x}
    return end?"#ffffff":"#000000";
  }
  function splitDeclarations(body){
    const result=[];let start=0,quote="",escape=false,paren=0,comment=false;
    for(let i=0;i<body.length;i++){
      const ch=body[i],next=body[i+1];
      if(comment){if(ch==="*"&&next==="/"){comment=false;i++}continue}
      if(quote){if(escape)escape=false;else if(ch==="\\")escape=true;else if(ch===quote)quote="";continue}
      if(ch==="/"&&next==="*"){comment=true;i++;continue}
      if(ch==="'"||ch==='"'){quote=ch;continue}
      if(ch==="("||ch==="[")paren++;
      if(ch===")"||ch==="]")paren=Math.max(0,paren-1);
      if(ch===";"&&!paren){result.push({raw:body.slice(start,i),separator:";"});start=i+1}
    }
    result.push({raw:body.slice(start),separator:""});
    return result.map(d=>{const m=d.raw.match(/^(\s*)(--[\w-]+|[\w-]+)(\s*:\s*)([\s\S]*?)(\s*)$/);return m?{...d,m,prop:m[2],value:m[4]}:d});
  }
  function rewriteCSS(css,fn){
    const edits=[];let start=0,quote="",escape=false,comment=false,paren=0;const frames=[];
    for(let i=0;i<css.length;i++){
      const ch=css[i],next=css[i+1];
      if(comment){if(ch==="*"&&next==="/"){comment=false;i++}continue}
      if(quote){if(escape)escape=false;else if(ch==="\\")escape=true;else if(ch===quote)quote="";continue}
      if(ch==="/"&&next==="*"){comment=true;i++;continue}
      if(ch==="'"||ch==='"'){quote=ch;continue}
      if(ch==="("||ch==="["){paren++;continue}
      if(ch===")"||ch==="]"){paren=Math.max(0,paren-1);continue}
      if(paren)continue;
      if(ch==="{"){
        if(frames.length)frames[frames.length-1].child=true;
        frames.push({selector:css.slice(start,i).trim(),begin:i+1,child:false});start=i+1;
      }else if(ch==="}"){
        const block=frames.pop();if(!block){start=i+1;continue}
        if(!block.child&&!frames.some(f=>/@(?:-\w+-)?keyframes\b/i.test(f.selector))){
          const body=css.slice(block.begin,i),newBody=fn(block.selector,body);
          if(newBody!==body)edits.push({start:block.begin,end:i,text:newBody});
        }
        start=i+1;
      }else if(ch===";"&&!frames.length)start=i+1;
    }
    if(!edits.length)return css;
    let output="",offset=0;
    for(const e of edits){output+=css.slice(offset,e.start)+e.text;offset=e.end}
    return output+css.slice(offset);
  }
  const lastPart=selector=>selector.split(",").map(s=>s.trim().split(/\s+(?![^(]*\))/).pop()||"").join(" ");
  function classify(c,v) {
    const p=profiles[c.category]||profiles["Cards & media"];
    const protectedMotion=p.id==="effect"||effectNames.test(c.name+" "+v.name);
    const authored=v.refined||c.originalDesign||c.modern;
    return {p,protectedMotion,authored,rounded:/soft|rounded|pill|capsule/i.test(v.name),compact:/crisp|compact|small|tiny|dense/i.test(v.name)};
  }
  function reviseCSS(css,ctx,report){
    const {p,protectedMotion:effect,authored,rounded,compact}=ctx;
    return rewriteCSS(css,(selector,body)=>{
      if(!selector||selector.startsWith("@")||/^(\d+%|from|to)(\s*,|$)/.test(selector))return body;
      const ds=splitDeclarations(body),by=new Map(ds.filter(d=>d.prop).map(d=>[d.prop,d]));
      const val=k=>by.get(k)?.value?.trim()||"";
      function change(k,value,kind){const d=by.get(k);if(!d||d.value.trim()===value)return;d.value=value;d.edited=true;report[kind]=(report[kind]||0)+1}
      const tail=lastPart(selector),generic=/\.(?:cg-|bui-|ui-design-|ui-preview-)/.test(selector),shell=/^\.ui-preview-[\w-]+$/.test(selector);
      const rootToken=by.has("--surface")||by.has("--ink")||by.has("--accent");
      const interactive=/(^|[.:#_-])(?:btn|button|input|select|textarea|summary|action|primary|secondary)(?:$|[.:[#_ -])/i.test(tail)||/\b(button|input|select|textarea|summary)\b/.test(tail);
      const textRole=/(?:^|[.:#_-])(?:hint|helper|help|description|desc|sub|subtitle|caption|label|meta|muted|note|foot|detail|text|small|name|title|heading|headline|copy)(?:$|[.:[#_ -])/i.test(tail)||/^(?:p|h[1-6]|small|label|legend|figcaption)(?:$|[.:[#_ -])/.test(tail);
      const heading=/(?:^|[.:#_-])(?:heading|headline|title)(?:$|[.:[#_ -])/i.test(tail)||/^h[1-4]\b/.test(tail);
      const meta=/(?:^|[.:#_-])(?:meta|hint|helper|caption|note|small|foot|muted)(?:$|[.:[#_ -])/i.test(tail)||/^small\b/.test(tail);
      const panel=/(?:^|[.:#_-])(?:panel|card|dialog|sheet|modal|popover)(?:$|[.:[#_ -])/i.test(tail);
      const constrained=by.has("height")||by.has("max-height")||by.has("aspect-ratio")||/nowrap/.test(val("white-space"))||/absolute|fixed/.test(val("position"))||/^\d+(?:\.\d+)?px$/.test(val("line-height"));
      const bg=val("--surface");
      if(hex.test(bg)){
        for(const prop of ["--ink","--muted","--text","--text-muted"]){
          const color=val(prop);if(hex.test(color))change(prop,accessible(color,bg,4.5),"contrast");
        }
      }
      for(const token of ["--on-accent","--on"]){let fg=val(token),base=val("--accent");if(hex.test(fg)&&hex.test(base))change(token,accessible(fg,base,4.5),"contrast")}
      const fg=val("color"),background=val("background-color")||val("background");
      if((textRole||interactive||heading)&&!/:hover|:active|::before|::after/.test(selector)&&hex.test(fg)&&hex.test(background))change("color",accessible(fg,background,4.5),"contrast");
      // Preserve hand-authored motion and effect geometry; improve only static explanatory text.
      if(effect&&!authored&&textRole&&!constrained&&!by.has("animation")&&!by.has("animation-name")&&!/word|typewriter|marquee|ticker|glyph|headline|animated|mask|icon/i.test(tail)){
        const size=val("font-size").match(/^(\d+(?:\.\d+)?)px$/);
        if(size&&+size[1]>=9&&+size[1]<11.5)change("font-size",Math.min(11.5,+size[1]+1)+"px","typography");
        if(!heading&&/^1(?:\.[0-3])?$/.test(val("line-height")))change("line-height","1.45","typography");
      }
      if(!authored&&!effect){
        if(shell&&val("padding")==="20px")change("padding","12px","spacing");
        if(generic&&interactive&&!compact&&!/badge|chip|pill|icon|avatar|dot|xs|sm|step|key|mini/i.test(tail)&&/^(\d+(?:\.\d+)?)px$/.test(val("height"))){
          const height=parseFloat(val("height"));if(height>=18&&height<24)change("height","24px","layout");
          if(p.id==="forms"&&height>=26&&height<32&&/input|textarea|select|\.ip\b|field/i.test(tail))change("height","32px","layout");
        }
        if(generic&&textRole&&meta&&/^\.?\d+(?:\.\d+)?em$/.test(val("letter-spacing"))&&parseFloat(val("letter-spacing"))>.045)change("letter-spacing",".02em","typography");
        const size=val("font-size").match(/^(\d+(?:\.\d+)?)px$/);
        if(size&&!constrained&&!/icon|avatar|dot|badge|count|kbd|axis|tick|legend|chip|tag|pill|svg|code|pre/i.test(tail)&&(textRole||interactive)){
          const n=+size[1],min=heading?Math.min(16,p.base+1):meta?p.meta:interactive?Math.max(12,p.base-1):p.body;
          if(n<min&&n>=9)change("font-size",Math.min(min,n+1.5)+"px","typography");
        }
        if(rootToken&&generic&&by.has("font")&&!constrained){
          const font=val("font"),m=font.match(/(^|\s)(\d+(?:\.\d+)?)px\//);
          const desired=compact?Math.min(p.base,13):p.base;
          if(m&&+m[2]>=11&&+m[2]<desired)change("font",font.replace(m[0],m[1]+Math.min(desired,+m[2]+1)+"px/"),"typography");
        }
        if((textRole||heading)&&!constrained&&/^1(?:\.[0-3])?$/.test(val("line-height"))&&!heading)change("line-height","1.45","typography");
        if(generic&&panel&&!compact&&!constrained&&p.panel){
          const w=val("width"),m=w.match(/^min\(\s*(\d+)px\s*,\s*100%\s*\)$/)||w.match(/^min\(\s*100%\s*,\s*(\d+)px\s*\)$/);
          if(m&&+m[1]>=220&&+m[1]<p.panel)change("width","min(100%, "+Math.min(p.panel,+m[1]+40)+"px)","layout");
        }
        if(generic&&!rounded&&rootToken&&/^\d+px$/.test(val("--radius"))&&p.radius&&parseInt(val("--radius"),10)>p.radius+2)change("--radius",p.radius+"px","hierarchy");
        if(generic&&!rounded&&panel&&/^\d+px$/.test(val("border-radius"))&&p.radius&&parseInt(val("border-radius"),10)>=p.radius+5&&parseInt(val("border-radius"),10)<30)change("border-radius",(p.radius+2)+"px","hierarchy");
        if(generic&&p.shadow&&rootToken&&val("--shadow")&&/\d{2,}px/.test(val("--shadow"))&&!/inset|rgba\(/.test(val("--shadow"))){
          const strong=p.id==="feedback"||/\.dk|dark/i.test(selector);if(!strong)change("--shadow",p.shadow,"elevation");
        }
        if(generic&&panel&&p.shadow&&val("box-shadow")&&/\d{2,}px/.test(val("box-shadow"))&&!/var\(|inset|rgba\(|transparent/.test(val("box-shadow"))&&p.id!=="feedback")change("box-shadow",p.shadow,"elevation");
        if(generic&&panel&&val("backdrop-filter")&&/^blur\(/.test(val("backdrop-filter"))&&(hex.test(background)||/^var\(--surface\)$/.test(background)))change("backdrop-filter","none","elevation");
        if(generic&&!compact&&p.gap&&/^(?:\d+(?:\.\d+)?)px$/.test(val("gap"))&&/\.((?:stack|actions|form-row|fields|toolbar|controls|button-row|form-group|col|field-group|form-grid|button-group))(?:$|[.:[#_ -])/.test(tail)&&!constrained){
          let gap=parseFloat(val("gap"));if(gap>=3&&gap<p.gap)change("gap",Math.min(p.gap,gap+2)+"px","spacing");
        }
        if(interactive&&/^(?:all\s+)?(?:\d*\.?\d+)(?:ms|s)(?:\s+ease(?:-in|-out|-in-out)?)?$/.test(val("transition"))&&!/:hover|:active|::before|::after/.test(selector)){
          const duration=val("transition").match(/\d*\.?\d+(?:ms|s)/)?.[0]||"160ms";
          change("transition","background-color "+duration+",color "+duration+",border-color "+duration+",opacity "+duration+",transform "+duration,"motion");
        }
      }
      return ds.map(d=>d.edited?d.m[1]+d.prop+d.m[3]+d.value+d.m[5]+d.separator:d.raw+d.separator).join("");
    });
  }
  function scopeRules(selector,ctx,hasControls){
    const {p,protectedMotion:effect,authored}=ctx;
    let css=selector+" :where(h1,h2,h3,h4){text-wrap:balance}\n";
    if(!effect)css+=selector+" :where(p,figcaption){text-wrap:pretty}\n";
    if(p.id==="data")css+=selector+" :where(table,output,[role=progressbar],time){font-variant-numeric:tabular-nums}\n";
    if(!effect&&p.id==="forms")css+=selector+" :where(label,legend){overflow-wrap:anywhere}\n";
    if(!effect&&!authored)css+=selector+" :where(input:not([type=checkbox]):not([type=radio]):not([type=range]),textarea,select){min-inline-size:0}\n";
    if(hasControls){
      // Low specificity, preserving deliberately styled focus states and native semantics.
      css+=selector+" :where(button,a[href],input,textarea,select,summary,[role=button],[role=tab],[role=switch],[role=checkbox]):focus-visible{outline:2px solid currentColor;outline-offset:2px}\n";
      if(!effect)css+="@media(prefers-reduced-motion:reduce){"+selector+" :where(button,a,summary,input,textarea,select,[role=button],[role=tab]){transition-duration:.01ms!important}}\n";
    }
    return css;
  }
  function refine(c,v,html,options={}){
    const ctx=classify(c,v);
    const report={profile:ctx.p.id,authored:!!ctx.authored,protectedMotion:!!ctx.protectedMotion,contrast:0,typography:0,layout:0,spacing:0,hierarchy:0,elevation:0,motion:0,scoped:0};
    if(typeof html!=="string"||!html)return {html,report};
    const original=html;let n=0;
    html=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>|<style\b([^>]*)>([\s\S]*?)<\/style>/gi,(all,attrs,css)=>{
      if(css===undefined)return all;n++;return "<style"+attrs+">"+reviseCSS(css,ctx,report)+"</style>";
    });
    // The caller passes its standalone exported wrapper, never a user's surrounding page.
    // A scoped marker is deterministic and does not affect the component's own classes or scripts.
    if(options.wrapper!==false){
      const id=("craft-"+c.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")+"-"+String(options.index??0)).replace(/-+/g,"-");
      const firstStyleEnd=html.trimStart().startsWith("<style")?html.indexOf("</style>")+8:0;
      const rest=html.slice(firstStyleEnd);
      const match=rest.match(/<div\b/);
      if(match){
        const pos=firstStyleEnd+match.index+4;
        html=html.slice(0,pos)+' data-ui-craft="'+id+'"'+html.slice(pos);
        const scope='[data-ui-craft="'+id+'"]';
        const controls=/<(?:button|a\b[^>]*href|input|textarea|select|summary)\b|role=["'](?:button|tab|switch|checkbox)/i.test(html);
        html+="\n<style>\n/* Component craft rules: scoped to this exported example. */\n"+scopeRules(scope,ctx,controls)+"</style>";
        report.scoped=1;
        if(ctx.protectedMotion&&/<style\b[^>]*>[\s\S]*?animation(?:-iteration-count)?\s*:[^;{}]*\binfinite\b/i.test(html)){
          // Pause CSS animation only after it has painted once, and resume on visibility.
          // Native media reduced-motion rules remain in charge of the initial appearance.
          html+="\n<style>"+scope+'[data-ui-craft-paused] *, '+scope+'[data-ui-craft-paused] *::before, '+scope+'[data-ui-craft-paused] *::after{animation-play-state:paused!important}</style>\n<script>(()=>{const r=document.querySelector('+JSON.stringify(scope)+');if(!r||typeof IntersectionObserver!=="function")return;let seen=true;function update(){r.toggleAttribute("data-ui-craft-paused",document.hidden||!seen)}const watch=new IntersectionObserver(entries=>{seen=entries[0].isIntersecting;update()});requestAnimationFrame(()=>watch.observe(r));document.addEventListener("visibilitychange",update);window.addEventListener("pagehide",()=>{watch.disconnect();document.removeEventListener("visibilitychange",update)},{once:true});})();<\/script>';
          report.motion++;
        }
      }
    }
    report.styles=n;report.changed=html!==original;return {html,report};
  }
  const api={version:RULESET,refine,classify};
  if(typeof module==="object"&&module.exports)module.exports=api;
  else root.UIComponentCraft=api;
})(typeof globalThis!=="undefined"?globalThis:this);
