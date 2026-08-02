const a={yellow:"#FFCF1C",black:"#0A0A0A",white:"#FFFFFF",grey:"#1A1A1A",light:"#F0F0F0"},h={logo:"Fredoka",head:"Space Grotesk",body:"Inter",hand:"Caveat"},p=e=>Math.round(e*1e3)/1e3,Ce=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),F=e=>Object.entries(e).filter(([,l])=>l!=null&&l!==""&&l!==!1).map(([l,t])=>`${l}="${String(t).replace(/"/g,"&quot;")}"`).join(" ");let Ne=null;const Oe=()=>Ne||=document.createElement("canvas").getContext("2d");function ke(e,{fs:l=16,ff:t=h.head,w:i=700,ls:n=0}={}){const o=Oe();return o.font=`${i} 100px "${t}", sans-serif`,"letterSpacing"in o&&(o.letterSpacing="0px"),o.measureText(String(e)).width/100*l+n*Math.max(0,String(e).length-1)}function he(e,l={}){const{maxWidth:t,min:i=.5}=l;let n=l.fs??16;if(!t)return n;let o=200;for(;n>i&&o-- >0&&ke(e,{...l,fs:n})>t;)n*=.97;return n}function b(e,l={}){const{x:t=0,y:i=0,fs:n=16,lh:o=1.1,ff:c=h.head,w:s=700,fill:r=a.white,stroke:d,sw:u,anchor:f="start",ls:g,rot:y,op:w,up:k=!1}=l,I=String(e).split(`
`).map((W,J)=>`<tspan x="${p(t)}" y="${p(i+J*n*o)}">${Ce(k?W.toLocaleUpperCase("fr"):W)}</tspan>`).join("");return`<text ${F({"font-family":c,"font-size":p(n),"font-weight":s,fill:r||"none",stroke:d,"stroke-width":u,"text-anchor":f,"letter-spacing":g!==void 0?p(g):void 0,opacity:w,transform:y?`rotate(${y} ${p(t)} ${p(i)})`:void 0,"xml:space":"preserve"})}>${I}</text>`}function x(e,l={}){const t=l.up?String(e).toLocaleUpperCase("fr"):String(e);return b(e,{...l,fs:he(t,l)})}function xe(e,l={}){const{x:t=0,y:i=0,fs:n=30,ff:o=h.head,w:c=700,ls:s=0,fill:r=a.black,bg:d=a.yellow,up:u=!0,pad:f=n*.16,rot:g=0,anchor:y="start"}=l,w=u?String(e).toLocaleUpperCase("fr"):String(e),k=he(w,{...l,fs:n}),R=ke(w,{fs:k,ff:o,w:c,ls:s}),I=y==="middle"?t-R/2:y==="end"?t-R:t,W=`<rect ${F({x:p(I-f),y:p(i-k*.79),width:p(R+f*2),height:p(k*1.02),rx:p(k*.08),fill:d})}/>`+b(e,{...l,fs:k,fill:r,anchor:y,up:u,lh:1});return g?`<g transform="rotate(${g} ${p(t)} ${p(i)})">${W}</g>`:W}function O(e,l={}){const{x:t=0,y:i=0,fs:n=30,lh:o=1.02,ff:c=h.head,w:s=700,base:r=a.white,accent:d=a.yellow,ls:u=0,anchor:f="start",maxWidth:g}=l;return e.map((y,w)=>{const k=i+w*n*o,R=y.mode||"fill",I={x:t,y:k,fs:n,ff:c,w:s,ls:u,anchor:f,up:!0,lh:1,maxWidth:g};return R==="outline"?x(y.t,{...I,fill:"none",stroke:r,sw:n*.022}):R==="marker"?xe(y.t,{...I,fill:a.black,bg:d}):x(y.t,{...I,fill:R==="accent"?d:r})}).join("")}function P(e={}){const{x:l,y:t,w:i,h:n,label:o,rot:c=-3,bg:s=a.yellow,fg:r=a.black,ff:d=h.head,ls:u=n*.05}=e,f=l+i/2,g=t+n/2,y=String(o).toLocaleUpperCase("fr"),w=he(y,{fs:e.fs??n*.52,ff:d,w:700,ls:u,maxWidth:i-n*.5});return`<g transform="rotate(${c} ${p(f)} ${p(g)})"><rect ${F({x:p(l),y:p(t),width:p(i),height:p(n),rx:p(n*.24),fill:s})}/>`+b(o,{x:f,y:g+w*.36,fs:w,ff:d,w:700,fill:r,anchor:"middle",ls:u,up:!0,lh:1})+"</g>"}function X(e={}){const{x:l=0,y:t=0,size:i=40,fg:n=a.white,accent:o=a.yellow,sub:c=null,subColor:s=null,subLs:r=i*.14}=e,d=i*.145;let u=`<g><rect ${F({x:p(l),y:p(t-i*.44),width:p(d),height:p(i*.44),rx:p(d/2),fill:n})}/><circle ${F({cx:p(l+d/2),cy:p(t-i*.605),r:p(i*.115),fill:o})}/>`+b("MPAKT",{x:l+d+i*.075,y:t,fs:i,ff:h.logo,w:700,fill:n,ls:i*.005,lh:1})+"</g>";return c&&(u+=b(c,{x:l,y:t+i*.34,fs:i*.155,ff:h.body,w:600,fill:s||n,ls:r,up:!0,lh:1})),u}function Le(e={}){const{x:l,y:t,w:i,h:n=i,src:o,chip:c=!1,pad:s=i*.07,rx:r=i*.055,chipFill:d=a.white}=e;let u="";return c&&(u+=`<rect ${F({x:p(l-s),y:p(t-s),width:p(i+s*2),height:p(n+s*2),rx:p(r),fill:d})}/>`),u+=`<image ${F({x:p(l),y:p(t),width:p(i),height:p(n),href:o,preserveAspectRatio:"xMidYMid meet"})}/>`,u}function A(e,l={}){const t=e.ratio||2,i=l.tone==="light"?e.logo:e.logoWhite;return Le({...l,h:l.w/t,src:i})}function L(e={}){const{x:l,y:t,w:i,h:n,rx:o=Math.min(i,n)*.06,fill:c=a.grey,stroke:s,sw:r}=e;return`<rect ${F({x:p(l),y:p(t),width:p(i),height:p(n),rx:p(o),fill:c,stroke:s,"stroke-width":r})}/>`}function T(e={}){const{x:l,y:t,w:i,h:n=1,fill:o=a.yellow,op:c}=e;return`<rect ${F({x:p(l),y:p(t),width:p(i),height:p(n),fill:o,opacity:c})}/>`}function G(e={}){const{cx:l,cy:t,rad:i,fill:n=a.yellow,op:o}=e;return`<circle ${F({cx:p(l),cy:p(t),r:p(i),fill:n,opacity:o})}/>`}function E(e={}){const{cx:l,cy:t,rad:i,fill:n=a.yellow,op:o}=e;return G({cx:l,cy:t,rad:i,fill:n,op:o})}function j(e={}){const{x:l,y:t,size:i,seed:n=7,fg:o=a.black,bg:c=a.white,cells:s=21}=e,r=i/s;let d=`<rect ${F({x:p(l),y:p(t),width:p(i),height:p(i),fill:c,rx:p(i*.04)})}/>`,u=n*9301+49297;const f=()=>(u=(u*9301+49297)%233280)/233280,g=(y,w)=>y<8&&w<8||y>s-9&&w<8||y<8&&w>s-9;for(let y=0;y<s;y++)for(let w=0;w<s;w++)g(y,w)||f()>.52&&(d+=`<rect ${F({x:p(l+y*r),y:p(t+w*r),width:p(r),height:p(r),fill:o})}/>`);for(const[y,w]of[[0,0],[s-7,0],[0,s-7]])d+=`<rect ${F({x:p(l+y*r),y:p(t+w*r),width:p(r*7),height:p(r*7),fill:o,rx:p(r)})}/><rect ${F({x:p(l+(y+1)*r),y:p(t+(w+1)*r),width:p(r*5),height:p(r*5),fill:c,rx:p(r*.7)})}/><rect ${F({x:p(l+(y+2)*r),y:p(t+(w+2)*r),width:p(r*3),height:p(r*3),fill:o,rx:p(r*.4)})}/>`;return d}function Y(e={}){const{x1:l,y1:t,x2:i,y2:n,color:o="rgba(255,255,255,.35)",dash:c="2 2",sw:s=.3}=e;return`<line ${F({x1:p(l),y1:p(t),x2:p(i),y2:p(n),stroke:o,"stroke-width":s,"stroke-dasharray":c})}/>`}function De(e,l,t,i){const n=Math.min(e,l);return`<g class="kit-guide" pointer-events="none"><rect ${F({x:p(t),y:p(t),width:p(e-t*2),height:p(l-t*2),fill:"none",stroke:"rgba(255,0,90,.55)","stroke-width":p(n*.002),"stroke-dasharray":`${p(n*.012)} ${p(n*.008)}`})}/>`+b(i,{x:t,y:t-n*.012,fs:n*.022,ff:h.body,w:600,fill:"rgba(255,0,90,.75)",lh:1})+"</g>"}function fe(e,l){const t=String(e).split(/\s+/),i=[];let n="";for(const o of t){if(!n.length){n=o;continue}(n+" "+o).length<=l?n+=" "+o:(i.push(n),n=o)}return n.length&&i.push(n),i.join(`
`)}const We=(e,l,t,i,n)=>T({x:0,y:l,w:e,h:t,fill:a.yellow})+x(`${i.site}  ·  ${i.phone}  ·  ${i.city}`,{x:e/2,y:l+t*.63,fs:n,ff:h.head,w:700,fill:a.black,anchor:"middle",ls:n*.12,up:!0,lh:1,maxWidth:e*.9}),B=(e,l)=>x(e.join("  ·  "),{up:!0,w:600,ff:h.body,...l}),me=(e,l)=>{const{x:t,y:i,fs:n,fill:o=a.black,gap:c=n*1.1}=l;return G({cx:t+n*.3,cy:i-n*.3,rad:n*.3})+x(e,{x:t+c,y:i,fs:n,ff:h.head,w:700,fill:o,up:!0,ls:n*.02,lh:1,maxWidth:l.maxWidth})},de=[{id:"affiche-a3",name:"Affiche A3",family:"Affiche",group:"print",tone:"sombre",unit:"mm",w:297,h:420,dpi:300,margin:14,dims:"297 × 420 mm — 300 DPI",note:"Fond perdu 3 mm à ajouter à l’impression. Quadri sur couché mat 170 g.",fields:[{key:"kicker",label:"Étiquette",value:"AGENCE DE COM DIGITALE"},{key:"l1",label:"Titre — ligne 1",value:"ON NE FAIT"},{key:"l2",label:"Titre — ligne 2 (contour)",value:"PAS DU BRUIT."},{key:"l3",label:"Titre — ligne 3",value:"ON FAIT DE"},{key:"l4",label:"Titre — ligne 4 (jaune)",value:"L’IMPAKT."},{key:"accent",label:"Accent manuscrit",value:"créons ensemble !"}],build:({c:e,a:l,ag:t})=>`
            <rect width="297" height="420" fill="${a.black}"/>
            ${E({cx:272,cy:30,rad:54})}
            ${E({cx:24,cy:300,rad:44,fill:a.grey})}
            ${P({x:20,y:26,w:120,h:13.5,label:e.kicker,fs:6.1})}
            ${O([{t:e.l1},{t:e.l2,mode:"outline"},{t:e.l3},{t:e.l4,mode:"accent"}],{x:20,y:172,fs:29,lh:1.04,ls:-.4,maxWidth:257})}
            ${b(e.accent,{x:22,y:292,fs:15,ff:h.hand,w:700,fill:a.yellow,rot:-3,lh:1})}
            ${T({x:20,y:312,w:257,h:.8})}
            ${B(t.services,{x:20,y:322,fs:6.2,fill:a.light,ls:1.1,maxWidth:257})}
            ${A(l,{x:20,y:344,w:92})}
            ${b(`${t.phone}
${t.email}
${t.site}`,{x:277,y:356,fs:6.4,lh:1.55,ff:h.body,w:400,fill:a.light,anchor:"end"})}
            ${We(297,404,16,t,6.4)}
        `},{id:"affiche-a3-claire",name:"Affiche A3 — fond blanc",family:"Affiche",group:"print",tone:"clair",unit:"mm",w:297,h:420,dpi:300,margin:14,dims:"297 × 420 mm — 300 DPI",note:"Version claire, plus économe en encre. Idéale en affichage intérieur et vitrine.",fields:[{key:"kicker",label:"Étiquette",value:"MARTINIQUE · DEPUIS 2024"},{key:"l1",label:"Titre — ligne 1",value:"VOTRE MARQUE"},{key:"l2",label:"Titre — ligne 2 (surlignée)",value:"MÉRITE MIEUX"},{key:"l3",label:"Titre — ligne 3",value:"QU’UN LOGO."},{key:"accent",label:"Accent manuscrit",value:"on s’occupe de tout"}],build:({c:e,a:l,ag:t})=>`
            <rect width="297" height="420" fill="${a.white}"/>
            ${E({cx:276,cy:26,rad:50})}
            ${E({cx:18,cy:250,rad:30,fill:"#F2F2F2"})}
            ${P({x:20,y:28,w:122,h:13.5,label:e.kicker,fs:5.6,bg:a.black,fg:a.yellow})}
            ${O([{t:e.l1},{t:e.l2,mode:"marker"},{t:e.l3}],{x:20,y:176,fs:28,lh:1.24,base:a.black,maxWidth:250})}
            ${b(e.accent,{x:22,y:268,fs:15,ff:h.hand,w:700,fill:a.black,rot:-3,lh:1})}
            ${T({x:20,y:286,w:257,h:.8,fill:a.black})}
            ${B(t.services,{x:20,y:296,fs:6.2,fill:a.black,ls:1.1,maxWidth:257})}
            ${j({x:224,y:312,size:44,bg:a.white,fg:a.black})}
            ${b(`SCANNEZ POUR
VOTRE DEVIS`,{x:206,y:326,fs:5.4,lh:1.35,ff:h.head,w:700,fill:a.black,anchor:"end",up:!0})}
            ${L({x:0,y:372,w:297,h:48,rx:0,fill:a.black})}
            ${A(l,{x:20,y:378,w:70})}
            ${b(`${t.phone}
${t.site}`,{x:277,y:392,fs:6.4,lh:1.55,ff:h.body,w:600,fill:a.light,anchor:"end"})}
        `},{id:"flyer-a5-recto",name:"Flyer A5 — recto",family:"Flyer",group:"print",tone:"jaune",unit:"mm",w:148,h:210,dpi:300,margin:8,dims:"148 × 210 mm — 300 DPI",note:"Recto du flyer A5. Impression 350 g, pelliculage mat conseillé.",fields:[{key:"kicker",label:"Étiquette",value:"MARTINIQUE"},{key:"l1",label:"Titre — ligne 1",value:"VOTRE MARQUE"},{key:"l2",label:"Titre — ligne 2",value:"MÉRITE"},{key:"l3",label:"Titre — ligne 3",value:"MIEUX QU’UN"},{key:"l4",label:"Titre — ligne 4 (contour)",value:"LOGO."},{key:"accent",label:"Accent manuscrit",value:"on s’occupe de tout"},{key:"cta",label:"Appel à l’action",value:"DEVIS GRATUIT EN 48 H"}],build:({c:e,a:l,ag:t})=>`
            <rect width="148" height="210" fill="${a.yellow}"/>
            ${E({cx:132,cy:20,rad:26,fill:a.black,op:.08})}
            ${P({x:12,y:14,w:52,h:9,label:e.kicker,fs:4.4,bg:a.black,fg:a.yellow})}
            ${O([{t:e.l1},{t:e.l2},{t:e.l3},{t:e.l4,mode:"outline"}],{x:12,y:60,fs:15.5,lh:1.05,base:a.black,ls:-.2,maxWidth:124})}
            ${b(e.accent,{x:13,y:124,fs:9.5,ff:h.hand,w:700,fill:a.black,rot:-3,lh:1})}
            ${T({x:12,y:134,w:124,h:.6,fill:a.black})}
            ${B(t.services,{x:12,y:142,fs:4.1,fill:a.black,ls:.6,maxWidth:124})}
            ${L({x:0,y:152,w:148,h:58,rx:0,fill:a.black})}
            ${A(l,{x:12,y:158,w:52})}
            ${P({x:12,y:192,w:82,h:10,label:e.cta,fs:4.6,rot:-2})}
            ${j({x:108,y:162,size:28,bg:a.white,fg:a.black})}
            ${b("SCANNEZ-MOI",{x:122,y:196,fs:3.2,ff:h.body,w:600,fill:a.light,anchor:"middle",ls:.6,lh:1})}
        `},{id:"flyer-a5-verso",name:"Flyer A5 — verso",family:"Flyer",group:"print",tone:"sombre",unit:"mm",w:148,h:210,dpi:300,margin:8,dims:"148 × 210 mm — 300 DPI",note:"Verso du flyer : détail des expertises et coordonnées.",fields:[{key:"title",label:"Titre",value:"NOS EXPERTISES"},{key:"s1",label:"Expertise 1",value:"Branding|Identité, logo, charte, positionnement."},{key:"s2",label:"Expertise 2",value:"Production vidéo|Tournage, montage, motion design."},{key:"s3",label:"Expertise 3",value:"Web design|Sites vitrines, e-commerce, refonte."},{key:"s4",label:"Expertise 4",value:"Stratégie digitale|Réseaux sociaux, contenu, publicité."}],build:({c:e,a:l,ag:t})=>{const n=[e.s1,e.s2,e.s3,e.s4].map(o=>String(o).split("|")).map(([o,c],s)=>{const r=62+s*26;return T({x:12,y:r-12,w:124,h:.35,fill:a.light,op:.25})+b(String(s+1).padStart(2,"0"),{x:12,y:r,fs:9,ff:h.head,w:700,fill:a.yellow,lh:1})+x(o||"",{x:30,y:r-1,fs:7.4,ff:h.head,w:700,fill:a.white,up:!0,ls:.2,lh:1,maxWidth:104})+b(fe(c||"",46),{x:30,y:r+6.5,fs:4.3,lh:1.35,ff:h.body,w:400,fill:a.light,op:.8})}).join("");return`
                <rect width="148" height="210" fill="${a.black}"/>
                ${E({cx:148,cy:210,rad:46,fill:a.grey})}
                ${b(e.title,{x:12,y:30,fs:12,ff:h.head,w:700,fill:a.white,up:!0,ls:-.2,lh:1})}
                ${T({x:12,y:35,w:26,h:1.4})}
                ${n}
                ${L({x:12,y:172,w:124,h:26,rx:4,fill:a.yellow})}
                ${X({x:19,y:187,size:11,fg:a.black,accent:a.white})}
                ${b(`${t.phone}
${t.email}`,{x:129,y:181,fs:4.4,lh:1.5,ff:h.body,w:600,fill:a.black,anchor:"end"})}
                ${x(t.site,{x:74,y:205,fs:4,ff:h.body,w:600,fill:a.light,anchor:"middle",ls:.8,up:!0,lh:1,maxWidth:124})}
            `}},{id:"flyer-a5-clair",name:"Flyer A5 — fond blanc",family:"Flyer",group:"print",tone:"clair",unit:"mm",w:148,h:210,dpi:300,margin:8,dims:"148 × 210 mm — 300 DPI",note:"Version claire : lisibilité maximale, impression plus économique.",fields:[{key:"kicker",label:"Étiquette",value:"OFFRE DE LANCEMENT"},{key:"l1",label:"Titre — ligne 1",value:"UN SITE QUI"},{key:"l2",label:"Titre — ligne 2 (surlignée)",value:"CONVERTIT"},{key:"l3",label:"Titre — ligne 3",value:"EN 3 SEMAINES."},{key:"b1",label:"Point 1",value:"Audit offert"},{key:"b2",label:"Point 2",value:"Design sur mesure"},{key:"b3",label:"Point 3",value:"Référencement inclus"},{key:"cta",label:"Appel à l’action",value:"DEVIS GRATUIT EN 48 H"}],build:({c:e,a:l,ag:t})=>`
            <rect width="148" height="210" fill="${a.white}"/>
            ${E({cx:140,cy:14,rad:30})}
            ${P({x:12,y:16,w:62,h:9.5,label:e.kicker,fs:4.2,bg:a.black,fg:a.yellow})}
            ${O([{t:e.l1},{t:e.l2,mode:"marker"},{t:e.l3}],{x:12,y:62,fs:14,lh:1.28,base:a.black,maxWidth:120})}
            ${[e.b1,e.b2,e.b3].map((i,n)=>me(i,{x:12,y:122+n*12,fs:6.4,maxWidth:110})).join("")}
            ${b("on s’occupe de tout",{x:13,y:172,fs:8.5,ff:h.hand,w:700,fill:a.black,rot:-3,lh:1})}
            ${j({x:108,y:118,size:28,bg:a.white,fg:a.black})}
            ${L({x:0,y:180,w:148,h:30,rx:0,fill:a.black})}
            ${A(l,{x:12,y:184,w:40})}
            ${P({x:68,y:188,w:68,h:9.5,label:e.cta,fs:3.9,rot:-2})}
            ${x(`${t.phone}  ·  ${t.site}`,{x:136,y:205,fs:3.4,ff:h.body,w:600,fill:a.light,anchor:"end",lh:1,maxWidth:68})}
        `},{id:"carte-recto",name:"Carte de visite — recto",family:"Carte de visite",group:"print",tone:"sombre",unit:"mm",w:85,h:55,dpi:300,margin:5,dims:"85 × 55 mm — 300 DPI",note:"Format standard européen. Papier 400 g, angles droits.",fields:[{key:"claim",label:"Signature",value:"AGENCE DE COM DIGITALE · MARTINIQUE"}],build:({c:e,a:l})=>`
            <rect width="85" height="55" fill="${a.black}"/>
            ${E({cx:82,cy:53,rad:16})}
            ${E({cx:4,cy:3,rad:9,fill:a.grey})}
            ${A(l,{x:10,y:13,w:52})}
            ${T({x:10,y:42,w:18,h:1})}
            ${x(e.claim,{x:10,y:49,fs:2.9,ff:h.body,w:600,fill:a.light,ls:.45,up:!0,lh:1,maxWidth:62})}
        `},{id:"carte-recto-claire",name:"Carte de visite — recto blanc",family:"Carte de visite",group:"print",tone:"clair",unit:"mm",w:85,h:55,dpi:300,margin:5,dims:"85 × 55 mm — 300 DPI",note:"Recto clair : le logo maître sur blanc, sa configuration de référence.",fields:[{key:"claim",label:"Signature",value:"AGENCE DE COM DIGITALE · MARTINIQUE"}],build:({c:e,a:l})=>`
            <rect width="85" height="55" fill="${a.white}"/>
            ${E({cx:83,cy:54,rad:15})}
            ${A(l,{x:10,y:13,w:52,tone:"light"})}
            ${T({x:10,y:42,w:18,h:1,fill:a.black})}
            ${x(e.claim,{x:10,y:49,fs:2.9,ff:h.body,w:600,fill:a.black,ls:.45,up:!0,lh:1,maxWidth:58})}
        `},{id:"carte-verso",name:"Carte de visite — verso",family:"Carte de visite",group:"print",tone:"jaune",unit:"mm",w:85,h:55,dpi:300,margin:5,dims:"85 × 55 mm — 300 DPI",note:"Verso nominatif : dupliquez le gabarit par collaborateur.",fields:[{key:"person",label:"Nom",value:"JIE’N ZAMON"},{key:"role",label:"Fonction",value:"Directeur de création"}],build:({c:e,ag:l})=>`
            <rect width="85" height="55" fill="${a.yellow}"/>
            ${E({cx:3,cy:52,rad:13,fill:a.black,op:.07})}
            ${X({x:8,y:15,size:9,fg:a.black,accent:a.white})}
            ${x(e.person,{x:8,y:30,fs:6.2,ff:h.head,w:700,fill:a.black,up:!0,ls:-.05,lh:1,maxWidth:62})}
            ${x(e.role,{x:8,y:35,fs:3.4,ff:h.body,w:400,fill:a.black,op:.75,lh:1,maxWidth:62})}
            ${T({x:8,y:39,w:14,h:.7,fill:a.black})}
            ${b(`${l.phone}
${l.email}
${l.site}`,{x:8,y:45,fs:3.2,lh:1.42,ff:h.body,w:600,fill:a.black})}
            ${G({cx:77,cy:47,rad:2.2,fill:a.black})}
        `},{id:"chevalet-a5",name:"Chevalet de table",family:"Chevalet",group:"print",tone:"sombre",unit:"mm",w:105,h:320,dpi:300,margin:8,dims:"105 × 320 mm (2 volets 105 × 148 + patte 24 mm)",note:"Pliage aux traits pointillés. Impression recto sur 350 g, rainage aux plis.",fields:[{key:"title",label:"Volet avant — titre",value:`SCANNEZ.
ON S’OCCUPE
DU RESTE.`},{key:"sub",label:"Volet avant — sous-titre",value:"Devis gratuit en 48 h"},{key:"back",label:"Volet arrière — titre",value:`BRANDING
VIDÉO
WEB`}],build:({c:e,a:l,ag:t})=>`
            <rect width="105" height="320" fill="${a.black}"/>

            <!-- Volet arrière (tête en bas : visible à l'envers une fois plié) -->
            <g transform="rotate(180 52.5 74)">
                ${O(String(e.back).split(`
`).map((i,n)=>({t:i,mode:n===1?"accent":"fill"})),{x:14,y:46,fs:13,lh:1.06,maxWidth:78})}
                ${T({x:14,y:96,w:22,h:1})}
                ${x(t.site,{x:14,y:108,fs:4.6,ff:h.body,w:600,fill:a.light,ls:.8,up:!0,lh:1,maxWidth:78})}
                ${X({x:14,y:132,size:9,fg:a.white,accent:a.yellow})}
            </g>

            ${Y({x1:0,y1:148,x2:105,y2:148})}

            <!-- Volet avant (face visible) -->
            ${E({cx:100,cy:156,rad:22})}
            ${P({x:12,y:158,w:46,h:9,label:"IMPAKT STUDIO",fs:4.2})}
            ${O(String(e.title).split(`
`).map((i,n)=>({t:i,mode:n===2?"accent":"fill"})),{x:12,y:194,fs:11.5,lh:1.08,maxWidth:82})}
            ${b(e.sub,{x:13,y:238,fs:8,ff:h.hand,w:700,fill:a.yellow,rot:-3,lh:1})}
            ${j({x:12,y:248,size:34,bg:a.white,fg:a.black})}
            ${b(`${t.phone}
${t.email}`,{x:93,y:258,fs:4.2,lh:1.5,ff:h.body,w:600,fill:a.light,anchor:"end"})}
            ${A(l,{x:54,y:268,w:40})}

            ${Y({x1:0,y1:296,x2:105,y2:296})}

            <!-- Patte de collage -->
            ${L({x:0,y:296,w:105,h:24,rx:0,fill:a.grey})}
            ${b("PATTE DE COLLAGE — NE PAS IMPRIMER DE VISUEL",{x:52.5,y:310,fs:3.2,ff:h.body,w:600,fill:a.light,op:.5,anchor:"middle",ls:.5,lh:1})}
        `},{id:"chevalet-a5-clair",name:"Chevalet de table — blanc",family:"Chevalet",group:"print",tone:"clair",unit:"mm",w:105,h:320,dpi:300,margin:8,dims:"105 × 320 mm (2 volets 105 × 148 + patte 24 mm)",note:"Version claire pour les tables de restaurant, comptoirs et salons lumineux.",fields:[{key:"title",label:"Volet avant — titre",value:`ON REND
VOTRE MARQUE
VISIBLE.`},{key:"sub",label:"Volet avant — sous-titre",value:"scannez, on vous rappelle"},{key:"back",label:"Volet arrière — titre",value:`BRANDING
VIDÉO
WEB`}],build:({c:e,a:l,ag:t})=>`
            <rect width="105" height="320" fill="${a.white}"/>

            <g transform="rotate(180 52.5 74)">
                ${O(String(e.back).split(`
`).map((i,n)=>({t:i,mode:n===1?"marker":"fill"})),{x:14,y:46,fs:13,lh:1.24,base:a.black,maxWidth:78})}
                ${T({x:14,y:106,w:22,h:1,fill:a.black})}
                ${x(t.site,{x:14,y:110,fs:4.6,ff:h.body,w:600,fill:a.black,ls:.8,up:!0,lh:1,maxWidth:78})}
                ${A(l,{x:14,y:116,w:44,tone:"light"})}
            </g>

            ${Y({x1:0,y1:148,x2:105,y2:148,color:"rgba(0,0,0,.3)"})}

            ${E({cx:101,cy:154,rad:22})}
            ${P({x:12,y:158,w:46,h:9,label:"IMPAKT STUDIO",fs:4.2,bg:a.black,fg:a.yellow})}
            ${O(String(e.title).split(`
`).map((i,n)=>({t:i,mode:n===2?"marker":"fill"})),{x:12,y:194,fs:11,lh:1.26,base:a.black,maxWidth:82})}
            ${b(e.sub,{x:13,y:244,fs:7.5,ff:h.hand,w:700,fill:a.black,rot:-3,lh:1})}
            ${j({x:12,y:250,size:32,bg:a.white,fg:a.black})}
            ${b(`${t.phone}
${t.email}`,{x:93,y:258,fs:4.2,lh:1.5,ff:h.body,w:600,fill:a.black,anchor:"end"})}
            ${A(l,{x:54,y:268,w:40,tone:"light"})}

            ${Y({x1:0,y1:296,x2:105,y2:296,color:"rgba(0,0,0,.3)"})}
            ${L({x:0,y:296,w:105,h:24,rx:0,fill:"#F2F2F2"})}
            ${b("PATTE DE COLLAGE — NE PAS IMPRIMER DE VISUEL",{x:52.5,y:310,fs:3.2,ff:h.body,w:600,fill:a.black,op:.45,anchor:"middle",ls:.5,lh:1})}
        `},{id:"kakemono",name:"Kakémono roll-up",family:"Grand format",group:"print",tone:"sombre",unit:"mm",w:850,h:2e3,dpi:100,margin:60,dims:"850 × 2000 mm — 100 DPI (grand format)",note:"Zone basse de 200 mm masquée par le mécanisme : aucun contenu essentiel sous 1800 mm.",fields:[{key:"l1",label:"Titre — ligne 1",value:"ON CRÉE"},{key:"l2",label:"Titre — ligne 2 (contour)",value:"DES MARQUES"},{key:"l3",label:"Titre — ligne 3 (jaune)",value:"QUI MARQUENT."},{key:"accent",label:"Accent manuscrit",value:"parlons de votre projet"}],build:({c:e,a:l,ag:t})=>`
            <rect width="850" height="2000" fill="${a.black}"/>
            ${E({cx:790,cy:120,rad:210})}
            ${E({cx:40,cy:1180,rad:150,fill:a.grey})}
            ${A(l,{x:60,y:90,w:360})}
            ${P({x:60,y:300,w:420,h:54,label:t.claim,fs:24})}
            ${O([{t:e.l1},{t:e.l2,mode:"outline"},{t:e.l3,mode:"accent"}],{x:60,y:620,fs:96,lh:1.05,ls:-2,maxWidth:730})}
            ${b(e.accent,{x:64,y:920,fs:62,ff:h.hand,w:700,fill:a.yellow,rot:-3,lh:1})}
            ${T({x:60,y:966,w:730,h:4})}
            ${[0,1,2,3].map(i=>{const n=1040+i*108;return b(String(i+1).padStart(2,"0"),{x:60,y:n,fs:44,ff:h.head,w:700,fill:a.yellow,lh:1})+x(t.services[i]||"",{x:160,y:n,fs:44,ff:h.head,w:700,fill:a.white,up:!0,ls:1,lh:1,maxWidth:630})}).join("")}
            ${L({x:60,y:1450,w:730,h:230,rx:24,fill:a.grey})}
            ${j({x:96,y:1486,size:158,bg:a.white,fg:a.black})}
            ${b(`SCANNEZ POUR
VOTRE DEVIS`,{x:290,y:1540,fs:34,lh:1.2,ff:h.head,w:700,fill:a.yellow,up:!0})}
            ${b(`${t.phone}
${t.email}
${t.site}`,{x:290,y:1620,fs:24,lh:1.45,ff:h.body,w:400,fill:a.light})}
            ${b("ZONE MASQUÉE PAR LE MÉCANISME",{x:425,y:1900,fs:20,ff:h.body,w:600,fill:a.light,op:.25,anchor:"middle",ls:4,lh:1})}
        `},{id:"kakemono-clair",name:"Kakémono roll-up — blanc",family:"Grand format",group:"print",tone:"clair",unit:"mm",w:850,h:2e3,dpi:100,margin:60,dims:"850 × 2000 mm — 100 DPI (grand format)",note:"Version claire : recommandée en stand éclairé et devant un mur sombre.",fields:[{key:"l1",label:"Titre — ligne 1",value:"ON CRÉE"},{key:"l2",label:"Titre — ligne 2 (surlignée)",value:"DES MARQUES"},{key:"l3",label:"Titre — ligne 3",value:"QUI MARQUENT."},{key:"accent",label:"Accent manuscrit",value:"parlons de votre projet"}],build:({c:e,a:l,ag:t})=>`
            <rect width="850" height="2000" fill="${a.white}"/>
            ${E({cx:810,cy:100,rad:200})}
            ${E({cx:20,cy:1240,rad:130,fill:"#F2F2F2"})}
            ${A(l,{x:60,y:110,w:360,tone:"light"})}
            ${P({x:60,y:320,w:420,h:54,label:t.claim,fs:24,bg:a.black,fg:a.yellow})}
            ${O([{t:e.l1},{t:e.l2,mode:"marker"},{t:e.l3}],{x:60,y:640,fs:94,lh:1.24,base:a.black,maxWidth:720})}
            ${b(e.accent,{x:64,y:985,fs:62,ff:h.hand,w:700,fill:a.black,rot:-3,lh:1})}
            ${T({x:60,y:1026,w:730,h:4,fill:a.black})}
            ${[0,1,2,3].map(i=>{const n=1100+i*100;return G({cx:76,cy:n-14,rad:15})+x(t.services[i]||"",{x:120,y:n,fs:42,ff:h.head,w:700,fill:a.black,up:!0,ls:1,lh:1,maxWidth:660})}).join("")}
            ${L({x:60,y:1480,w:730,h:240,rx:24,fill:a.black})}
            ${j({x:96,y:1520,size:158,bg:a.white,fg:a.black})}
            ${b(`SCANNEZ POUR
VOTRE DEVIS`,{x:290,y:1574,fs:34,lh:1.2,ff:h.head,w:700,fill:a.yellow,up:!0})}
            ${b(`${t.phone}
${t.email}
${t.site}`,{x:290,y:1654,fs:24,lh:1.45,ff:h.body,w:400,fill:a.light})}
            ${b("ZONE MASQUÉE PAR LE MÉCANISME",{x:425,y:1900,fs:20,ff:h.body,w:600,fill:a.black,op:.2,anchor:"middle",ls:4,lh:1})}
        `},{id:"banderole",name:"Banderole bâche",family:"Grand format",group:"print",tone:"sombre",unit:"mm",w:3e3,h:1e3,dpi:50,margin:120,dims:"3000 × 1000 mm — 50 DPI (lecture à distance)",note:"Bâche PVC 510 g avec œillets tous les 500 mm : garder 120 mm de marge franche.",fields:[{key:"l1",label:"Titre",value:"IMPAKT STUDIO"},{key:"l2",label:"Sous-titre",value:"BRANDING · VIDÉO · WEB · SOCIAL"}],build:({c:e,a:l,ag:t})=>`
            <rect width="3000" height="1000" fill="${a.black}"/>
            ${E({cx:2960,cy:40,rad:320})}
            ${E({cx:60,cy:960,rad:220,fill:a.grey})}
            ${A(l,{x:140,y:320,w:700})}
            ${T({x:900,y:260,w:5,h:480,fill:a.yellow})}
            ${x(e.l1,{x:980,y:470,fs:190,ff:h.head,w:700,fill:a.white,up:!0,ls:-4,lh:1,maxWidth:1900})}
            ${x(e.l2,{x:985,y:570,fs:62,ff:h.body,w:600,fill:a.yellow,up:!0,ls:8,lh:1,maxWidth:1900})}
            ${b(`${t.phone}   ·   ${t.site}`,{x:985,y:680,fs:58,ff:h.body,w:400,fill:a.light,lh:1})}
            ${[500,1e3,1500,2e3,2500].map(i=>G({cx:i,cy:30,rad:14,fill:a.light,op:.18})+G({cx:i,cy:970,rad:14,fill:a.light,op:.18})).join("")}
        `},{id:"sticker-rond",name:"Sticker rond",family:"Goodies",group:"print",tone:"sombre",unit:"mm",w:80,h:80,dpi:300,margin:6,dims:"Ø 80 mm — 300 DPI",note:"Découpe circulaire : prévoir 2 mm de débord. Vinyle mat.",fields:[{key:"ring",label:"Texte du cercle",value:"AGENCE DE COM · MARTINIQUE ·"}],build:({c:e,a:l})=>`
            <defs>
                <path id="ringPath" d="M 40 40 m -30 0 a 30 30 0 1 1 60 0 a 30 30 0 1 1 -60 0"/>
            </defs>
            <circle cx="40" cy="40" r="40" fill="${a.yellow}"/>
            <circle cx="40" cy="40" r="33.5" fill="${a.black}"/>
            <text font-family="${h.body}" font-size="3.5" font-weight="600" fill="${a.yellow}" letter-spacing="1.1">
                <textPath href="#ringPath" startOffset="2%">${String(e.ring).toLocaleUpperCase("fr")}</textPath>
            </text>
            ${A(l,{x:14,y:28,w:52})}
            ${G({cx:40,cy:62,rad:2})}
        `},{id:"badge",name:"Badge événement",family:"Événement",group:"print",tone:"sombre",unit:"mm",w:90,h:130,dpi:300,margin:7,dims:"90 × 130 mm — 300 DPI",note:"Porte-badge vertical : réserver les 18 mm hauts pour la fente du cordon.",fields:[{key:"person",label:"Nom",value:"JIE’N ZAMON"},{key:"role",label:"Fonction",value:"DIRECTEUR DE CRÉATION"},{key:"event",label:"Événement",value:"SALON DU NUMÉRIQUE · FDF 2026"}],build:({c:e,a:l})=>`
            <rect width="90" height="130" fill="${a.black}"/>
            <rect x="30" y="8" width="30" height="4" rx="2" fill="${a.grey}"/>
            ${E({cx:88,cy:128,rad:26})}
            ${A(l,{x:17,y:24,w:56})}
            ${T({x:20,y:58,w:50,h:.6,fill:a.light,op:.3})}
            ${x(e.person,{x:45,y:76,fs:8.4,ff:h.head,w:700,fill:a.white,anchor:"middle",up:!0,ls:-.1,lh:1,maxWidth:76})}
            ${x(e.role,{x:45,y:84,fs:3.6,ff:h.body,w:600,fill:a.yellow,anchor:"middle",ls:.6,up:!0,lh:1,maxWidth:76})}
            ${P({x:12,y:100,w:66,h:10,label:e.event,fs:3.4,rot:-2})}
            ${b("impakt-studio",{x:45,y:124,fs:3,ff:h.body,w:600,fill:a.light,op:.5,anchor:"middle",ls:1,up:!0,lh:1})}
        `},{id:"post-instagram",name:"Post Instagram 1:1",family:"Réseaux sociaux",group:"digital",tone:"sombre",unit:"px",w:1080,h:1080,margin:72,dims:"1080 × 1080 px",note:"Garder les textes à plus de 72 px des bords (recadrage du fil).",fields:[{key:"kicker",label:"Étiquette",value:"CONSEIL N°01"},{key:"l1",label:"Titre — ligne 1",value:"UN LOGO"},{key:"l2",label:"Titre — ligne 2 (contour)",value:"N’EST PAS"},{key:"l3",label:"Titre — ligne 3 (jaune)",value:"UNE MARQUE."},{key:"accent",label:"Accent manuscrit",value:"on t’explique →"}],build:({c:e,a:l,ag:t})=>`
            <rect width="1080" height="1080" fill="${a.black}"/>
            ${E({cx:1040,cy:60,rad:170})}
            ${E({cx:60,cy:1020,rad:120,fill:a.grey})}
            ${P({x:72,y:80,w:250,h:54,label:e.kicker,fs:25})}
            ${O([{t:e.l1},{t:e.l2,mode:"outline"},{t:e.l3,mode:"accent"}],{x:72,y:480,fs:122,lh:1.02,ls:-3,maxWidth:936})}
            ${b(e.accent,{x:78,y:790,fs:62,ff:h.hand,w:700,fill:a.yellow,rot:-3,lh:1})}
            ${T({x:72,y:860,w:936,h:3})}
            ${A(l,{x:72,y:900,w:260})}
            ${x(t.site,{x:1008,y:970,fs:30,ff:h.body,w:600,fill:a.light,anchor:"end",ls:2,up:!0,lh:1,maxWidth:520})}
        `},{id:"post-instagram-clair",name:"Post Instagram 1:1 — fond blanc",family:"Réseaux sociaux",group:"digital",tone:"clair",unit:"px",w:1080,h:1080,margin:72,dims:"1080 × 1080 px",note:"Version claire : idéale en alternance avec les posts sombres pour rythmer le fil.",fields:[{key:"kicker",label:"Étiquette",value:"CONSEIL N°02"},{key:"l1",label:"Titre — ligne 1",value:"VOTRE SITE"},{key:"l2",label:"Titre — ligne 2 (surlignée)",value:"DOIT VENDRE"},{key:"l3",label:"Titre — ligne 3",value:"PAS JUSTE PLAIRE."},{key:"accent",label:"Accent manuscrit",value:"on t’explique →"}],build:({c:e,a:l,ag:t})=>`
            <rect width="1080" height="1080" fill="${a.white}"/>
            ${E({cx:1050,cy:50,rad:165})}
            ${E({cx:40,cy:1040,rad:130,fill:"#F2F2F2"})}
            ${P({x:72,y:80,w:250,h:54,label:e.kicker,fs:25,bg:a.black,fg:a.yellow})}
            ${O([{t:e.l1},{t:e.l2,mode:"marker"},{t:e.l3}],{x:72,y:440,fs:104,lh:1.28,base:a.black,maxWidth:900})}
            ${b(e.accent,{x:78,y:800,fs:62,ff:h.hand,w:700,fill:a.black,rot:-3,lh:1})}
            ${T({x:72,y:862,w:936,h:3,fill:a.black})}
            ${A(l,{x:72,y:900,w:260,tone:"light"})}
            ${x(t.site,{x:1008,y:970,fs:30,ff:h.body,w:600,fill:a.black,anchor:"end",ls:2,up:!0,lh:1,maxWidth:520})}
        `},{id:"post-citation-clair",name:"Post citation 4:5 — fond blanc",family:"Réseaux sociaux",group:"digital",tone:"clair",unit:"px",w:1080,h:1350,margin:80,dims:"1080 × 1350 px (4:5)",note:"Le format portrait occupe le maximum d’écran dans le fil Instagram.",fields:[{key:"quote",label:"Citation",value:`Une marque forte,
c’est une promesse
qu’on tient.`},{key:"author",label:"Auteur",value:"JIE’N ZAMON"},{key:"role",label:"Fonction",value:"Directeur de création · IMPAKT STUDIO"}],build:({c:e,a:l,ag:t})=>{const i=String(e.quote).split(`
`);return`
                <rect width="1080" height="1350" fill="${a.white}"/>
                ${E({cx:1055,cy:1330,rad:190})}
                <!-- Guillemet en filigrane, posé derrière le texte -->
                ${b("“",{x:700,y:620,fs:460,ff:h.head,w:700,fill:a.yellow,op:.3,lh:1})}
                ${A(l,{x:80,y:84,w:230,tone:"light"})}
                ${i.map((n,o)=>x(n,{x:80,y:460+o*118,fs:84,ff:h.head,w:700,fill:a.black,up:!0,ls:-2,lh:1,maxWidth:920})).join("")}
                ${T({x:80,y:920,w:140,h:6,fill:a.black})}
                ${x(e.author,{x:80,y:1e3,fs:44,ff:h.head,w:700,fill:a.black,up:!0,ls:1,lh:1,maxWidth:900})}
                ${x(e.role,{x:80,y:1046,fs:28,ff:h.body,w:400,fill:a.black,op:.65,lh:1,maxWidth:900})}
                ${P({x:80,y:1150,w:300,h:70,label:"PARLONS-EN",fs:28,bg:a.black,fg:a.yellow})}
                ${x(`${t.phone}  ·  ${t.site}`,{x:1e3,y:1200,fs:26,ff:h.body,w:600,fill:a.black,anchor:"end",lh:1,maxWidth:560})}
            `}},{id:"story-instagram",name:"Story / Reel 9:16",family:"Réseaux sociaux",group:"digital",tone:"sombre",unit:"px",w:1080,h:1920,margin:150,dims:"1080 × 1920 px",note:"Zones sûres : 250 px en haut, 350 px en bas (interface Instagram).",fields:[{key:"kicker",label:"Étiquette",value:"NOUVEAU"},{key:"l1",label:"Titre — ligne 1",value:"TON SITE"},{key:"l2",label:"Titre — ligne 2 (jaune)",value:"EN 3"},{key:"l3",label:"Titre — ligne 3",value:"SEMAINES."},{key:"cta",label:"Appel à l’action",value:"SWIPE UP POUR TON DEVIS"}],build:({c:e,a:l,ag:t})=>`
            <rect width="1080" height="1920" fill="${a.black}"/>
            ${E({cx:1060,cy:300,rad:260})}
            ${E({cx:20,cy:1500,rad:200,fill:a.grey})}
            ${A(l,{x:90,y:250,w:300})}
            ${P({x:90,y:470,w:230,h:62,label:e.kicker,fs:28})}
            ${O([{t:e.l1},{t:e.l2,mode:"accent"},{t:e.l3,mode:"outline"}],{x:90,y:760,fs:132,lh:1.02,ls:-3,maxWidth:900})}
            ${T({x:90,y:1130,w:200,h:6})}
            ${B(t.services,{x:90,y:1200,fs:30,fill:a.light,ls:2,maxWidth:900})}
            ${b(`${t.phone}
${t.email}`,{x:90,y:1300,fs:34,lh:1.45,ff:h.body,w:400,fill:a.light,op:.85})}
            ${P({x:90,y:1480,w:620,h:90,label:e.cta,fs:34,rot:-2})}
            ${x(t.site,{x:540,y:1620,fs:32,ff:h.body,w:600,fill:a.light,anchor:"middle",ls:3,up:!0,lh:1,maxWidth:900})}
        `},{id:"story-instagram-clair",name:"Story / Reel 9:16 — fond blanc",family:"Réseaux sociaux",group:"digital",tone:"clair",unit:"px",w:1080,h:1920,margin:150,dims:"1080 × 1920 px",note:"Story claire : les stickers et sondages Instagram y ressortent mieux.",fields:[{key:"kicker",label:"Étiquette",value:"OFFRE DU MOIS"},{key:"l1",label:"Titre — ligne 1",value:"AUDIT DE"},{key:"l2",label:"Titre — ligne 2 (surlignée)",value:"VOTRE MARQUE"},{key:"l3",label:"Titre — ligne 3",value:"OFFERT."},{key:"b1",label:"Point 1",value:"Diagnostic complet"},{key:"b2",label:"Point 2",value:"Plan d’action écrit"},{key:"b3",label:"Point 3",value:"Sans engagement"},{key:"cta",label:"Appel à l’action",value:"ENVOYEZ-NOUS UN MESSAGE"}],build:({c:e,a:l,ag:t})=>`
            <rect width="1080" height="1920" fill="${a.white}"/>
            ${E({cx:1070,cy:240,rad:250})}
            ${E({cx:10,cy:1560,rad:190,fill:"#F2F2F2"})}
            ${A(l,{x:90,y:250,w:300,tone:"light"})}
            ${P({x:90,y:470,w:300,h:62,label:e.kicker,fs:26,bg:a.black,fg:a.yellow})}
            ${O([{t:e.l1},{t:e.l2,mode:"marker"},{t:e.l3}],{x:90,y:700,fs:112,lh:1.3,base:a.black,maxWidth:890})}
            ${[e.b1,e.b2,e.b3].map((i,n)=>me(i,{x:90,y:1130+n*90,fs:44,maxWidth:850})).join("")}
            ${T({x:90,y:1400,w:200,h:6,fill:a.black})}
            ${b("réponse en 48 h",{x:92,y:1470,fs:66,ff:h.hand,w:700,fill:a.black,rot:-2,lh:1})}
            ${P({x:90,y:1540,w:660,h:90,label:e.cta,fs:30,bg:a.black,fg:a.yellow,rot:-2})}
            ${x(`${t.phone}  ·  ${t.site}`,{x:540,y:1700,fs:32,ff:h.body,w:600,fill:a.black,anchor:"middle",ls:2,up:!0,lh:1,maxWidth:900})}
        `},{id:"banniere-linkedin",name:"Bannière LinkedIn",family:"Réseaux sociaux",group:"digital",tone:"sombre",unit:"px",w:1584,h:396,margin:40,dims:"1584 × 396 px",note:"Le logo de page LinkedIn recouvre le coin bas-gauche : rien d’essentiel sous x < 380 px.",fields:[{key:"l1",label:"Accroche",value:"ON NE FAIT PAS DU BRUIT."},{key:"l2",label:"Accroche (jaune)",value:"ON FAIT DE L’IMPAKT."}],build:({c:e,a:l,ag:t})=>`
            <rect width="1584" height="396" fill="${a.black}"/>
            ${E({cx:1560,cy:20,rad:210})}
            ${E({cx:200,cy:396,rad:130,fill:a.grey})}
            ${A(l,{x:460,y:60,w:250})}
            ${x(e.l1,{x:460,y:250,fs:52,ff:h.head,w:700,fill:a.white,up:!0,ls:-.5,lh:1,maxWidth:800})}
            ${x(e.l2,{x:460,y:306,fs:52,ff:h.head,w:700,fill:a.yellow,up:!0,ls:-.5,lh:1,maxWidth:800})}
            ${T({x:460,y:336,w:120,h:4})}
            ${x(`${t.site}  ·  ${t.phone}`,{x:1544,y:356,fs:26,ff:h.body,w:600,fill:a.light,anchor:"end",ls:1.5,up:!0,lh:1,maxWidth:620})}
            ${B(t.services,{x:1544,y:60,fs:24,fill:a.black,ls:2,anchor:"end",maxWidth:380})}
        `},{id:"banniere-linkedin-claire",name:"Bannière LinkedIn — fond blanc",family:"Réseaux sociaux",group:"digital",tone:"clair",unit:"px",w:1584,h:396,margin:40,dims:"1584 × 396 px",note:"Version claire, plus institutionnelle sur un profil LinkedIn.",fields:[{key:"l1",label:"Accroche",value:"BRANDING · VIDÉO · WEB"},{key:"l2",label:"Accroche (surlignée)",value:"EN MARTINIQUE"}],build:({c:e,a:l,ag:t})=>`
            <rect width="1584" height="396" fill="${a.white}"/>
            ${E({cx:1570,cy:10,rad:200})}
            ${E({cx:180,cy:396,rad:120,fill:"#F2F2F2"})}
            ${A(l,{x:460,y:56,w:250,tone:"light"})}
            ${x(e.l1,{x:460,y:250,fs:50,ff:h.head,w:700,fill:a.black,up:!0,ls:-.5,lh:1,maxWidth:780})}
            ${xe(e.l2,{x:460,y:320,fs:50,ff:h.head,w:700,ls:-.5,up:!0,maxWidth:780})}
            ${x(`${t.site}  ·  ${t.phone}`,{x:1544,y:356,fs:26,ff:h.body,w:600,fill:a.black,anchor:"end",ls:1.5,up:!0,lh:1,maxWidth:600})}
        `},{id:"signature-email",name:"Signature e-mail",family:"Digital",group:"digital",tone:"sombre",unit:"px",w:600,h:180,margin:16,dims:"600 × 180 px",note:"À insérer en image dans la signature. Exporter en ×2 pour les écrans Retina.",fields:[{key:"person",label:"Nom",value:"JIE’N ZAMON"},{key:"role",label:"Fonction",value:"Directeur de création"}],build:({c:e,a:l,ag:t})=>`
            <rect width="600" height="180" rx="14" fill="${a.black}"/>
            ${E({cx:592,cy:8,rad:62})}
            ${A(l,{x:24,y:56,w:160})}
            ${T({x:200,y:40,w:2,h:100,fill:a.yellow})}
            ${x(e.person,{x:226,y:66,fs:26,ff:h.head,w:700,fill:a.white,up:!0,ls:-.2,lh:1,maxWidth:350})}
            ${x(e.role,{x:226,y:88,fs:15,ff:h.body,w:600,fill:a.yellow,lh:1,maxWidth:350})}
            ${x(`${t.phone}  ·  ${t.email}`,{x:226,y:116,fs:14,ff:h.body,w:400,fill:a.light,op:.85,lh:1,maxWidth:350})}
            ${x(t.site,{x:226,y:138,fs:14,ff:h.body,w:600,fill:a.light,op:.6,lh:1,maxWidth:350})}
        `},{id:"signature-email-claire",name:"Signature e-mail — fond blanc",family:"Digital",group:"digital",tone:"clair",unit:"px",w:600,h:180,margin:16,dims:"600 × 180 px",note:"Version claire : se fond dans le corps blanc des messageries.",fields:[{key:"person",label:"Nom",value:"JIE’N ZAMON"},{key:"role",label:"Fonction",value:"Directeur de création"}],build:({c:e,a:l,ag:t})=>`
            <rect width="600" height="180" rx="14" fill="${a.white}"/>
            <rect x="0" y="0" width="600" height="180" rx="14" fill="none" stroke="#E6E6E6" stroke-width="2"/>
            ${E({cx:596,cy:4,rad:52})}
            ${A(l,{x:24,y:56,w:160,tone:"light"})}
            ${T({x:200,y:40,w:2,h:100,fill:a.yellow})}
            ${x(e.person,{x:226,y:66,fs:26,ff:h.head,w:700,fill:a.black,up:!0,ls:-.2,lh:1,maxWidth:340})}
            ${x(e.role,{x:226,y:88,fs:15,ff:h.body,w:600,fill:a.black,op:.7,lh:1,maxWidth:340})}
            ${x(`${t.phone}  ·  ${t.email}`,{x:226,y:116,fs:14,ff:h.body,w:400,fill:a.black,op:.8,lh:1,maxWidth:340})}
            ${x(t.site,{x:226,y:138,fs:14,ff:h.body,w:600,fill:a.black,op:.55,lh:1,maxWidth:340})}
        `},{id:"charte-planche",name:"Planche de charte A3",family:"Charte",group:"charte",tone:"sombre",unit:"mm",w:420,h:297,dpi:300,margin:22,dims:"420 × 297 mm — 300 DPI",note:"Récapitulatif de l’identité : à transmettre aux imprimeurs et partenaires.",fields:[{key:"title",label:"Titre",value:"CHARTE GRAPHIQUE"},{key:"version",label:"Version",value:"V1 · 2026"}],build:({c:e,a:l,brand:t,ag:i})=>{const n=t.colors.primary,o=t.colors.secondary,c=n.map((f,g)=>{const y=22+g*66;return L({x:y,y:88,w:58,h:52,rx:4,fill:f.hex,stroke:"rgba(255,255,255,.18)",sw:.3})+x(f.name,{x:y,y:150,fs:4.4,ff:h.head,w:700,fill:a.white,up:!0,ls:.2,lh:1,maxWidth:58})+b(f.hex,{x:y,y:157,fs:4.6,ff:h.body,w:600,fill:a.yellow,lh:1})+b(`RVB ${f.rgb}`,{x:y,y:163,fs:3.2,ff:h.body,w:400,fill:a.light,op:.7,lh:1})+b(`CMJN ${f.cmyk}`,{x:y,y:168,fs:3.2,ff:h.body,w:400,fill:a.light,op:.7,lh:1})}).join(""),s=o.map((f,g)=>{const y=22+g*48;return L({x:y,y:184,w:42,h:20,rx:3,fill:f.hex,stroke:"rgba(255,255,255,.18)",sw:.3})+x(f.name,{x:y,y:210,fs:3.1,ff:h.head,w:700,fill:a.white,up:!0,ls:.15,lh:1,maxWidth:44})+b(f.hex,{x:y,y:215,fs:3.1,ff:h.body,w:400,fill:a.light,op:.7,lh:1})}).join(""),r=t.fonts.map((f,g)=>{const y=96+g*34;return T({x:232,y:y-12,w:166,h:.3,fill:a.light,op:.2})+x(f.specimen,{x:232,y,fs:12,ff:f.family,w:700,fill:a.white,lh:1,maxWidth:166})+b(`${f.family} — ${f.weights}`,{x:232,y:y+8,fs:3.8,ff:h.head,w:700,fill:a.yellow,up:!0,ls:.5,lh:1})+b(fe(f.usage,62),{x:232,y:y+14,fs:3.1,lh:1.3,ff:h.body,w:400,fill:a.light,op:.7})}).join(""),d=t.logo.do.map(f=>`+  ${f}`).join(`
`),u=t.logo.dont.map(f=>`×  ${f}`).join(`
`);return`
                <rect width="420" height="297" fill="${a.black}"/>
                ${E({cx:418,cy:2,rad:44})}

                ${X({x:22,y:44,size:20,fg:a.white,accent:a.yellow,sub:i.claim,subColor:a.light})}
                ${P({x:300,y:26,w:98,h:13,label:e.title,fs:5.6})}
                ${b(e.version,{x:398,y:50,fs:3.6,ff:h.body,w:600,fill:a.light,op:.6,anchor:"end",ls:1,up:!0,lh:1})}
                ${T({x:22,y:62,w:376,h:.8})}

                ${b("01 — COULEURS",{x:22,y:78,fs:6,ff:h.head,w:700,fill:a.white,up:!0,ls:.6,lh:1})}
                ${c}
                ${b("SECONDAIRES",{x:22,y:179,fs:3.6,ff:h.head,w:700,fill:a.yellow,up:!0,ls:.8,lh:1})}
                ${s}

                ${b("02 — TYPOGRAPHIE",{x:232,y:78,fs:6,ff:h.head,w:700,fill:a.white,up:!0,ls:.6,lh:1})}
                ${r}

                ${T({x:22,y:228,w:376,h:.4,fill:a.light,op:.25})}
                ${b("03 — LOGO",{x:22,y:240,fs:6,ff:h.head,w:700,fill:a.white,up:!0,ls:.6,lh:1})}
                ${A(l,{x:26,y:250,w:62,tone:"light",chip:!0,pad:3,rx:3})}
                ${A(l,{x:104,y:250,w:62})}
                ${b("Sur fond clair",{x:26,y:288,fs:2.9,ff:h.body,w:400,fill:a.light,op:.6,lh:1})}
                ${b("Sur fond sombre",{x:104,y:288,fs:2.9,ff:h.body,w:400,fill:a.light,op:.6,lh:1})}
                ${b(d,{x:186,y:248,fs:3.2,lh:1.5,ff:h.body,w:400,fill:a.yellow})}
                ${b(u,{x:300,y:248,fs:3.2,lh:1.5,ff:h.body,w:400,fill:a.light,op:.6})}
                ${b(t.logo.clearspace,{x:22,y:293,fs:2.9,ff:h.body,w:400,fill:a.light,op:.45,lh:1})}
            `}},{id:"charte-planche-claire",name:"Planche de charte A3 — fond blanc",family:"Charte",group:"charte",tone:"clair",unit:"mm",w:420,h:297,dpi:300,margin:22,dims:"420 × 297 mm — 300 DPI",note:"Version imprimable de la charte : lisible en noir et blanc, économe en encre.",fields:[{key:"title",label:"Titre",value:"CHARTE GRAPHIQUE"},{key:"version",label:"Version",value:"V1 · 2026"}],build:({c:e,a:l,brand:t,ag:i})=>{const n=t.colors.primary,o=t.colors.secondary,c=n.map((d,u)=>{const f=22+u*66;return L({x:f,y:88,w:58,h:52,rx:4,fill:d.hex,stroke:"rgba(0,0,0,.15)",sw:.3})+x(d.name,{x:f,y:150,fs:4.4,ff:h.head,w:700,fill:a.black,up:!0,ls:.2,lh:1,maxWidth:58})+b(d.hex,{x:f,y:157,fs:4.6,ff:h.body,w:600,fill:a.black,lh:1})+b(`RVB ${d.rgb}`,{x:f,y:163,fs:3.2,ff:h.body,w:400,fill:a.black,op:.6,lh:1})+b(`CMJN ${d.cmyk}`,{x:f,y:168,fs:3.2,ff:h.body,w:400,fill:a.black,op:.6,lh:1})}).join(""),s=o.map((d,u)=>{const f=22+u*48;return L({x:f,y:184,w:42,h:20,rx:3,fill:d.hex,stroke:"rgba(0,0,0,.15)",sw:.3})+x(d.name,{x:f,y:210,fs:3.1,ff:h.head,w:700,fill:a.black,up:!0,ls:.15,lh:1,maxWidth:44})+b(d.hex,{x:f,y:215,fs:3.1,ff:h.body,w:400,fill:a.black,op:.6,lh:1})}).join(""),r=t.fonts.map((d,u)=>{const f=96+u*34;return T({x:232,y:f-12,w:166,h:.3,fill:a.black,op:.15})+x(d.specimen,{x:232,y:f,fs:12,ff:d.family,w:700,fill:a.black,lh:1,maxWidth:166})+b(`${d.family} — ${d.weights}`,{x:232,y:f+8,fs:3.8,ff:h.head,w:700,fill:a.black,up:!0,ls:.5,lh:1})+b(fe(d.usage,62),{x:232,y:f+14,fs:3.1,lh:1.3,ff:h.body,w:400,fill:a.black,op:.6})}).join("");return`
                <rect width="420" height="297" fill="${a.white}"/>
                ${E({cx:418,cy:2,rad:40})}

                ${A(l,{x:22,y:24,w:120,tone:"light"})}
                ${P({x:300,y:26,w:98,h:13,label:e.title,fs:5.6,bg:a.black,fg:a.yellow})}
                ${b(e.version,{x:398,y:50,fs:3.6,ff:h.body,w:600,fill:a.black,op:.6,anchor:"end",ls:1,up:!0,lh:1})}
                ${T({x:22,y:62,w:376,h:.8,fill:a.black})}

                ${b("01 — COULEURS",{x:22,y:78,fs:6,ff:h.head,w:700,fill:a.black,up:!0,ls:.6,lh:1})}
                ${c}
                ${b("SECONDAIRES",{x:22,y:179,fs:3.6,ff:h.head,w:700,fill:a.black,up:!0,ls:.8,lh:1})}
                ${s}

                ${b("02 — TYPOGRAPHIE",{x:232,y:78,fs:6,ff:h.head,w:700,fill:a.black,up:!0,ls:.6,lh:1})}
                ${r}

                ${T({x:22,y:228,w:376,h:.4,fill:a.black,op:.2})}
                ${b("03 — LOGO",{x:22,y:240,fs:6,ff:h.head,w:700,fill:a.black,up:!0,ls:.6,lh:1})}
                ${A(l,{x:26,y:250,w:62,tone:"light"})}
                ${L({x:98,y:244,w:74,h:40,rx:3,fill:a.black})}
                ${A(l,{x:104,y:250,w:62})}
                ${b("Sur fond clair",{x:26,y:290,fs:2.9,ff:h.body,w:400,fill:a.black,op:.6,lh:1})}
                ${b("Sur fond sombre",{x:104,y:290,fs:2.9,ff:h.body,w:400,fill:a.black,op:.6,lh:1})}
                ${b(t.logo.do.map(d=>`+  ${d}`).join(`
`),{x:186,y:248,fs:3.2,lh:1.5,ff:h.body,w:400,fill:a.black})}
                ${b(t.logo.dont.map(d=>`×  ${d}`).join(`
`),{x:300,y:248,fs:3.2,lh:1.5,ff:h.body,w:400,fill:a.black,op:.6})}
                ${b(t.logo.clearspace,{x:22,y:293,fs:2.9,ff:h.body,w:400,fill:a.black,op:.45,lh:1})}
            `}}],ve=e=>Object.fromEntries(e.fields.map(l=>[l.key,l.value])),K=window.__KIT__||{},Ue=[{family:"Fredoka",weight:600,file:"fredoka-latin-600-normal.woff2"},{family:"Fredoka",weight:700,file:"fredoka-latin-700-normal.woff2"},{family:"Space Grotesk",weight:400,file:"space-grotesk-latin-400-normal.woff2"},{family:"Space Grotesk",weight:700,file:"space-grotesk-latin-700-normal.woff2"},{family:"Inter",weight:400,file:"inter-latin-400-normal.woff2"},{family:"Inter",weight:600,file:"inter-latin-600-normal.woff2"},{family:"Caveat",weight:700,file:"caveat-latin-700-normal.woff2"}],_e=e=>{const l=new Uint8Array(e),t=32768;let i="";for(let n=0;n<l.length;n+=t)i+=String.fromCharCode.apply(null,l.subarray(n,n+t));return btoa(i)};async function Ee(e,l){const t=await fetch(e);if(!t.ok)throw new Error(`Ressource introuvable : ${e}`);const i=await t.arrayBuffer();return`data:${l};base64,${_e(i)}`}const ne=e=>new Promise((l,t)=>{const i=new Image;i.onload=()=>l(i),i.onerror=()=>t(new Error("Image illisible")),i.src=e});let ee=null;async function oe(){if(ee)return ee;const e=(K.assets?.fontsBase||"/fonts/kit/").replace(/\/?$/,"/");return ee=(await Promise.all(Ue.map(async t=>{const i=await Ee(e+t.file,"font/woff2");return`@font-face{font-family:'${t.family}';font-style:normal;font-weight:${t.weight};src:url(${i}) format('woff2');}`}))).join(""),ee}async function Ve(e,l=.015){const t=await ne(e),i=document.createElement("canvas");i.width=t.naturalWidth,i.height=t.naturalHeight;const n=i.getContext("2d");n.drawImage(t,0,0);const{data:o}=n.getImageData(0,0,i.width,i.height);let c=i.width,s=i.height,r=-1,d=-1;for(let w=0;w<i.height;w++)for(let k=0;k<i.width;k++)o[(w*i.width+k)*4+3]>8&&(k<c&&(c=k),k>r&&(r=k),w<s&&(s=w),w>d&&(d=w));if(r<0)return{src:e,ratio:i.width/i.height};const u=r-c+1,f=d-s+1,g=Math.round(Math.max(u,f)*l),y=document.createElement("canvas");return y.width=u+g*2,y.height=f+g*2,y.getContext("2d").drawImage(t,c,s,u,f,g,g,u,f),{src:y.toDataURL("image/png"),ratio:y.width/y.height}}async function je(){const e=await Ee(K.assets?.logo,"image/png"),{src:l,ratio:t}=await Ve(e),i=await Ge(l);return{logo:l,logoWhite:i,master:e,ratio:t}}async function Ge(e,l="#FFFFFF"){const t=await ne(e),i=document.createElement("canvas");i.width=t.naturalWidth,i.height=t.naturalHeight;const n=i.getContext("2d");n.drawImage(t,0,0);const o=[1,3,5].map(r=>parseInt(l.slice(r,r+2),16)),c=n.getImageData(0,0,i.width,i.height),s=c.data;for(let r=0;r<s.length;r+=4)s[r+3]<8||Math.max(s[r],s[r+1],s[r+2])<120&&(s[r]=o[0],s[r+1]=o[1],s[r+2]=o[2]);return n.putImageData(c,0,0),i.toDataURL("image/png")}async function pe(e,l="#0A0A0A"){const t=await ne(e),i=document.createElement("canvas");i.width=t.naturalWidth,i.height=t.naturalHeight;const n=i.getContext("2d");return n.drawImage(t,0,0),n.globalCompositeOperation="source-in",n.fillStyle=l,n.fillRect(0,0,i.width,i.height),i.toDataURL("image/png")}function re(e,l=1){if(e.unit==="mm"){const t=i=>Math.round(i/25.4*e.dpi*l);return[t(e.w),t(e.h)]}return[Math.round(e.w*l),Math.round(e.h*l)]}function Se(e,l=1){const[t,i]=re(e,l),n=e.unit==="mm"?` · ${Math.round(e.dpi*l)} DPI`:"";return`${t} × ${i} px${n}`}function se(e,l,t,i={}){const n=e.build({c:l,a:t,ag:K.agency||{},brand:K.brand||{}}),o=i.fontCss?`<style>${i.fontCss}</style>`:"",c=i.withGuides?De(e.w,e.h,e.margin,e.dims):"",s=i.width?` width="${i.width}" height="${i.height}"`:"";return`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${e.w} ${e.h}"${s} shape-rendering="geometricPrecision" text-rendering="geometricPrecision">`+o+n+c+"</svg>"}const te=16e3;async function Ie(e,l,t,i=null){const n=new Blob([e],{type:"image/svg+xml;charset=utf-8"}),o=URL.createObjectURL(n);try{const c=await ne(o),s=document.createElement("canvas");s.width=l,s.height=t;const r=s.getContext("2d");return r.imageSmoothingQuality="high",i&&(r.fillStyle=i,r.fillRect(0,0,l,t)),r.drawImage(c,0,0,l,t),s}finally{URL.revokeObjectURL(o)}}const Te=(e,l,t)=>new Promise((i,n)=>e.toBlob(o=>o?i(o):n(new Error("Rasterisation impossible")),l,t));async function He(e,l,t){const i=await Ie(e,l,t);return Te(i,"image/png")}async function Ae(e,l,t,i=1){let[n,o]=re(e,i),c=!1;if(Math.max(n,o)>te){const u=te/Math.max(n,o);n=Math.round(n*u),o=Math.round(o*u),c=!0}const s=await oe(),r=se(e,l,t,{fontCss:s,width:n,height:o});return{blob:await He(r,n,o),filename:`impakt-studio_${e.id}_${n}x${o}.png`,width:n,height:o,clamped:c}}function Be({jpeg:e,ptW:l,ptH:t,title:i,dpi:n}){const o=new TextEncoder,c=[];let s=0;const r=I=>{const W=typeof I=="string"?o.encode(I):I;c.push(W),s+=W.length},d=[],u=(I,W,J=null)=>{d[I]=s,r(`${I} 0 obj
${W}
`),J&&(r(`stream
`),r(J),r(`
endstream
`)),r(`endobj
`)};r(`%PDF-1.4
`),r(new Uint8Array([37,226,227,207,211,10]));const f=I=>(Math.round(I*1e3)/1e3).toString(),g=I=>String(I).replace(/([\\()])/g,"\\$1");u(1,"<< /Type /Catalog /Pages 2 0 R >>"),u(2,"<< /Type /Pages /Kids [3 0 R] /Count 1 >>"),u(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${f(l)} ${f(t)}] /TrimBox [0 0 ${f(l)} ${f(t)}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`),u(4,`<< /Type /XObject /Subtype /Image /Width ${e.width} /Height ${e.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${e.bytes.length} >>`,e.bytes);const y=`q
${f(l)} 0 0 ${f(t)} 0 0 cm
/Im0 Do
Q`;u(5,`<< /Length ${o.encode(y).length} >>`,y),u(6,`<< /Title (${g(i)}) /Creator (IMPAKT STUDIO — kit de communication) /Producer (impakt-studio · ${n} DPI) >>`);const w=s,k=I=>String(I).padStart(10,"0");let R=`xref
0 7
0000000000 65535 f 
`;for(let I=1;I<=6;I++)R+=`${k(d[I])} 00000 n 
`;return r(R),r(`trailer
<< /Size 7 /Root 1 0 R /Info 6 0 R >>
startxref
${w}
%%EOF
`),new Blob(c,{type:"application/pdf"})}async function Re(e,l,t,i=1){if(e.unit!=="mm")throw new Error("le PDF est réservé aux supports imprimés (formats en millimètres)");let[n,o]=re(e,i),c=!1;if(Math.max(n,o)>te){const w=te/Math.max(n,o);n=Math.round(n*w),o=Math.round(o*w),c=!0}const s=await oe(),r=se(e,l,t,{fontCss:s,width:n,height:o}),d=await Ie(r,n,o,"#FFFFFF"),u=await Te(d,"image/jpeg",.96),f=new Uint8Array(await u.arrayBuffer()),g=Math.round(n/(e.w/25.4));return{blob:Be({jpeg:{bytes:f,width:n,height:o},ptW:e.w/25.4*72,ptH:e.h/25.4*72,title:`IMPAKT STUDIO — ${e.name}`,dpi:g}),filename:`impakt-studio_${e.id}_${e.w}x${e.h}mm_${g}dpi.pdf`,dpi:g,width:n,height:o,clamped:c}}async function qe(e,l,t){const i=await oe(),[n,o]=re(e,1),c=se(e,l,t,{fontCss:i,width:n,height:o});return{blob:new Blob([c],{type:"image/svg+xml;charset=utf-8"}),filename:`impakt-studio_${e.id}.svg`}}function H(e,l){const t=URL.createObjectURL(e),i=document.createElement("a");i.href=t,i.download=l,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}const Z=e=>e<0?0:e>1?1:e,$=(e,l,t)=>Z((e-l)/t),U=e=>1-Math.pow(1-e,3),M=e=>e>=1?1:1-Math.pow(2,-10*e),q=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,z=e=>1+2.9*Math.pow(e-1,3)+1.9*Math.pow(e-1,2),ie=(e,l,t)=>e+(l-e)*t,m={yellow:"#FFCF1C",black:"#0A0A0A",white:"#FFFFFF",grey:"#1A1A1A",light:"#F0F0F0"};function ue(e,{fs:l,ff:t="Space Grotesk",w:i=700,ls:n=0}){e.font=`${i} ${l}px "${t}", sans-serif`,"letterSpacing"in e&&(e.letterSpacing=`${n}px`)}function v(e,l,t){const{x:i,y:n,fill:o=m.white,align:c="left",up:s=!1,alpha:r=1}=t;e.save(),e.globalAlpha*=r,ue(e,t),e.fillStyle=o,e.textAlign=c,e.textBaseline="alphabetic",e.fillText(s?String(l).toLocaleUpperCase("fr"):String(l),i,n),e.restore()}function ge(e,l,t){const{x:i,y:n,stroke:o=m.white,align:c="left",up:s=!1,alpha:r=1,sw:d}=t;e.save(),e.globalAlpha*=r,ue(e,t),e.strokeStyle=o,e.lineWidth=d??t.fs*.022,e.textAlign=c,e.textBaseline="alphabetic",e.strokeText(s?String(l).toLocaleUpperCase("fr"):String(l),i,n),e.restore()}function ze(e,l,t){e.save(),ue(e,t);const i=e.measureText(l).width;return e.restore(),i}function Qe(e,l,t,i,n,o,c){e.save(),e.beginPath(),e.roundRect?e.roundRect(l,t,i,n,o):e.rect(l,t,i,n),e.fillStyle=c,e.fill(),e.restore()}function N(e,l,t,i,n,o=1){e.save(),e.globalAlpha*=o,e.beginPath(),e.arc(l,t,Math.max(0,i),0,Math.PI*2),e.fillStyle=n,e.fill(),e.restore()}function Q(e,{x:l,y:t,w:i,h:n,label:o,fs:c=n*.5,rot:s=-3,bg:r=m.yellow,fg:d=m.black,alpha:u=1}){e.save(),e.globalAlpha*=u,e.translate(l+i/2,t+n/2),e.rotate(s*Math.PI/180),Qe(e,-i/2,-n/2,i,n,n*.24,r),v(e,o,{x:0,y:c*.36,fs:c,w:700,fill:d,align:"center",up:!0,ls:c*.1}),e.restore()}function ce(e,l,t){const{x:i,y:n,fs:o,fill:c=m.black,bg:s=m.yellow,up:r=!0,reveal:d=1,align:u="left",pad:f=o*.16,alpha:g=1}=t,y=r?String(l).toLocaleUpperCase("fr"):String(l),w=ze(e,y,t),k=u==="center"?i-w/2:u==="right"?i-w:i;e.save(),e.globalAlpha*=g,e.beginPath(),e.rect(k-f,n-o*.8,(w+f*2)*Z(d),o*1.04),e.fillStyle=s,e.fill(),e.restore(),v(e,l,{...t,fill:c,align:u,up:r,alpha:g})}function Ke(e,l,t,i,n,o=1){e.save(),e.globalAlpha*=o,e.beginPath();for(let c=0;c<10;c++){const s=Math.PI/5*c-Math.PI/2,r=c%2===0?i:i*.44;e[c?"lineTo":"moveTo"](l+Math.cos(s)*r,t+Math.sin(s)*r)}e.closePath(),e.fillStyle=n,e.fill(),e.restore()}function Me(e,l,t,i,n,o,c){if(!(i<=0||i>=1)){e.save();for(let s=0;s<3;s++){const r=Z(i-s*.14);r<=0||r>=1||(e.globalAlpha=(1-r)*.7,e.beginPath(),e.arc(l,t,U(r)*o,0,Math.PI*2),e.strokeStyle=n,e.lineWidth=c*(1-r),e.stroke())}e.restore()}}function ae(e,l,t){if(l<=0||l>=1)return;const i=(1-l)*t;e.translate(Math.sin(l*42)*i,Math.cos(l*33)*i*.6)}function D(e,l,t,i,n,o){if(!l)return;const c=Math.min(n/l.naturalWidth,o/l.naturalHeight),s=l.naturalWidth*c,r=l.naturalHeight*c;e.drawImage(l,t+(n-s)/2,i+(o-r)/2,s,r)}const Pe=[{id:"logo-impact",name:"Habillage logo — Impact",w:1920,h:1080,duration:4.6,fps:30,poster:1.2,ratio:"16:9",tone:"sombre",usage:"Générique d’ouverture et de fermeture des vidéos, bumper YouTube.",draw(e,l,t){const i=this.w,n=this.h,o=i/2,c=470;e.fillStyle=m.black,e.fillRect(0,0,i,n),N(e,120,980,320,m.grey,.9),N(e,1840,90,240,m.grey,.6),e.save(),ae(e,$(l,.95,.35),16);const s=M($(l,.05,.75));e.fillStyle=m.yellow,e.fillRect(0,c-160,i*s,320);const r=$(l,.5,.5);if(r>0){const g=ie(1.75,1,z(r));e.save(),e.globalAlpha=Math.min(1,r*3),e.translate(o,c),e.scale(g,g),D(e,t.logo,-380,-170,760,340),e.restore()}Me(e,o,c,$(l,.92,.9),m.black,620,16),e.restore();const d=$(l,1.3,.6);d>0&&v(e,t.ag.claim,{x:o,y:730-(1-U(d))*30,fs:40,ff:"Inter",w:600,fill:m.light,align:"center",ls:ie(30,10,U(d)),up:!0,alpha:d});const u=t.ag.services||[];u.forEach((g,y)=>{const w=$(l,2+y*.22,.5);if(w<=0)return;const R=i/(u.length+1)*(y+1),I=880+(1-M(w))*70;N(e,R,I-62,9,m.yellow,w),v(e,g,{x:R,y:I,fs:34,w:700,fill:m.white,align:"center",ls:3,up:!0,alpha:w})});const f=$(l,3.4,.6);f>0&&(e.fillStyle=m.yellow,e.globalAlpha=f,e.fillRect(0,n-12,i*M(f),12),e.globalAlpha=1,v(e,`${t.ag.site}   ·   ${t.ag.phone}`,{x:o,y:n-46,fs:30,ff:"Inter",w:600,fill:m.light,align:"center",ls:4,up:!0,alpha:f}))}},{id:"slogan-kinetique",name:"Slogan cinétique",w:1080,h:1080,duration:5.4,fps:30,poster:1.8,ratio:"1:1",tone:"sombre",usage:"Post animé pour le fil Instagram / LinkedIn.",draw(e,l,t){const i=this.w,n=this.h,o=["ON NE","FAIT PAS","DU BRUIT."],c=["ON FAIT","DE","L’IMPAKT."];e.fillStyle=m.black,e.fillRect(0,0,i,n),N(e,1040,60,190,m.grey,.85),o.forEach((r,d)=>{const u=$(l,.25+d*.3,.55);if(u<=0)return;const f=400+d*130+(1-M(u))*90;e.save(),e.beginPath(),e.rect(0,400+d*130-105,i,125),e.clip();const g={x:80,y:f,fs:112,w:700,ls:-2,up:!0};d===1?ge(e,r,{...g,stroke:m.white}):v(e,r,{...g,fill:d===2?m.yellow:m.white}),e.restore()});const s=$(l,2.35,.65);if(s>0){const r=q(s);e.save(),e.beginPath(),e.moveTo(0,n-(n+420)*r),e.lineTo(i,n-(n+420)*r+420),e.lineTo(i,n*2),e.lineTo(0,n*2),e.closePath(),e.fillStyle=m.yellow,e.fill(),e.clip(),c.forEach((u,f)=>{const g=$(l,2.9+f*.26,.5);if(g<=0)return;const w={x:80,y:430+f*132+(1-M(g))*60,fs:f===2?128:108,w:700,ls:-2,up:!0,alpha:g};v(e,u,{...w,fill:f===2?m.white:m.black})});const d=$(l,4.1,.6);if(d>0){const u=200*M(d);if(e.fillStyle=m.black,e.fillRect(0,n-u,i,u),d>.4){const f=$(l,4.4,.5);D(e,t.logoWhite,70,n-150,300,110),v(e,t.ag.site,{x:i-70,y:n-88,fs:30,ff:"Inter",w:600,fill:m.yellow,align:"right",ls:3,up:!0,alpha:f})}}e.restore()}Q(e,{x:80,y:150,w:330,h:66,label:t.ag.claim.split("·")[0].trim(),fs:26,alpha:$(l,0,.5)*(s>.5?1-$(l,2.6,.4):1)})}},{id:"story-services",name:"Story — Nos expertises",w:1080,h:1920,duration:6.2,fps:30,poster:3,ratio:"9:16",tone:"sombre",usage:"Story Instagram / Reel de présentation des services.",draw(e,l,t){const i=this.w,n=this.h,o=t.ag.services||[],c=["Identité, logo, charte, positionnement.","Tournage, montage, motion design.","Sites vitrines, e-commerce, refonte.","Réseaux sociaux, contenu, publicité."];e.fillStyle=m.black,e.fillRect(0,0,i,n),N(e,1080,420,300,m.grey,.8),N(e,0,1500,240,m.grey,.55),e.fillStyle="rgba(255,255,255,.22)",e.fillRect(90,120,i-180,8),e.fillStyle=m.yellow,e.fillRect(90,120,(i-180)*Z(l/this.duration),8);const s=$(l,.1,.6);e.save(),e.globalAlpha=s,D(e,t.logoWhite,90,200+(1-U(s))*30,280,120),e.restore();const r=$(l,.5,.6);r>0&&(v(e,"NOS",{x:90,y:480+(1-M(r))*40,fs:104,w:700,fill:m.white,ls:-2,up:!0,alpha:r}),v(e,"EXPERTISES",{x:90,y:580+(1-M(r))*40,fs:104,w:700,fill:m.yellow,ls:-2,up:!0,alpha:r})),o.forEach((u,f)=>{const g=$(l,1.2+f*.45,.6);if(g<=0)return;const y=760+f*200,w=(1-M(g))*-180;e.save(),e.globalAlpha=g,e.translate(w,0),e.fillStyle="rgba(255,255,255,.18)",e.fillRect(90,y-40,(i-180)*U(g),2),v(e,String(f+1).padStart(2,"0"),{x:90,y:y+52,fs:62,w:700,fill:m.yellow}),v(e,u,{x:230,y:y+34,fs:56,w:700,fill:m.white,ls:.5,up:!0}),v(e,c[f]||"",{x:230,y:y+82,fs:30,ff:"Inter",w:400,fill:m.light,alpha:.75}),e.restore()});const d=$(l,4.6,.8);if(d>0){const u=560*M(d);e.save(),e.beginPath(),e.rect(0,n-u,i,u),e.clip(),e.fillStyle=m.yellow,e.fillRect(0,n-560,i,560),v(e,"DEVIS",{x:90,y:n-380,fs:128,w:700,fill:m.black,ls:-3,up:!0}),v(e,"GRATUIT",{x:90,y:n-250,fs:128,w:700,fill:m.white,ls:-3,up:!0}),v(e,`${t.ag.phone}   ·   ${t.ag.site}`,{x:90,y:n-150,fs:34,ff:"Inter",w:600,fill:m.black}),v(e,"réponse en 48 h",{x:90,y:n-80,fs:56,ff:"Caveat",w:700,fill:m.black}),e.restore()}}},{id:"promo-devis",name:"Promo — Devis gratuit",w:1920,h:1080,duration:5,fps:30,poster:2.4,ratio:"16:9",tone:"sombre",usage:"Publicité courte, écran d’attente en salon, bannière vidéo.",draw(e,l,t){const i=this.w,n=this.h;e.fillStyle=m.black,e.fillRect(0,0,i,n);const o=q($(l,0,.9));e.save(),e.translate(i/2,n/2),e.rotate(-12*Math.PI/180),e.fillStyle=m.yellow,e.fillRect(-i,-260,i*2*o,520),e.restore();const c=$(l,.7,.5);c>0&&(e.save(),ae(e,$(l,.85,.3),10),v(e,"DEVIS GRATUIT",{x:i/2,y:520+(1-z(c))*40,fs:168,w:700,fill:m.black,align:"center",ls:-4,up:!0,alpha:c}),e.restore());const s=$(l,1.3,.5);s>0&&ge(e,"RÉPONSE EN 48 HEURES",{x:i/2,y:620,fs:76,w:700,stroke:m.black,align:"center",ls:2,up:!0,alpha:s,sw:2.5});const r=$(l,2,.6);r>0&&(Q(e,{x:i/2-380,y:760,w:760,h:110,label:t.ag.phone,fs:58,bg:m.black,fg:m.yellow,rot:-2,alpha:r}),v(e,t.ag.site,{x:i/2,y:940,fs:36,ff:"Inter",w:600,fill:m.light,align:"center",ls:5,up:!0,alpha:r}));const d=$(l,.4,.5);e.save(),e.globalAlpha=d,D(e,t.logoWhite,90,90,300,130),e.restore();const u=$(l,4.1,.5);u>0&&(e.save(),e.globalAlpha=U(u),e.fillStyle=m.yellow,e.fillRect(0,0,i,n),e.globalAlpha=1,D(e,t.logo,i/2-340,n/2-170,680,300),v(e,t.ag.claim,{x:i/2,y:n/2+210,fs:32,ff:"Inter",w:600,fill:m.black,align:"center",ls:8,up:!0,alpha:$(l,4.35,.4)}),e.restore())}}];Pe.push({id:"logo-clair",name:"Habillage logo — fond blanc",w:1920,h:1080,duration:4.4,fps:30,poster:1.4,ratio:"16:9",tone:"clair",usage:"Générique clair : vidéos tournées en extérieur, interviews, tutoriels.",draw(e,l,t){const i=this.w,n=this.h,o=460;e.fillStyle=m.white,e.fillRect(0,0,i,n),N(e,1880,70,260,m.yellow,.16),N(e,60,1010,220,"#F2F2F2"),e.save(),ae(e,$(l,.95,.32),12);const c=M($(l,.05,.75));e.fillStyle=m.yellow,e.fillRect(0,o-150,i*c,300);const s=$(l,.5,.5);if(s>0){const f=ie(1.7,1,z(s));e.save(),e.globalAlpha=Math.min(1,s*3),e.translate(i/2,o),e.scale(f,f),D(e,t.logo,-360,-160,720,320),e.restore()}Me(e,i/2,o,$(l,.92,.9),m.black,600,12),e.restore();const r=$(l,1.35,.6);r>0&&v(e,t.ag.claim,{x:i/2,y:720-(1-U(r))*26,fs:38,ff:"Inter",w:600,fill:m.black,align:"center",ls:ie(28,9,U(r)),up:!0,alpha:r});const d=t.ag.services||[];d.forEach((f,g)=>{const y=$(l,1.95+g*.2,.5);if(y<=0)return;const k=i/(d.length+1)*(g+1),R=870+(1-M(y))*60;N(e,k,R-60,9,m.yellow,y),v(e,f,{x:k,y:R,fs:32,w:700,fill:m.black,align:"center",ls:3,up:!0,alpha:y})});const u=$(l,3.3,.6);u>0&&(e.fillStyle=m.black,e.fillRect(0,n-74,i*M(u),74),v(e,`${t.ag.site}   ·   ${t.ag.phone}`,{x:i/2,y:n-26,fs:28,ff:"Inter",w:600,fill:m.yellow,align:"center",ls:4,up:!0,alpha:$(l,3.5,.4)}))}},{id:"post-clair-anime",name:"Post animé — fond blanc",w:1080,h:1080,duration:5.2,fps:30,poster:2.6,ratio:"1:1",tone:"clair",usage:"Post carré animé pour le fil : le surlignage jaune se trace à l’écran.",draw(e,l,t){const i=this.w,n=this.h;e.fillStyle=m.white,e.fillRect(0,0,i,n),N(e,1050,40,165,m.yellow),N(e,30,1060,130,"#F2F2F2"),Q(e,{x:72,y:84,w:260,h:56,label:"CONSEIL N°02",fs:24,bg:m.black,fg:m.yellow,alpha:$(l,.1,.45)});const o=$(l,.5,.5);o>0&&(e.save(),e.beginPath(),e.rect(0,300,i,140),e.clip(),v(e,"VOTRE SITE",{x:72,y:420+(1-M(o))*80,fs:104,w:700,fill:m.black,ls:-2,up:!0}),e.restore());const c=$(l,1.1,.55),s=$(l,1.35,.7);c>0&&ce(e,"DOIT VENDRE",{x:72,y:560,fs:104,w:700,ls:-2,up:!0,reveal:q(s),alpha:c});const r=$(l,1.9,.5);r>0&&(e.save(),e.beginPath(),e.rect(0,600,i,140),e.clip(),v(e,"PAS JUSTE PLAIRE.",{x:72,y:700+(1-M(r))*70,fs:82,w:700,fill:m.black,ls:-1.5,up:!0}),e.restore());const d=$(l,2.6,.5);d>0&&(e.save(),e.translate(78,810),e.rotate(-3*Math.PI/180),v(e,"on t’explique →",{x:0,y:0,fs:60,ff:"Caveat",w:700,fill:m.black,alpha:d}),e.restore());const u=$(l,3.2,.6);u>0&&(e.fillStyle=m.black,e.fillRect(72,866,(i-144)*M(u),3),D(e,t.logo,72,900,260,120),v(e,t.ag.site,{x:1008,y:972,fs:28,ff:"Inter",w:600,fill:m.black,align:"right",ls:2,up:!0,alpha:u}))}},{id:"carrousel-clair",name:"Carrousel 4:5 — fond blanc",w:1080,h:1350,duration:5.8,fps:30,poster:3.4,ratio:"4:5",tone:"clair",usage:"Format portrait : occupe le maximum d’écran dans le fil Instagram.",draw(e,l,t){const i=this.w,n=this.h,o=t.ag.services||[],c=["Identité, logo, charte, positionnement.","Tournage, montage, motion design.","Sites vitrines, e-commerce, refonte.","Réseaux sociaux, contenu, publicité."];e.fillStyle=m.white,e.fillRect(0,0,i,n),N(e,1060,1340,190,m.yellow),N(e,20,260,130,"#F4F4F4");const s=$(l,.05,.5);e.save(),e.globalAlpha=s,D(e,t.logo,80,90,250,110),e.restore();const r=$(l,.45,.5);r>0&&v(e,"NOS",{x:80,y:380+(1-M(r))*50,fs:96,w:700,fill:m.black,ls:-2,up:!0,alpha:r});const d=$(l,.8,.5);d>0&&ce(e,"EXPERTISES",{x:80,y:490,fs:96,w:700,ls:-2,up:!0,reveal:q($(l,.95,.6)),alpha:d}),o.forEach((f,g)=>{const y=$(l,1.6+g*.42,.55);if(y<=0)return;const w=660+g*140;e.save(),e.globalAlpha=y,e.translate((1-M(y))*-140,0),e.fillStyle="rgba(0,0,0,.12)",e.fillRect(80,w-46,(i-160)*U(y),2),N(e,96,w-12,15,m.yellow),v(e,f,{x:138,y:w,fs:52,w:700,fill:m.black,ls:.5,up:!0}),v(e,c[g]||"",{x:138,y:w+44,fs:27,ff:"Inter",w:400,fill:m.black,alpha:.65}),e.restore()});const u=$(l,4.2,.7);u>0&&(Q(e,{x:80,y:1200,w:340*M(u),h:76,label:u>.5?"PARLONS-EN":"",fs:30,bg:m.black,fg:m.yellow,rot:-2}),v(e,`${t.ag.phone}  ·  ${t.ag.site}`,{x:1e3,y:1252,fs:26,ff:"Inter",w:600,fill:m.black,align:"right",alpha:$(l,4.6,.5)}))}},{id:"offre-flash",name:"Offre flash 9:16",w:1080,h:1920,duration:5.4,fps:30,poster:2.8,ratio:"9:16",tone:"sombre",usage:"Story promotionnelle : offre limitée, lancement, opération commerciale.",draw(e,l,t){const i=this.w,n=this.h;e.fillStyle=m.black,e.fillRect(0,0,i,n);const o=$(l,.1,.7);if(o>0){e.save(),e.translate(i/2,860),e.rotate(l*.22),e.globalAlpha=.95*o;const g=z(o);e.scale(g,g),e.beginPath();for(let y=0;y<24;y++){const w=Math.PI*2*y/24,k=y%2===0?470:430;e[y?"lineTo":"moveTo"](Math.cos(w)*k,Math.sin(w)*k)}e.closePath(),e.fillStyle=m.yellow,e.fill(),e.restore()}const c=.5+.5*Math.sin(l*4.2);e.save(),e.globalAlpha=.35*o,e.beginPath(),e.arc(i/2,860,500+c*26,0,Math.PI*2),e.strokeStyle=m.yellow,e.lineWidth=4,e.stroke(),e.restore();const s=$(l,.35,.5);e.save(),e.globalAlpha=s,D(e,t.logoWhite,90,250,280,120),e.restore(),["AUDIT","DE MARQUE","OFFERT"].forEach((g,y)=>{const w=$(l,.9+y*.26,.5);w<=0||(e.save(),ae(e,$(l,1+y*.26,.25),8),v(e,g,{x:i/2,y:760+y*118,fs:y===1?96:118,w:700,fill:m.black,align:"center",ls:-3,up:!0,alpha:w}),e.restore())});const d=$(l,2.1,.5);d>0&&v(e,"jusqu’au 30 du mois",{x:i/2,y:1120,fs:66,ff:"Caveat",w:700,fill:m.black,align:"center",alpha:d});const u=$(l,2.7,.6);u>0&&(Q(e,{x:120,y:1450,w:840,h:120,label:t.ag.phone,fs:58,bg:m.yellow,fg:m.black,rot:-2,alpha:u}),v(e,t.ag.site,{x:i/2,y:1640,fs:34,ff:"Inter",w:600,fill:m.light,align:"center",ls:5,up:!0,alpha:u}));const f=$(l,4.5,.45);f>0&&(e.save(),e.globalAlpha=U(f),e.fillStyle=m.yellow,e.fillRect(0,0,i,n),e.globalAlpha=1,D(e,t.logo,i/2-320,n/2-160,640,300),e.restore())}},{id:"temoignage-clair",name:"Témoignage client — fond blanc",w:1080,h:1080,duration:5.6,fps:30,poster:3.2,ratio:"1:1",tone:"clair",usage:"Preuve sociale : avis client, note, retour de mission.",draw(e,l,t){const i=this.w,n=this.h,o=["« Ils ont compris","notre marque mieux","que nous. »"];e.fillStyle=m.white,e.fillRect(0,0,i,n),N(e,1060,1060,170,m.yellow),N(e,20,40,120,"#F4F4F4");const c=$(l,.05,.45);e.save(),e.globalAlpha=c,D(e,t.logo,72,80,230,100),e.restore();for(let d=0;d<5;d++){const u=$(l,.45+d*.14,.35);if(u<=0)continue;const f=z(u);e.save(),e.translate(96+d*88,320),e.scale(f,f),Ke(e,0,0,34,m.yellow,Math.min(1,u*2)),e.restore()}o.forEach((d,u)=>{const f=$(l,1.4+u*.3,.55);f<=0||(e.save(),e.globalAlpha=f,e.beginPath(),e.rect(0,400+u*110,i,110),e.clip(),v(e,d,{x:72,y:490+u*110+(1-M(f))*60,fs:72,w:700,fill:m.black,ls:-1.5,up:!0}),e.restore())});const s=$(l,2.9,.5);s>0&&(e.fillStyle=m.black,e.fillRect(72,800,120*M(s),5),v(e,"MARIE L.",{x:72,y:872,fs:40,w:700,fill:m.black,up:!0,ls:1,alpha:s}),v(e,"Restauratrice · Le Robert",{x:72,y:912,fs:26,ff:"Inter",w:400,fill:m.black,alpha:s*.65}));const r=$(l,3.9,.6);r>0&&(ce(e,"À VOTRE TOUR",{x:72,y:1010,fs:44,w:700,ls:1,up:!0,reveal:q($(l,4.1,.55)),alpha:r}),v(e,t.ag.site,{x:1008,y:1010,fs:26,ff:"Inter",w:600,fill:m.black,align:"right",ls:2,up:!0,alpha:$(l,4.5,.4)}))}});function Ze(e,l,t,{scale:i=1,onTime:n}={}){l.width=Math.round(e.w*i),l.height=Math.round(e.h*i);const o=l.getContext("2d");let c=null,s=0,r=0;const d=g=>{o.save(),o.setTransform(i,0,0,i,0,0),e.draw(o,g,t),o.restore(),n?.(g)},u=()=>{const g=(performance.now()-s)/1e3%e.duration;d(g),c=requestAnimationFrame(u)},f={get playing(){return c!==null},play(){c===null&&(s=performance.now()-r*1e3,u())},pause(){c!==null&&(r=(performance.now()-s)/1e3%e.duration,cancelAnimationFrame(c),c=null)},stop(){c!==null&&cancelAnimationFrame(c),c=null,r=0,d(0)},seek(g){r=g,c!==null?s=performance.now()-g*1e3:d(g)}};return d(e.poster??0),f}const Je=[{type:"video/mp4;codecs=avc1.42E01E",ext:"mp4",label:"MP4 (H.264)"},{type:"video/mp4",ext:"mp4",label:"MP4"},{type:"video/webm;codecs=vp9",ext:"webm",label:"WebM (VP9)"},{type:"video/webm;codecs=vp8",ext:"webm",label:"WebM (VP8)"},{type:"video/webm",ext:"webm",label:"WebM"}];function ye(){return typeof MediaRecorder>"u"?null:Je.find(e=>MediaRecorder.isTypeSupported(e.type))||null}async function Xe(e,l,{scale:t=1,fps:i,onProgress:n}={}){const o=ye();if(!o)throw new Error("Enregistrement vidéo non pris en charge par ce navigateur.");const c=i||e.fps||30,s=document.createElement("canvas");s.width=Math.round(e.w*t),s.height=Math.round(e.h*t);const r=s.getContext("2d"),d=s.captureStream(c),u=Math.min(24e6,Math.round(s.width*s.height*c*.14)),f=new MediaRecorder(d,{mimeType:o.type,videoBitsPerSecond:u}),g=[];f.ondataavailable=k=>k.data.size&&g.push(k.data);const y=new Promise(k=>{f.onstop=k});r.setTransform(t,0,0,t,0,0),e.draw(r,0,l),f.start(200);const w=performance.now();return await new Promise(k=>{const R=()=>{const I=(performance.now()-w)/1e3;r.setTransform(t,0,0,t,0,0),e.draw(r,Math.min(I,e.duration),l),n?.(Z(I/e.duration)),I>=e.duration?k():requestAnimationFrame(R)};requestAnimationFrame(R)}),await new Promise(k=>setTimeout(k,260)),f.stop(),d.getTracks().forEach(k=>k.stop()),await y,{blob:new Blob(g,{type:o.type}),filename:`impakt-studio_${e.id}_${s.width}x${s.height}.${o.ext}`,label:o.label}}async function Ye(e,l,{scale:t=1,time:i=null}={}){const n=document.createElement("canvas");n.width=Math.round(e.w*t),n.height=Math.round(e.h*t);const o=n.getContext("2d");return o.setTransform(t,0,0,t,0,0),e.draw(o,i??e.poster??0,l),{blob:await new Promise((s,r)=>n.toBlob(d=>d?s(d):r(new Error("Export impossible")),"image/png")),filename:`impakt-studio_${e.id}_frame_${n.width}x${n.height}.png`}}const el={print:"Imprimé",digital:"Digital & réseaux",charte:"Charte"},ll={sombre:"Fond noir",clair:"Fond blanc",jaune:"Fond jaune"},tl=[{v:.5,label:"Aperçu (½)"},{v:1,label:"Taille réelle"},{v:2,label:"Haute déf. (×2)"}],S={assets:null,images:null,content:{},guides:{},filter:"all"},C=(e,l=document)=>l.querySelector(e),_=(e,l=document)=>Array.from(l.querySelectorAll(e));let be=null;function V(e,l="info"){const t=C("#kitToast");t&&(t.textContent=e,t.dataset.kind=l,t.classList.add("is-visible"),clearTimeout(be),be=setTimeout(()=>t.classList.remove("is-visible"),4200))}async function il(){const e=['600 32px "Fredoka"','700 32px "Fredoka"','400 32px "Space Grotesk"','700 32px "Space Grotesk"','400 32px "Inter"','600 32px "Inter"','700 32px "Caveat"'];await Promise.all(e.map(l=>document.fonts.load(l).catch(()=>null))),await document.fonts.ready}const we=e=>new Promise((l,t)=>{const i=new Image;i.onload=()=>l(i),i.onerror=t,i.src=e});function al(e){const l=document.createElement("article");l.className="kit-card",l.dataset.group=e.group,l.dataset.tone=e.tone,l.dataset.tpl=e.id;const t=e.fields.map(i=>{const n=S.content[e.id][i.key],c=String(i.value).includes(`
`)||String(i.value).length>46?`<textarea rows="${String(i.value).split(`
`).length+1}" data-field="${i.key}">${n}</textarea>`:`<input type="text" data-field="${i.key}" value="${String(n).replace(/"/g,"&quot;")}">`;return`<label class="kit-field"><span>${i.label}</span>${c}</label>`}).join("");return l.innerHTML=`
        <div class="kit-card__stage">
            <div class="kit-card__art" role="img" aria-label="Aperçu : ${e.name}"></div>
        </div>
        <div class="kit-card__body">
            <p class="kit-card__family">
                ${e.family} · ${el[e.group]||""}
                <span class="kit-tone" data-tone="${e.tone}">${ll[e.tone]||""}</span>
            </p>
            <h3 class="kit-card__title">${e.name}</h3>
            <p class="kit-card__dims">${e.dims}</p>
            <p class="kit-card__note">${e.note}</p>

            <div class="kit-card__row">
                <label class="kit-select">
                    <span class="visually-hidden">Résolution d’export</span>
                    <select data-role="factor">
                        ${tl.map(i=>`<option value="${i.v}"${i.v===1?" selected":""}>${i.label}</option>`).join("")}
                    </select>
                </label>
                <output class="kit-card__size" data-role="size">${Se(e,1)}</output>
            </div>

            <div class="kit-card__actions">
                <button type="button" class="kit-btn kit-btn--solid" data-act="png">
                    <i class="bi bi-download" aria-hidden="true"></i> PNG
                </button>
                ${e.unit==="mm"?`
                    <button type="button" class="kit-btn" data-act="pdf">
                        <i class="bi bi-file-earmark-pdf" aria-hidden="true"></i> PDF
                    </button>`:""}
                <button type="button" class="kit-btn" data-act="svg">
                    <i class="bi bi-vector-pen" aria-hidden="true"></i> SVG
                </button>
                <button type="button" class="kit-btn kit-btn--ghost" data-act="guides" aria-pressed="false">
                    <i class="bi bi-rulers" aria-hidden="true"></i> Repères
                </button>
            </div>

            <details class="kit-editor">
                <summary>Personnaliser les textes</summary>
                <div class="kit-editor__grid">${t}</div>
                <button type="button" class="kit-btn kit-btn--ghost kit-btn--sm" data-act="reset">
                    <i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Réinitialiser
                </button>
            </details>

            <p class="kit-card__status" data-role="status" role="status"></p>
        </div>
    `,l}function le(e,l){const t=C(".kit-card__art",l);t.innerHTML=se(e,S.content[e.id],S.assets,{withGuides:!!S.guides[e.id],width:e.w,height:e.h})}function nl(e,l){const t=C('[data-role="status"]',l),i=C('[data-role="factor"]',l),n=C('[data-role="size"]',l),o=()=>parseFloat(i.value),c=(s,r="")=>{t.textContent=s,t.dataset.kind=r};i.addEventListener("change",()=>{n.textContent=Se(e,o())}),_("[data-field]",l).forEach(s=>{s.addEventListener("input",()=>{S.content[e.id][s.dataset.field]=s.value,le(e,l)})}),l.addEventListener("click",async s=>{const r=s.target.closest("[data-act]");if(!r)return;const d=r.dataset.act;if(d==="guides"){S.guides[e.id]=!S.guides[e.id],r.setAttribute("aria-pressed",String(!!S.guides[e.id])),r.classList.toggle("is-on",!!S.guides[e.id]),le(e,l),c(S.guides[e.id]?"Repères visibles à l’écran uniquement — ils ne sont jamais exportés.":"");return}if(d==="reset"){S.content[e.id]=ve(e),_("[data-field]",l).forEach(f=>{f.value=S.content[e.id][f.dataset.field]}),le(e,l),c("Contenus d’origine rétablis.");return}r.disabled=!0;const u=r.innerHTML;r.innerHTML='<i class="bi bi-hourglass-split" aria-hidden="true"></i> …';try{if(d==="png"){c("Rasterisation en cours…");const f=await Ae(e,S.content[e.id],S.assets,o());H(f.blob,f.filename),c(f.clamped?`Téléchargé en ${f.width} × ${f.height} px (bridé à la limite du navigateur).`:`Téléchargé — ${f.width} × ${f.height} px.`,"ok")}else if(d==="pdf"){c("Génération du PDF au format fini…");const f=await Re(e,S.content[e.id],S.assets,o());H(f.blob,f.filename),c(`PDF téléchargé — ${e.w} × ${e.h} mm à ${f.dpi} DPI (${(f.blob.size/1048576).toFixed(1)} Mo)${f.clamped?", résolution bridée":""}.`,"ok")}else if(d==="svg"){const f=await qe(e,S.content[e.id],S.assets);H(f.blob,f.filename),c("SVG vectoriel téléchargé (polices incorporées).","ok")}}catch(f){c(`Échec de l’export : ${f.message}`,"error"),V(`Export impossible : ${f.message}`,"error")}finally{r.disabled=!1,r.innerHTML=u}})}function ol(){const e=C("#kitSupports");if(!e)return;de.forEach(t=>{S.content[t.id]=ve(t);const i=al(t);e.appendChild(i),le(t,i),nl(t,i)}),_("[data-filter]").forEach(t=>{t.addEventListener("click",()=>{S.filter=t.dataset.filter,_("[data-filter]").forEach(o=>o.classList.toggle("is-active",o===t)),_(".kit-card",e).forEach(o=>{o.hidden=!Fe(o.dataset)});const i=_(".kit-card",e).filter(o=>!o.hidden).length,n=C("#kitCount");n&&(n.textContent=`${i} support${i>1?"s":""} affiché${i>1?"s":""}`)})});const l=C("#kitCount");l&&(l.textContent=`${de.length} supports affichés`)}const Fe=({group:e,tone:l})=>S.filter==="all"||e===S.filter||l===S.filter;function rl(e){const l=document.createElement("article");return l.className="kit-motion",l.dataset.scene=e.id,l.innerHTML=`
        <div class="kit-motion__stage" style="aspect-ratio:${e.w} / ${e.h}">
            <canvas data-role="canvas" aria-label="Séquence : ${e.name}"></canvas>
            <button type="button" class="kit-motion__play" data-act="toggle" aria-label="Lire la séquence">
                <i class="bi bi-play-fill" aria-hidden="true"></i>
            </button>
            <div class="kit-motion__bar"><span data-role="progress"></span></div>
        </div>
        <div class="kit-motion__body">
            <p class="kit-card__family">${e.ratio} · ${e.w} × ${e.h} px · ${e.duration.toFixed(1)} s</p>
            <h3 class="kit-card__title">${e.name}</h3>
            <p class="kit-card__note">${e.usage}</p>
            <div class="kit-card__actions">
                <button type="button" class="kit-btn kit-btn--solid" data-act="video">
                    <i class="bi bi-film" aria-hidden="true"></i> Vidéo
                </button>
                <button type="button" class="kit-btn" data-act="frame">
                    <i class="bi bi-image" aria-hidden="true"></i> Image d’affiche
                </button>
            </div>
            <p class="kit-card__status" data-role="status" role="status"></p>
        </div>
    `,l}function sl(e,l,t){const i=C('[data-role="canvas"]',l),n=C('[data-role="progress"]',l),o=C('[data-role="status"]',l),c=C('[data-act="toggle"]',l),s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=Math.min(1,640/Math.max(e.w,e.h)),d=Ze(e,i,t,{scale:r,onTime:g=>{n.style.width=`${g/e.duration*100}%`}}),u=()=>{c.innerHTML=d.playing?'<i class="bi bi-pause-fill" aria-hidden="true"></i>':'<i class="bi bi-play-fill" aria-hidden="true"></i>',c.setAttribute("aria-label",d.playing?"Mettre en pause":"Lire la séquence"),l.classList.toggle("is-playing",d.playing)},f=(g,y="")=>{o.textContent=g,o.dataset.kind=y};l.addEventListener("click",async g=>{const y=g.target.closest("[data-act]");if(!y)return;if(y.dataset.act==="toggle"){d.playing?d.pause():d.play(),u();return}const w=y.innerHTML;y.disabled=!0;try{if(y.dataset.act==="frame"){y.innerHTML='<i class="bi bi-hourglass-split" aria-hidden="true"></i> …';const k=await Ye(e,t,{scale:1});H(k.blob,k.filename),f(`Image d’affiche téléchargée — ${e.w} × ${e.h} px.`,"ok")}else if(y.dataset.act==="video"){const k=ye();if(!k)throw new Error("ce navigateur ne sait pas enregistrer de vidéo (essayez Chrome ou Edge)");d.pause(),u(),f(`Enregistrement ${k.label} en temps réel — ${e.duration.toFixed(1)} s…`);const R=await Xe(e,t,{scale:1,onProgress:I=>{y.innerHTML=`<i class="bi bi-record-circle" aria-hidden="true"></i> ${Math.round(I*100)} %`}});H(R.blob,R.filename),f(`${R.label} téléchargé — ${(R.blob.size/1048576).toFixed(1)} Mo.`,"ok")}}catch(k){f(`Échec : ${k.message}`,"error"),V(`Export vidéo impossible : ${k.message}`,"error")}finally{y.disabled=!1,y.innerHTML=w}}),!s&&window.matchMedia("(pointer: fine)").matches&&(l.addEventListener("mouseenter",()=>{d.play(),u()}),l.addEventListener("mouseleave",()=>{d.pause(),u()})),new IntersectionObserver(g=>{g.forEach(y=>{!y.isIntersecting&&d.playing&&(d.pause(),u())})},{threshold:.15}).observe(l)}function fl(e){const l=C("#kitMotion");if(!l)return;const t=ye(),i=C("#kitMotionSupport");i&&(i.textContent=t?`Export vidéo disponible dans ce navigateur : ${t.label}. L’enregistrement se fait en temps réel.`:"Ce navigateur ne prend pas en charge l’enregistrement vidéo. Les séquences restent lisibles et exportables en image.",i.dataset.kind=t?"ok":"warn"),Pe.forEach(n=>{const o=rl(n);l.appendChild(o),sl(n,o,e)})}async function cl(){const e=C("#kitLogoPack");if(!e)return;[{id:"principal",name:"Version principale",desc:"Fond blanc ou clair.",bg:"#ffffff",src:S.assets.logo},{id:"fond-sombre",name:"Version fond sombre",desc:"Encre passée en blanc, jaune conservé.",bg:"#0a0a0a",src:S.assets.logoWhite},{id:"monochrome-noir",name:"Monochrome noir",desc:"Gravure, tampon, fax, fond jaune.",bg:"#FFCF1C",src:await pe(S.assets.logo,"#0A0A0A")},{id:"monochrome-blanc",name:"Monochrome blanc",desc:"Marquage textile, sérigraphie 1 couleur.",bg:"#1a1a1a",src:await pe(S.assets.logo,"#FFFFFF")}].forEach(t=>{const i=document.createElement("figure");i.className="kit-logo",i.innerHTML=`
            <div class="kit-logo__stage" style="background:${t.bg}">
                <img src="${t.src}" alt="Logo IMPAKT STUDIO — ${t.name}">
            </div>
            <figcaption>
                <strong>${t.name}</strong>
                <span>${t.desc}</span>
                <button type="button" class="kit-btn kit-btn--sm" data-dl="${t.id}">
                    <i class="bi bi-download" aria-hidden="true"></i> PNG 500 px
                </button>
            </figcaption>
        `,C("[data-dl]",i).addEventListener("click",async()=>{const n=await(await fetch(t.src)).blob();H(n,`impakt-studio_logo_${t.id}.png`),V(`Logo « ${t.name} » téléchargé.`,"ok")}),e.appendChild(i)})}function dl(){_("[data-copy]").forEach(e=>{e.addEventListener("click",async()=>{const l=e.dataset.copy;try{await navigator.clipboard.writeText(l),V(`${l} copié dans le presse-papiers.`,"ok")}catch{V(`Copie refusée par le navigateur — valeur : ${l}`,"warn")}})})}function hl(){_("[data-batch]").forEach(e=>{const l=e.dataset.batch;e.addEventListener("click",async()=>{const t=de.filter(n=>Fe(n)).filter(n=>l!=="pdf"||n.unit==="mm");if(!t.length){V("Aucun support imprimé dans la sélection courante.","warn");return}e.disabled=!0;const i=e.innerHTML;try{for(let n=0;n<t.length;n++){const o=t[n];e.innerHTML=`<i class="bi bi-hourglass-split" aria-hidden="true"></i> ${n+1}/${t.length} — ${o.name}`;const c=l==="pdf"?await Re(o,S.content[o.id],S.assets,1):await Ae(o,S.content[o.id],S.assets,1);H(c.blob,c.filename),await new Promise(s=>setTimeout(s,700))}V(`${t.length} supports exportés en ${l.toUpperCase()}.`,"ok")}catch(n){V(`Export groupé interrompu : ${n.message}`,"error")}finally{e.disabled=!1,e.innerHTML=i}})})}async function $e(){const e=C("#kitLoader");try{await il(),await oe(),S.assets=await je(),S.images={logo:await we(S.assets.logo),logoWhite:await we(S.assets.logoWhite)};const l={...S.images,ag:K.agency||{}};ol(),fl(l),await cl(),dl(),hl(),e?.remove()}catch(l){e&&(e.innerHTML=`<p class="kit-card__status" data-kind="error">
                Le kit n’a pas pu être chargé : ${l.message}
            </p>`),console.error("[kit] initialisation impossible",l)}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",$e):$e();
