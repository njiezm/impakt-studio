const n={yellow:"#FFCF1C",black:"#0A0A0A",white:"#FFFFFF",grey:"#1A1A1A",light:"#F0F0F0"},u={logo:"Fredoka",head:"Space Grotesk",body:"Inter",hand:"Caveat"},g=e=>Math.round(e*1e3)/1e3,Ke=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),C=e=>Object.entries(e).filter(([,l])=>l!=null&&l!==""&&l!==!1).map(([l,t])=>`${l}="${String(t).replace(/"/g,"&quot;")}"`).join(" ");let Ze=null;const Je=()=>Ze||=document.createElement("canvas").getContext("2d");function Oe(e,{fs:l=16,ff:t=u.head,w:i=700,ls:a=0}={}){const o=Je();return o.font=`${i} 100px "${t}", sans-serif`,"letterSpacing"in o&&(o.letterSpacing="0px"),o.measureText(String(e)).width/100*l+a*Math.max(0,String(e).length-1)}function ke(e,l={}){const{maxWidth:t,min:i=.5}=l;let a=l.fs??16;if(!t)return a;let o=200;for(;a>i&&o-- >0&&Oe(e,{...l,fs:a})>t;)a*=.97;return a}function b(e,l={}){const{x:t=0,y:i=0,fs:a=16,lh:o=1.1,ff:s=u.head,w:f=700,fill:r=n.white,stroke:c,sw:d,anchor:h="start",ls:p,rot:m,op:w,up:k=!1}=l,E=String(e).split(`
`).map((W,J)=>`<tspan x="${g(t)}" y="${g(i+J*a*o)}">${Ke(k?W.toLocaleUpperCase("fr"):W)}</tspan>`).join("");return`<text ${C({"font-family":s,"font-size":g(a),"font-weight":f,fill:r||"none",stroke:c,"stroke-width":d,"text-anchor":h,"letter-spacing":p!==void 0?g(p):void 0,opacity:w,transform:m?`rotate(${m} ${g(t)} ${g(i)})`:void 0,"xml:space":"preserve"})}>${E}</text>`}function x(e,l={}){const t=l.up?String(e).toLocaleUpperCase("fr"):String(e);return b(e,{...l,fs:ke(t,l)})}function We(e,l={}){const{x:t=0,y:i=0,fs:a=30,ff:o=u.head,w:s=700,ls:f=0,fill:r=n.black,bg:c=n.yellow,up:d=!0,pad:h=a*.16,rot:p=0,anchor:m="start"}=l,w=d?String(e).toLocaleUpperCase("fr"):String(e),k=ke(w,{...l,fs:a}),T=Oe(w,{fs:k,ff:o,w:s,ls:f}),E=m==="middle"?t-T/2:m==="end"?t-T:t,W=`<rect ${C({x:g(E-h),y:g(i-k*.79),width:g(T+h*2),height:g(k*1.02),rx:g(k*.08),fill:c})}/>`+b(e,{...l,fs:k,fill:r,anchor:m,up:d,lh:1});return p?`<g transform="rotate(${p} ${g(t)} ${g(i)})">${W}</g>`:W}function O(e,l={}){const{x:t=0,y:i=0,fs:a=30,lh:o=1.02,ff:s=u.head,w:f=700,base:r=n.white,accent:c=n.yellow,ls:d=0,anchor:h="start",maxWidth:p}=l;return e.map((m,w)=>{const k=i+w*a*o,T=m.mode||"fill",E={x:t,y:k,fs:a,ff:s,w:f,ls:d,anchor:h,up:!0,lh:1,maxWidth:p};return T==="outline"?x(m.t,{...E,fill:"none",stroke:r,sw:a*.022}):T==="marker"?We(m.t,{...E,fill:n.black,bg:c}):x(m.t,{...E,fill:T==="accent"?c:r})}).join("")}function F(e={}){const{x:l,y:t,w:i,h:a,label:o,rot:s=-3,bg:f=n.yellow,fg:r=n.black,ff:c=u.head,ls:d=a*.05}=e,h=l+i/2,p=t+a/2,m=String(o).toLocaleUpperCase("fr"),w=ke(m,{fs:e.fs??a*.52,ff:c,w:700,ls:d,maxWidth:i-a*.5});return`<g transform="rotate(${s} ${g(h)} ${g(p)})"><rect ${C({x:g(l),y:g(t),width:g(i),height:g(a),rx:g(a*.24),fill:f})}/>`+b(o,{x:h,y:p+w*.36,fs:w,ff:c,w:700,fill:r,anchor:"middle",ls:d,up:!0,lh:1})+"</g>"}function oe(e={}){const{x:l=0,y:t=0,size:i=40,fg:a=n.white,accent:o=n.yellow,sub:s=null,subColor:f=null,subLs:r=i*.14}=e,c=i*.145;let d=`<g><rect ${C({x:g(l),y:g(t-i*.44),width:g(c),height:g(i*.44),rx:g(c/2),fill:a})}/><circle ${C({cx:g(l+c/2),cy:g(t-i*.605),r:g(i*.115),fill:o})}/>`+b("MPAKT",{x:l+c+i*.075,y:t,fs:i,ff:u.logo,w:700,fill:a,ls:i*.005,lh:1})+"</g>";return s&&(d+=b(s,{x:l,y:t+i*.34,fs:i*.155,ff:u.body,w:600,fill:f||a,ls:r,up:!0,lh:1})),d}function Xe(e={}){const{x:l,y:t,w:i,h:a=i,src:o,chip:s=!1,pad:f=i*.07,rx:r=i*.055,chipFill:c=n.white}=e;let d="";return s&&(d+=`<rect ${C({x:g(l-f),y:g(t-f),width:g(i+f*2),height:g(a+f*2),rx:g(r),fill:c})}/>`),d+=`<image ${C({x:g(l),y:g(t),width:g(i),height:g(a),href:o,preserveAspectRatio:"xMidYMid meet"})}/>`,d}function R(e,l={}){const t=e.ratio||2,i=l.tone==="light"?e.logo:e.logoWhite;return Xe({...l,h:l.w/t,src:i})}function U(e={}){const{x:l,y:t,w:i,h:a,rx:o=Math.min(i,a)*.06,fill:s=n.grey,stroke:f,sw:r}=e;return`<rect ${C({x:g(l),y:g(t),width:g(i),height:g(a),rx:g(o),fill:s,stroke:f,"stroke-width":r})}/>`}function A(e={}){const{x:l,y:t,w:i,h:a=1,fill:o=n.yellow,op:s}=e;return`<rect ${C({x:g(l),y:g(t),width:g(i),height:g(a),fill:o,opacity:s})}/>`}function K(e={}){const{cx:l,cy:t,rad:i,fill:a=n.yellow,op:o}=e;return`<circle ${C({cx:g(l),cy:g(t),r:g(i),fill:a,opacity:o})}/>`}function S(e={}){const{cx:l,cy:t,rad:i,fill:a=n.yellow,op:o}=e;return K({cx:l,cy:t,rad:i,fill:a,op:o})}function z(e={}){const{x:l,y:t,size:i,seed:a=7,fg:o=n.black,bg:s=n.white,cells:f=21}=e,r=i/f;let c=`<rect ${C({x:g(l),y:g(t),width:g(i),height:g(i),fill:s,rx:g(i*.04)})}/>`,d=a*9301+49297;const h=()=>(d=(d*9301+49297)%233280)/233280,p=(m,w)=>m<8&&w<8||m>f-9&&w<8||m<8&&w>f-9;for(let m=0;m<f;m++)for(let w=0;w<f;w++)p(m,w)||h()>.52&&(c+=`<rect ${C({x:g(l+m*r),y:g(t+w*r),width:g(r),height:g(r),fill:o})}/>`);for(const[m,w]of[[0,0],[f-7,0],[0,f-7]])c+=`<rect ${C({x:g(l+m*r),y:g(t+w*r),width:g(r*7),height:g(r*7),fill:o,rx:g(r)})}/><rect ${C({x:g(l+(m+1)*r),y:g(t+(w+1)*r),width:g(r*5),height:g(r*5),fill:s,rx:g(r*.7)})}/><rect ${C({x:g(l+(m+2)*r),y:g(t+(w+2)*r),width:g(r*3),height:g(r*3),fill:o,rx:g(r*.4)})}/>`;return c}function re(e={}){const{x1:l,y1:t,x2:i,y2:a,color:o="rgba(255,255,255,.35)",dash:s="2 2",sw:f=.3}=e;return`<line ${C({x1:g(l),y1:g(t),x2:g(i),y2:g(a),stroke:o,"stroke-width":f,"stroke-dasharray":s})}/>`}function Ye(e,l,t,i){const a=Math.min(e,l);return`<g class="kit-guide" pointer-events="none"><rect ${C({x:g(t),y:g(t),width:g(e-t*2),height:g(l-t*2),fill:"none",stroke:"rgba(255,0,90,.55)","stroke-width":g(a*.002),"stroke-dasharray":`${g(a*.012)} ${g(a*.008)}`})}/>`+b(i,{x:t,y:t-a*.012,fs:a*.022,ff:u.body,w:600,fill:"rgba(255,0,90,.75)",lh:1})+"</g>"}function be(e,l){const t=String(e).split(/\s+/),i=[];let a="";for(const o of t){if(!a.length){a=o;continue}(a+" "+o).length<=l?a+=" "+o:(i.push(a),a=o)}return a.length&&i.push(a),i.join(`
`)}const el=(e,l,t,i,a)=>A({x:0,y:l,w:e,h:t,fill:n.yellow})+x(`${i.site}  ·  ${i.phone}  ·  ${i.city}`,{x:e/2,y:l+t*.63,fs:a,ff:u.head,w:700,fill:n.black,anchor:"middle",ls:a*.12,up:!0,lh:1,maxWidth:e*.9}),ie=(e,l)=>x(e.join("  ·  "),{up:!0,w:600,ff:u.body,...l}),Me=(e,l)=>{const{x:t,y:i,fs:a,fill:o=n.black,gap:s=a*1.1}=l;return K({cx:t+a*.3,cy:i-a*.3,rad:a*.3})+x(e,{x:t+s,y:i,fs:a,ff:u.head,w:700,fill:o,up:!0,ls:a*.02,lh:1,maxWidth:l.maxWidth})},we=[{id:"affiche-a3",name:"Affiche A3",family:"Affiche",group:"print",tone:"sombre",unit:"mm",w:297,h:420,dpi:300,margin:14,dims:"297 × 420 mm — 300 DPI",note:"Fond perdu 3 mm à ajouter à l’impression. Quadri sur couché mat 170 g.",fields:[{key:"kicker",label:"Étiquette",value:"AGENCE DE COM DIGITALE"},{key:"l1",label:"Titre — ligne 1",value:"ON NE FAIT"},{key:"l2",label:"Titre — ligne 2 (contour)",value:"PAS DU BRUIT."},{key:"l3",label:"Titre — ligne 3",value:"ON FAIT DE"},{key:"l4",label:"Titre — ligne 4 (jaune)",value:"L’IMPAKT."},{key:"accent",label:"Accent manuscrit",value:"créons ensemble !"}],build:({c:e,a:l,ag:t})=>`
            <rect width="297" height="420" fill="${n.black}"/>
            ${S({cx:272,cy:30,rad:54})}
            ${S({cx:24,cy:300,rad:44,fill:n.grey})}
            ${F({x:20,y:26,w:120,h:13.5,label:e.kicker,fs:6.1})}
            ${O([{t:e.l1},{t:e.l2,mode:"outline"},{t:e.l3},{t:e.l4,mode:"accent"}],{x:20,y:172,fs:29,lh:1.04,ls:-.4,maxWidth:257})}
            ${b(e.accent,{x:22,y:292,fs:15,ff:u.hand,w:700,fill:n.yellow,rot:-3,lh:1})}
            ${A({x:20,y:312,w:257,h:.8})}
            ${ie(t.services,{x:20,y:322,fs:6.2,fill:n.light,ls:1.1,maxWidth:257})}
            ${R(l,{x:20,y:344,w:92})}
            ${b(`${t.phone}
${t.email}
${t.site}`,{x:277,y:356,fs:6.4,lh:1.55,ff:u.body,w:400,fill:n.light,anchor:"end"})}
            ${el(297,404,16,t,6.4)}
        `},{id:"affiche-a3-claire",name:"Affiche A3 — fond blanc",family:"Affiche",group:"print",tone:"clair",unit:"mm",w:297,h:420,dpi:300,margin:14,dims:"297 × 420 mm — 300 DPI",note:"Version claire, plus économe en encre. Idéale en affichage intérieur et vitrine.",fields:[{key:"kicker",label:"Étiquette",value:"MARTINIQUE · DEPUIS 2024"},{key:"l1",label:"Titre — ligne 1",value:"VOTRE MARQUE"},{key:"l2",label:"Titre — ligne 2 (surlignée)",value:"MÉRITE MIEUX"},{key:"l3",label:"Titre — ligne 3",value:"QU’UN LOGO."},{key:"accent",label:"Accent manuscrit",value:"on s’occupe de tout"}],build:({c:e,a:l,ag:t})=>`
            <rect width="297" height="420" fill="${n.white}"/>
            ${S({cx:276,cy:26,rad:50})}
            ${S({cx:18,cy:250,rad:30,fill:"#F2F2F2"})}
            ${F({x:20,y:28,w:122,h:13.5,label:e.kicker,fs:5.6,bg:n.black,fg:n.yellow})}
            ${O([{t:e.l1},{t:e.l2,mode:"marker"},{t:e.l3}],{x:20,y:176,fs:28,lh:1.24,base:n.black,maxWidth:250})}
            ${b(e.accent,{x:22,y:268,fs:15,ff:u.hand,w:700,fill:n.black,rot:-3,lh:1})}
            ${A({x:20,y:286,w:257,h:.8,fill:n.black})}
            ${ie(t.services,{x:20,y:296,fs:6.2,fill:n.black,ls:1.1,maxWidth:257})}
            ${z({x:224,y:312,size:44,bg:n.white,fg:n.black})}
            ${b(`SCANNEZ POUR
VOTRE DEVIS`,{x:206,y:326,fs:5.4,lh:1.35,ff:u.head,w:700,fill:n.black,anchor:"end",up:!0})}
            ${U({x:0,y:372,w:297,h:48,rx:0,fill:n.black})}
            ${R(l,{x:20,y:378,w:70})}
            ${b(`${t.phone}
${t.site}`,{x:277,y:392,fs:6.4,lh:1.55,ff:u.body,w:600,fill:n.light,anchor:"end"})}
        `},{id:"flyer-a5-recto",name:"Flyer A5 — recto",family:"Flyer",group:"print",tone:"jaune",unit:"mm",w:148,h:210,dpi:300,margin:8,dims:"148 × 210 mm — 300 DPI",note:"Recto du flyer A5. Impression 350 g, pelliculage mat conseillé.",fields:[{key:"kicker",label:"Étiquette",value:"MARTINIQUE"},{key:"l1",label:"Titre — ligne 1",value:"VOTRE MARQUE"},{key:"l2",label:"Titre — ligne 2",value:"MÉRITE"},{key:"l3",label:"Titre — ligne 3",value:"MIEUX QU’UN"},{key:"l4",label:"Titre — ligne 4 (contour)",value:"LOGO."},{key:"accent",label:"Accent manuscrit",value:"on s’occupe de tout"},{key:"cta",label:"Appel à l’action",value:"DEVIS GRATUIT EN 48 H"}],build:({c:e,a:l,ag:t})=>`
            <rect width="148" height="210" fill="${n.yellow}"/>
            ${S({cx:132,cy:20,rad:26,fill:n.black,op:.08})}
            ${F({x:12,y:14,w:52,h:9,label:e.kicker,fs:4.4,bg:n.black,fg:n.yellow})}
            ${O([{t:e.l1},{t:e.l2},{t:e.l3},{t:e.l4,mode:"outline"}],{x:12,y:60,fs:15.5,lh:1.05,base:n.black,ls:-.2,maxWidth:124})}
            ${b(e.accent,{x:13,y:124,fs:9.5,ff:u.hand,w:700,fill:n.black,rot:-3,lh:1})}
            ${A({x:12,y:134,w:124,h:.6,fill:n.black})}
            ${ie(t.services,{x:12,y:142,fs:4.1,fill:n.black,ls:.6,maxWidth:124})}
            ${U({x:0,y:152,w:148,h:58,rx:0,fill:n.black})}
            ${R(l,{x:12,y:158,w:52})}
            ${F({x:12,y:192,w:82,h:10,label:e.cta,fs:4.6,rot:-2})}
            ${z({x:108,y:162,size:28,bg:n.white,fg:n.black})}
            ${b("SCANNEZ-MOI",{x:122,y:196,fs:3.2,ff:u.body,w:600,fill:n.light,anchor:"middle",ls:.6,lh:1})}
        `},{id:"flyer-a5-verso",name:"Flyer A5 — verso",family:"Flyer",group:"print",tone:"sombre",unit:"mm",w:148,h:210,dpi:300,margin:8,dims:"148 × 210 mm — 300 DPI",note:"Verso du flyer : détail des expertises et coordonnées.",fields:[{key:"title",label:"Titre",value:"NOS EXPERTISES"},{key:"s1",label:"Expertise 1",value:"Branding|Identité, logo, charte, positionnement."},{key:"s2",label:"Expertise 2",value:"Production vidéo|Tournage, montage, motion design."},{key:"s3",label:"Expertise 3",value:"Web design|Sites vitrines, e-commerce, refonte."},{key:"s4",label:"Expertise 4",value:"Stratégie digitale|Réseaux sociaux, contenu, publicité."}],build:({c:e,a:l,ag:t})=>{const a=[e.s1,e.s2,e.s3,e.s4].map(o=>String(o).split("|")).map(([o,s],f)=>{const r=62+f*26;return A({x:12,y:r-12,w:124,h:.35,fill:n.light,op:.25})+b(String(f+1).padStart(2,"0"),{x:12,y:r,fs:9,ff:u.head,w:700,fill:n.yellow,lh:1})+x(o||"",{x:30,y:r-1,fs:7.4,ff:u.head,w:700,fill:n.white,up:!0,ls:.2,lh:1,maxWidth:104})+b(be(s||"",46),{x:30,y:r+6.5,fs:4.3,lh:1.35,ff:u.body,w:400,fill:n.light,op:.8})}).join("");return`
                <rect width="148" height="210" fill="${n.black}"/>
                ${S({cx:148,cy:210,rad:46,fill:n.grey})}
                ${b(e.title,{x:12,y:30,fs:12,ff:u.head,w:700,fill:n.white,up:!0,ls:-.2,lh:1})}
                ${A({x:12,y:35,w:26,h:1.4})}
                ${a}
                ${U({x:12,y:172,w:124,h:26,rx:4,fill:n.yellow})}
                ${oe({x:19,y:187,size:11,fg:n.black,accent:n.white})}
                ${b(`${t.phone}
${t.email}`,{x:129,y:181,fs:4.4,lh:1.5,ff:u.body,w:600,fill:n.black,anchor:"end"})}
                ${x(t.site,{x:74,y:205,fs:4,ff:u.body,w:600,fill:n.light,anchor:"middle",ls:.8,up:!0,lh:1,maxWidth:124})}
            `}},{id:"flyer-a5-clair",name:"Flyer A5 — fond blanc",family:"Flyer",group:"print",tone:"clair",unit:"mm",w:148,h:210,dpi:300,margin:8,dims:"148 × 210 mm — 300 DPI",note:"Version claire : lisibilité maximale, impression plus économique.",fields:[{key:"kicker",label:"Étiquette",value:"OFFRE DE LANCEMENT"},{key:"l1",label:"Titre — ligne 1",value:"UN SITE QUI"},{key:"l2",label:"Titre — ligne 2 (surlignée)",value:"CONVERTIT"},{key:"l3",label:"Titre — ligne 3",value:"EN 3 SEMAINES."},{key:"b1",label:"Point 1",value:"Audit offert"},{key:"b2",label:"Point 2",value:"Design sur mesure"},{key:"b3",label:"Point 3",value:"Référencement inclus"},{key:"cta",label:"Appel à l’action",value:"DEVIS GRATUIT EN 48 H"}],build:({c:e,a:l,ag:t})=>`
            <rect width="148" height="210" fill="${n.white}"/>
            ${S({cx:140,cy:14,rad:30})}
            ${F({x:12,y:16,w:62,h:9.5,label:e.kicker,fs:4.2,bg:n.black,fg:n.yellow})}
            ${O([{t:e.l1},{t:e.l2,mode:"marker"},{t:e.l3}],{x:12,y:62,fs:14,lh:1.28,base:n.black,maxWidth:120})}
            ${[e.b1,e.b2,e.b3].map((i,a)=>Me(i,{x:12,y:122+a*12,fs:6.4,maxWidth:110})).join("")}
            ${b("on s’occupe de tout",{x:13,y:172,fs:8.5,ff:u.hand,w:700,fill:n.black,rot:-3,lh:1})}
            ${z({x:108,y:118,size:28,bg:n.white,fg:n.black})}
            ${U({x:0,y:180,w:148,h:30,rx:0,fill:n.black})}
            ${R(l,{x:12,y:184,w:40})}
            ${F({x:68,y:188,w:68,h:9.5,label:e.cta,fs:3.9,rot:-2})}
            ${x(`${t.phone}  ·  ${t.site}`,{x:136,y:205,fs:3.4,ff:u.body,w:600,fill:n.light,anchor:"end",lh:1,maxWidth:68})}
        `},{id:"carte-recto",name:"Carte de visite — recto",family:"Carte de visite",group:"print",tone:"sombre",unit:"mm",w:85,h:55,dpi:300,margin:5,dims:"85 × 55 mm — 300 DPI",note:"Format standard européen. Papier 400 g, angles droits.",fields:[{key:"claim",label:"Signature",value:"AGENCE DE COM DIGITALE · MARTINIQUE"}],build:({c:e,a:l})=>`
            <rect width="85" height="55" fill="${n.black}"/>
            ${S({cx:82,cy:53,rad:16})}
            ${S({cx:4,cy:3,rad:9,fill:n.grey})}
            ${R(l,{x:10,y:13,w:52})}
            ${A({x:10,y:42,w:18,h:1})}
            ${x(e.claim,{x:10,y:49,fs:2.9,ff:u.body,w:600,fill:n.light,ls:.45,up:!0,lh:1,maxWidth:62})}
        `},{id:"carte-recto-claire",name:"Carte de visite — recto blanc",family:"Carte de visite",group:"print",tone:"clair",unit:"mm",w:85,h:55,dpi:300,margin:5,dims:"85 × 55 mm — 300 DPI",note:"Recto clair : le logo maître sur blanc, sa configuration de référence.",fields:[{key:"claim",label:"Signature",value:"AGENCE DE COM DIGITALE · MARTINIQUE"}],build:({c:e,a:l})=>`
            <rect width="85" height="55" fill="${n.white}"/>
            ${S({cx:83,cy:54,rad:15})}
            ${R(l,{x:10,y:13,w:52,tone:"light"})}
            ${A({x:10,y:42,w:18,h:1,fill:n.black})}
            ${x(e.claim,{x:10,y:49,fs:2.9,ff:u.body,w:600,fill:n.black,ls:.45,up:!0,lh:1,maxWidth:58})}
        `},{id:"carte-verso",name:"Carte de visite — verso",family:"Carte de visite",group:"print",tone:"jaune",unit:"mm",w:85,h:55,dpi:300,margin:5,dims:"85 × 55 mm — 300 DPI",note:"Verso nominatif : dupliquez le gabarit par collaborateur.",fields:[{key:"person",label:"Nom",value:"JIE’N ZAMON"},{key:"role",label:"Fonction",value:"Directeur de création"}],build:({c:e,ag:l})=>`
            <rect width="85" height="55" fill="${n.yellow}"/>
            ${S({cx:3,cy:52,rad:13,fill:n.black,op:.07})}
            ${oe({x:8,y:15,size:9,fg:n.black,accent:n.white})}
            ${x(e.person,{x:8,y:30,fs:6.2,ff:u.head,w:700,fill:n.black,up:!0,ls:-.05,lh:1,maxWidth:62})}
            ${x(e.role,{x:8,y:35,fs:3.4,ff:u.body,w:400,fill:n.black,op:.75,lh:1,maxWidth:62})}
            ${A({x:8,y:39,w:14,h:.7,fill:n.black})}
            ${b(`${l.phone}
${l.email}
${l.site}`,{x:8,y:45,fs:3.2,lh:1.42,ff:u.body,w:600,fill:n.black})}
            ${K({cx:77,cy:47,rad:2.2,fill:n.black})}
        `},{id:"chevalet-a5",name:"Chevalet de table",family:"Chevalet",group:"print",tone:"sombre",unit:"mm",w:105,h:320,dpi:300,margin:8,dims:"105 × 320 mm (2 volets 105 × 148 + patte 24 mm)",note:"Pliage aux traits pointillés. Impression recto sur 350 g, rainage aux plis.",fields:[{key:"title",label:"Volet avant — titre",value:`SCANNEZ.
ON S’OCCUPE
DU RESTE.`},{key:"sub",label:"Volet avant — sous-titre",value:"Devis gratuit en 48 h"},{key:"back",label:"Volet arrière — titre",value:`BRANDING
VIDÉO
WEB`}],build:({c:e,a:l,ag:t})=>`
            <rect width="105" height="320" fill="${n.black}"/>

            <!-- Volet arrière (tête en bas : visible à l'envers une fois plié) -->
            <g transform="rotate(180 52.5 74)">
                ${O(String(e.back).split(`
`).map((i,a)=>({t:i,mode:a===1?"accent":"fill"})),{x:14,y:46,fs:13,lh:1.06,maxWidth:78})}
                ${A({x:14,y:96,w:22,h:1})}
                ${x(t.site,{x:14,y:108,fs:4.6,ff:u.body,w:600,fill:n.light,ls:.8,up:!0,lh:1,maxWidth:78})}
                ${oe({x:14,y:132,size:9,fg:n.white,accent:n.yellow})}
            </g>

            ${re({x1:0,y1:148,x2:105,y2:148})}

            <!-- Volet avant (face visible) -->
            ${S({cx:100,cy:156,rad:22})}
            ${F({x:12,y:158,w:46,h:9,label:"IMPAKT STUDIO",fs:4.2})}
            ${O(String(e.title).split(`
`).map((i,a)=>({t:i,mode:a===2?"accent":"fill"})),{x:12,y:194,fs:11.5,lh:1.08,maxWidth:82})}
            ${b(e.sub,{x:13,y:238,fs:8,ff:u.hand,w:700,fill:n.yellow,rot:-3,lh:1})}
            ${z({x:12,y:248,size:34,bg:n.white,fg:n.black})}
            ${b(`${t.phone}
${t.email}`,{x:93,y:258,fs:4.2,lh:1.5,ff:u.body,w:600,fill:n.light,anchor:"end"})}
            ${R(l,{x:54,y:268,w:40})}

            ${re({x1:0,y1:296,x2:105,y2:296})}

            <!-- Patte de collage -->
            ${U({x:0,y:296,w:105,h:24,rx:0,fill:n.grey})}
            ${b("PATTE DE COLLAGE — NE PAS IMPRIMER DE VISUEL",{x:52.5,y:310,fs:3.2,ff:u.body,w:600,fill:n.light,op:.5,anchor:"middle",ls:.5,lh:1})}
        `},{id:"chevalet-a5-clair",name:"Chevalet de table — blanc",family:"Chevalet",group:"print",tone:"clair",unit:"mm",w:105,h:320,dpi:300,margin:8,dims:"105 × 320 mm (2 volets 105 × 148 + patte 24 mm)",note:"Version claire pour les tables de restaurant, comptoirs et salons lumineux.",fields:[{key:"title",label:"Volet avant — titre",value:`ON REND
VOTRE MARQUE
VISIBLE.`},{key:"sub",label:"Volet avant — sous-titre",value:"scannez, on vous rappelle"},{key:"back",label:"Volet arrière — titre",value:`BRANDING
VIDÉO
WEB`}],build:({c:e,a:l,ag:t})=>`
            <rect width="105" height="320" fill="${n.white}"/>

            <g transform="rotate(180 52.5 74)">
                ${O(String(e.back).split(`
`).map((i,a)=>({t:i,mode:a===1?"marker":"fill"})),{x:14,y:46,fs:13,lh:1.24,base:n.black,maxWidth:78})}
                ${A({x:14,y:106,w:22,h:1,fill:n.black})}
                ${x(t.site,{x:14,y:110,fs:4.6,ff:u.body,w:600,fill:n.black,ls:.8,up:!0,lh:1,maxWidth:78})}
                ${R(l,{x:14,y:116,w:44,tone:"light"})}
            </g>

            ${re({x1:0,y1:148,x2:105,y2:148,color:"rgba(0,0,0,.3)"})}

            ${S({cx:101,cy:154,rad:22})}
            ${F({x:12,y:158,w:46,h:9,label:"IMPAKT STUDIO",fs:4.2,bg:n.black,fg:n.yellow})}
            ${O(String(e.title).split(`
`).map((i,a)=>({t:i,mode:a===2?"marker":"fill"})),{x:12,y:194,fs:11,lh:1.26,base:n.black,maxWidth:82})}
            ${b(e.sub,{x:13,y:244,fs:7.5,ff:u.hand,w:700,fill:n.black,rot:-3,lh:1})}
            ${z({x:12,y:250,size:32,bg:n.white,fg:n.black})}
            ${b(`${t.phone}
${t.email}`,{x:93,y:258,fs:4.2,lh:1.5,ff:u.body,w:600,fill:n.black,anchor:"end"})}
            ${R(l,{x:54,y:268,w:40,tone:"light"})}

            ${re({x1:0,y1:296,x2:105,y2:296,color:"rgba(0,0,0,.3)"})}
            ${U({x:0,y:296,w:105,h:24,rx:0,fill:"#F2F2F2"})}
            ${b("PATTE DE COLLAGE — NE PAS IMPRIMER DE VISUEL",{x:52.5,y:310,fs:3.2,ff:u.body,w:600,fill:n.black,op:.45,anchor:"middle",ls:.5,lh:1})}
        `},{id:"kakemono",name:"Kakémono roll-up",family:"Grand format",group:"print",tone:"sombre",unit:"mm",w:850,h:2e3,dpi:100,margin:60,dims:"850 × 2000 mm — 100 DPI (grand format)",note:"Zone basse de 200 mm masquée par le mécanisme : aucun contenu essentiel sous 1800 mm.",fields:[{key:"l1",label:"Titre — ligne 1",value:"ON CRÉE"},{key:"l2",label:"Titre — ligne 2 (contour)",value:"DES MARQUES"},{key:"l3",label:"Titre — ligne 3 (jaune)",value:"QUI MARQUENT."},{key:"accent",label:"Accent manuscrit",value:"parlons de votre projet"}],build:({c:e,a:l,ag:t})=>`
            <rect width="850" height="2000" fill="${n.black}"/>
            ${S({cx:790,cy:120,rad:210})}
            ${S({cx:40,cy:1180,rad:150,fill:n.grey})}
            ${R(l,{x:60,y:90,w:360})}
            ${F({x:60,y:300,w:420,h:54,label:t.claim,fs:24})}
            ${O([{t:e.l1},{t:e.l2,mode:"outline"},{t:e.l3,mode:"accent"}],{x:60,y:620,fs:96,lh:1.05,ls:-2,maxWidth:730})}
            ${b(e.accent,{x:64,y:920,fs:62,ff:u.hand,w:700,fill:n.yellow,rot:-3,lh:1})}
            ${A({x:60,y:966,w:730,h:4})}
            ${[0,1,2,3].map(i=>{const a=1040+i*108;return b(String(i+1).padStart(2,"0"),{x:60,y:a,fs:44,ff:u.head,w:700,fill:n.yellow,lh:1})+x(t.services[i]||"",{x:160,y:a,fs:44,ff:u.head,w:700,fill:n.white,up:!0,ls:1,lh:1,maxWidth:630})}).join("")}
            ${U({x:60,y:1450,w:730,h:230,rx:24,fill:n.grey})}
            ${z({x:96,y:1486,size:158,bg:n.white,fg:n.black})}
            ${b(`SCANNEZ POUR
VOTRE DEVIS`,{x:290,y:1540,fs:34,lh:1.2,ff:u.head,w:700,fill:n.yellow,up:!0})}
            ${b(`${t.phone}
${t.email}
${t.site}`,{x:290,y:1620,fs:24,lh:1.45,ff:u.body,w:400,fill:n.light})}
            ${b("ZONE MASQUÉE PAR LE MÉCANISME",{x:425,y:1900,fs:20,ff:u.body,w:600,fill:n.light,op:.25,anchor:"middle",ls:4,lh:1})}
        `},{id:"kakemono-clair",name:"Kakémono roll-up — blanc",family:"Grand format",group:"print",tone:"clair",unit:"mm",w:850,h:2e3,dpi:100,margin:60,dims:"850 × 2000 mm — 100 DPI (grand format)",note:"Version claire : recommandée en stand éclairé et devant un mur sombre.",fields:[{key:"l1",label:"Titre — ligne 1",value:"ON CRÉE"},{key:"l2",label:"Titre — ligne 2 (surlignée)",value:"DES MARQUES"},{key:"l3",label:"Titre — ligne 3",value:"QUI MARQUENT."},{key:"accent",label:"Accent manuscrit",value:"parlons de votre projet"}],build:({c:e,a:l,ag:t})=>`
            <rect width="850" height="2000" fill="${n.white}"/>
            ${S({cx:810,cy:100,rad:200})}
            ${S({cx:20,cy:1240,rad:130,fill:"#F2F2F2"})}
            ${R(l,{x:60,y:110,w:360,tone:"light"})}
            ${F({x:60,y:320,w:420,h:54,label:t.claim,fs:24,bg:n.black,fg:n.yellow})}
            ${O([{t:e.l1},{t:e.l2,mode:"marker"},{t:e.l3}],{x:60,y:640,fs:94,lh:1.24,base:n.black,maxWidth:720})}
            ${b(e.accent,{x:64,y:985,fs:62,ff:u.hand,w:700,fill:n.black,rot:-3,lh:1})}
            ${A({x:60,y:1026,w:730,h:4,fill:n.black})}
            ${[0,1,2,3].map(i=>{const a=1100+i*100;return K({cx:76,cy:a-14,rad:15})+x(t.services[i]||"",{x:120,y:a,fs:42,ff:u.head,w:700,fill:n.black,up:!0,ls:1,lh:1,maxWidth:660})}).join("")}
            ${U({x:60,y:1480,w:730,h:240,rx:24,fill:n.black})}
            ${z({x:96,y:1520,size:158,bg:n.white,fg:n.black})}
            ${b(`SCANNEZ POUR
VOTRE DEVIS`,{x:290,y:1574,fs:34,lh:1.2,ff:u.head,w:700,fill:n.yellow,up:!0})}
            ${b(`${t.phone}
${t.email}
${t.site}`,{x:290,y:1654,fs:24,lh:1.45,ff:u.body,w:400,fill:n.light})}
            ${b("ZONE MASQUÉE PAR LE MÉCANISME",{x:425,y:1900,fs:20,ff:u.body,w:600,fill:n.black,op:.2,anchor:"middle",ls:4,lh:1})}
        `},{id:"banderole",name:"Banderole bâche",family:"Grand format",group:"print",tone:"sombre",unit:"mm",w:3e3,h:1e3,dpi:50,margin:120,dims:"3000 × 1000 mm — 50 DPI (lecture à distance)",note:"Bâche PVC 510 g avec œillets tous les 500 mm : garder 120 mm de marge franche.",fields:[{key:"l1",label:"Titre",value:"IMPAKT STUDIO"},{key:"l2",label:"Sous-titre",value:"BRANDING · VIDÉO · WEB · SOCIAL"}],build:({c:e,a:l,ag:t})=>`
            <rect width="3000" height="1000" fill="${n.black}"/>
            ${S({cx:2960,cy:40,rad:320})}
            ${S({cx:60,cy:960,rad:220,fill:n.grey})}
            ${R(l,{x:140,y:320,w:700})}
            ${A({x:900,y:260,w:5,h:480,fill:n.yellow})}
            ${x(e.l1,{x:980,y:470,fs:190,ff:u.head,w:700,fill:n.white,up:!0,ls:-4,lh:1,maxWidth:1900})}
            ${x(e.l2,{x:985,y:570,fs:62,ff:u.body,w:600,fill:n.yellow,up:!0,ls:8,lh:1,maxWidth:1900})}
            ${b(`${t.phone}   ·   ${t.site}`,{x:985,y:680,fs:58,ff:u.body,w:400,fill:n.light,lh:1})}
            ${[500,1e3,1500,2e3,2500].map(i=>K({cx:i,cy:30,rad:14,fill:n.light,op:.18})+K({cx:i,cy:970,rad:14,fill:n.light,op:.18})).join("")}
        `},{id:"sticker-rond",name:"Sticker rond",family:"Goodies",group:"print",tone:"sombre",unit:"mm",w:80,h:80,dpi:300,margin:6,dims:"Ø 80 mm — 300 DPI",note:"Découpe circulaire : prévoir 2 mm de débord. Vinyle mat.",fields:[{key:"ring",label:"Texte du cercle",value:"AGENCE DE COM · MARTINIQUE ·"}],build:({c:e,a:l})=>`
            <defs>
                <path id="ringPath" d="M 40 40 m -30 0 a 30 30 0 1 1 60 0 a 30 30 0 1 1 -60 0"/>
            </defs>
            <circle cx="40" cy="40" r="40" fill="${n.yellow}"/>
            <circle cx="40" cy="40" r="33.5" fill="${n.black}"/>
            <text font-family="${u.body}" font-size="3.5" font-weight="600" fill="${n.yellow}" letter-spacing="1.1">
                <textPath href="#ringPath" startOffset="2%">${String(e.ring).toLocaleUpperCase("fr")}</textPath>
            </text>
            ${R(l,{x:14,y:28,w:52})}
            ${K({cx:40,cy:62,rad:2})}
        `},{id:"badge",name:"Badge événement",family:"Événement",group:"print",tone:"sombre",unit:"mm",w:90,h:130,dpi:300,margin:7,dims:"90 × 130 mm — 300 DPI",note:"Porte-badge vertical : réserver les 18 mm hauts pour la fente du cordon.",fields:[{key:"person",label:"Nom",value:"JIE’N ZAMON"},{key:"role",label:"Fonction",value:"DIRECTEUR DE CRÉATION"},{key:"event",label:"Événement",value:"SALON DU NUMÉRIQUE · FDF 2026"}],build:({c:e,a:l})=>`
            <rect width="90" height="130" fill="${n.black}"/>
            <rect x="30" y="8" width="30" height="4" rx="2" fill="${n.grey}"/>
            ${S({cx:88,cy:128,rad:26})}
            ${R(l,{x:17,y:24,w:56})}
            ${A({x:20,y:58,w:50,h:.6,fill:n.light,op:.3})}
            ${x(e.person,{x:45,y:76,fs:8.4,ff:u.head,w:700,fill:n.white,anchor:"middle",up:!0,ls:-.1,lh:1,maxWidth:76})}
            ${x(e.role,{x:45,y:84,fs:3.6,ff:u.body,w:600,fill:n.yellow,anchor:"middle",ls:.6,up:!0,lh:1,maxWidth:76})}
            ${F({x:12,y:100,w:66,h:10,label:e.event,fs:3.4,rot:-2})}
            ${b("impakt-studio",{x:45,y:124,fs:3,ff:u.body,w:600,fill:n.light,op:.5,anchor:"middle",ls:1,up:!0,lh:1})}
        `},{id:"post-instagram",name:"Post Instagram 1:1",family:"Réseaux sociaux",group:"digital",tone:"sombre",unit:"px",w:1080,h:1080,margin:72,dims:"1080 × 1080 px",note:"Garder les textes à plus de 72 px des bords (recadrage du fil).",fields:[{key:"kicker",label:"Étiquette",value:"CONSEIL N°01"},{key:"l1",label:"Titre — ligne 1",value:"UN LOGO"},{key:"l2",label:"Titre — ligne 2 (contour)",value:"N’EST PAS"},{key:"l3",label:"Titre — ligne 3 (jaune)",value:"UNE MARQUE."},{key:"accent",label:"Accent manuscrit",value:"on t’explique →"}],build:({c:e,a:l,ag:t})=>`
            <rect width="1080" height="1080" fill="${n.black}"/>
            ${S({cx:1040,cy:60,rad:170})}
            ${S({cx:60,cy:1020,rad:120,fill:n.grey})}
            ${F({x:72,y:80,w:250,h:54,label:e.kicker,fs:25})}
            ${O([{t:e.l1},{t:e.l2,mode:"outline"},{t:e.l3,mode:"accent"}],{x:72,y:480,fs:122,lh:1.02,ls:-3,maxWidth:936})}
            ${b(e.accent,{x:78,y:790,fs:62,ff:u.hand,w:700,fill:n.yellow,rot:-3,lh:1})}
            ${A({x:72,y:860,w:936,h:3})}
            ${R(l,{x:72,y:900,w:260})}
            ${x(t.site,{x:1008,y:970,fs:30,ff:u.body,w:600,fill:n.light,anchor:"end",ls:2,up:!0,lh:1,maxWidth:520})}
        `},{id:"post-instagram-clair",name:"Post Instagram 1:1 — fond blanc",family:"Réseaux sociaux",group:"digital",tone:"clair",unit:"px",w:1080,h:1080,margin:72,dims:"1080 × 1080 px",note:"Version claire : idéale en alternance avec les posts sombres pour rythmer le fil.",fields:[{key:"kicker",label:"Étiquette",value:"CONSEIL N°02"},{key:"l1",label:"Titre — ligne 1",value:"VOTRE SITE"},{key:"l2",label:"Titre — ligne 2 (surlignée)",value:"DOIT VENDRE"},{key:"l3",label:"Titre — ligne 3",value:"PAS JUSTE PLAIRE."},{key:"accent",label:"Accent manuscrit",value:"on t’explique →"}],build:({c:e,a:l,ag:t})=>`
            <rect width="1080" height="1080" fill="${n.white}"/>
            ${S({cx:1050,cy:50,rad:165})}
            ${S({cx:40,cy:1040,rad:130,fill:"#F2F2F2"})}
            ${F({x:72,y:80,w:250,h:54,label:e.kicker,fs:25,bg:n.black,fg:n.yellow})}
            ${O([{t:e.l1},{t:e.l2,mode:"marker"},{t:e.l3}],{x:72,y:440,fs:104,lh:1.28,base:n.black,maxWidth:900})}
            ${b(e.accent,{x:78,y:800,fs:62,ff:u.hand,w:700,fill:n.black,rot:-3,lh:1})}
            ${A({x:72,y:862,w:936,h:3,fill:n.black})}
            ${R(l,{x:72,y:900,w:260,tone:"light"})}
            ${x(t.site,{x:1008,y:970,fs:30,ff:u.body,w:600,fill:n.black,anchor:"end",ls:2,up:!0,lh:1,maxWidth:520})}
        `},{id:"post-citation-clair",name:"Post citation 4:5 — fond blanc",family:"Réseaux sociaux",group:"digital",tone:"clair",unit:"px",w:1080,h:1350,margin:80,dims:"1080 × 1350 px (4:5)",note:"Le format portrait occupe le maximum d’écran dans le fil Instagram.",fields:[{key:"quote",label:"Citation",value:`Une marque forte,
c’est une promesse
qu’on tient.`},{key:"author",label:"Auteur",value:"JIE’N ZAMON"},{key:"role",label:"Fonction",value:"Directeur de création · IMPAKT STUDIO"}],build:({c:e,a:l,ag:t})=>{const i=String(e.quote).split(`
`);return`
                <rect width="1080" height="1350" fill="${n.white}"/>
                ${S({cx:1055,cy:1330,rad:190})}
                <!-- Guillemet en filigrane, posé derrière le texte -->
                ${b("“",{x:700,y:620,fs:460,ff:u.head,w:700,fill:n.yellow,op:.3,lh:1})}
                ${R(l,{x:80,y:84,w:230,tone:"light"})}
                ${i.map((a,o)=>x(a,{x:80,y:460+o*118,fs:84,ff:u.head,w:700,fill:n.black,up:!0,ls:-2,lh:1,maxWidth:920})).join("")}
                ${A({x:80,y:920,w:140,h:6,fill:n.black})}
                ${x(e.author,{x:80,y:1e3,fs:44,ff:u.head,w:700,fill:n.black,up:!0,ls:1,lh:1,maxWidth:900})}
                ${x(e.role,{x:80,y:1046,fs:28,ff:u.body,w:400,fill:n.black,op:.65,lh:1,maxWidth:900})}
                ${F({x:80,y:1150,w:300,h:70,label:"PARLONS-EN",fs:28,bg:n.black,fg:n.yellow})}
                ${x(`${t.phone}  ·  ${t.site}`,{x:1e3,y:1200,fs:26,ff:u.body,w:600,fill:n.black,anchor:"end",lh:1,maxWidth:560})}
            `}},{id:"story-instagram",name:"Story / Reel 9:16",family:"Réseaux sociaux",group:"digital",tone:"sombre",unit:"px",w:1080,h:1920,margin:150,dims:"1080 × 1920 px",note:"Zones sûres : 250 px en haut, 350 px en bas (interface Instagram).",fields:[{key:"kicker",label:"Étiquette",value:"NOUVEAU"},{key:"l1",label:"Titre — ligne 1",value:"TON SITE"},{key:"l2",label:"Titre — ligne 2 (jaune)",value:"EN 3"},{key:"l3",label:"Titre — ligne 3",value:"SEMAINES."},{key:"cta",label:"Appel à l’action",value:"SWIPE UP POUR TON DEVIS"}],build:({c:e,a:l,ag:t})=>`
            <rect width="1080" height="1920" fill="${n.black}"/>
            ${S({cx:1060,cy:300,rad:260})}
            ${S({cx:20,cy:1500,rad:200,fill:n.grey})}
            ${R(l,{x:90,y:250,w:300})}
            ${F({x:90,y:470,w:230,h:62,label:e.kicker,fs:28})}
            ${O([{t:e.l1},{t:e.l2,mode:"accent"},{t:e.l3,mode:"outline"}],{x:90,y:760,fs:132,lh:1.02,ls:-3,maxWidth:900})}
            ${A({x:90,y:1130,w:200,h:6})}
            ${ie(t.services,{x:90,y:1200,fs:30,fill:n.light,ls:2,maxWidth:900})}
            ${b(`${t.phone}
${t.email}`,{x:90,y:1300,fs:34,lh:1.45,ff:u.body,w:400,fill:n.light,op:.85})}
            ${F({x:90,y:1480,w:620,h:90,label:e.cta,fs:34,rot:-2})}
            ${x(t.site,{x:540,y:1620,fs:32,ff:u.body,w:600,fill:n.light,anchor:"middle",ls:3,up:!0,lh:1,maxWidth:900})}
        `},{id:"story-instagram-clair",name:"Story / Reel 9:16 — fond blanc",family:"Réseaux sociaux",group:"digital",tone:"clair",unit:"px",w:1080,h:1920,margin:150,dims:"1080 × 1920 px",note:"Story claire : les stickers et sondages Instagram y ressortent mieux.",fields:[{key:"kicker",label:"Étiquette",value:"OFFRE DU MOIS"},{key:"l1",label:"Titre — ligne 1",value:"AUDIT DE"},{key:"l2",label:"Titre — ligne 2 (surlignée)",value:"VOTRE MARQUE"},{key:"l3",label:"Titre — ligne 3",value:"OFFERT."},{key:"b1",label:"Point 1",value:"Diagnostic complet"},{key:"b2",label:"Point 2",value:"Plan d’action écrit"},{key:"b3",label:"Point 3",value:"Sans engagement"},{key:"cta",label:"Appel à l’action",value:"ENVOYEZ-NOUS UN MESSAGE"}],build:({c:e,a:l,ag:t})=>`
            <rect width="1080" height="1920" fill="${n.white}"/>
            ${S({cx:1070,cy:240,rad:250})}
            ${S({cx:10,cy:1560,rad:190,fill:"#F2F2F2"})}
            ${R(l,{x:90,y:250,w:300,tone:"light"})}
            ${F({x:90,y:470,w:300,h:62,label:e.kicker,fs:26,bg:n.black,fg:n.yellow})}
            ${O([{t:e.l1},{t:e.l2,mode:"marker"},{t:e.l3}],{x:90,y:700,fs:112,lh:1.3,base:n.black,maxWidth:890})}
            ${[e.b1,e.b2,e.b3].map((i,a)=>Me(i,{x:90,y:1130+a*90,fs:44,maxWidth:850})).join("")}
            ${A({x:90,y:1400,w:200,h:6,fill:n.black})}
            ${b("réponse en 48 h",{x:92,y:1470,fs:66,ff:u.hand,w:700,fill:n.black,rot:-2,lh:1})}
            ${F({x:90,y:1540,w:660,h:90,label:e.cta,fs:30,bg:n.black,fg:n.yellow,rot:-2})}
            ${x(`${t.phone}  ·  ${t.site}`,{x:540,y:1700,fs:32,ff:u.body,w:600,fill:n.black,anchor:"middle",ls:2,up:!0,lh:1,maxWidth:900})}
        `},{id:"banniere-linkedin",name:"Bannière LinkedIn",family:"Réseaux sociaux",group:"digital",tone:"sombre",unit:"px",w:1584,h:396,margin:40,dims:"1584 × 396 px",note:"Le logo de page LinkedIn recouvre le coin bas-gauche : rien d’essentiel sous x < 380 px.",fields:[{key:"l1",label:"Accroche",value:"ON NE FAIT PAS DU BRUIT."},{key:"l2",label:"Accroche (jaune)",value:"ON FAIT DE L’IMPAKT."}],build:({c:e,a:l,ag:t})=>`
            <rect width="1584" height="396" fill="${n.black}"/>
            ${S({cx:1560,cy:20,rad:210})}
            ${S({cx:200,cy:396,rad:130,fill:n.grey})}
            ${R(l,{x:460,y:60,w:250})}
            ${x(e.l1,{x:460,y:250,fs:52,ff:u.head,w:700,fill:n.white,up:!0,ls:-.5,lh:1,maxWidth:800})}
            ${x(e.l2,{x:460,y:306,fs:52,ff:u.head,w:700,fill:n.yellow,up:!0,ls:-.5,lh:1,maxWidth:800})}
            ${A({x:460,y:336,w:120,h:4})}
            ${x(`${t.site}  ·  ${t.phone}`,{x:1544,y:356,fs:26,ff:u.body,w:600,fill:n.light,anchor:"end",ls:1.5,up:!0,lh:1,maxWidth:620})}
            ${ie(t.services,{x:1544,y:60,fs:24,fill:n.black,ls:2,anchor:"end",maxWidth:380})}
        `},{id:"banniere-linkedin-claire",name:"Bannière LinkedIn — fond blanc",family:"Réseaux sociaux",group:"digital",tone:"clair",unit:"px",w:1584,h:396,margin:40,dims:"1584 × 396 px",note:"Version claire, plus institutionnelle sur un profil LinkedIn.",fields:[{key:"l1",label:"Accroche",value:"BRANDING · VIDÉO · WEB"},{key:"l2",label:"Accroche (surlignée)",value:"EN MARTINIQUE"}],build:({c:e,a:l,ag:t})=>`
            <rect width="1584" height="396" fill="${n.white}"/>
            ${S({cx:1570,cy:10,rad:200})}
            ${S({cx:180,cy:396,rad:120,fill:"#F2F2F2"})}
            ${R(l,{x:460,y:56,w:250,tone:"light"})}
            ${x(e.l1,{x:460,y:250,fs:50,ff:u.head,w:700,fill:n.black,up:!0,ls:-.5,lh:1,maxWidth:780})}
            ${We(e.l2,{x:460,y:320,fs:50,ff:u.head,w:700,ls:-.5,up:!0,maxWidth:780})}
            ${x(`${t.site}  ·  ${t.phone}`,{x:1544,y:356,fs:26,ff:u.body,w:600,fill:n.black,anchor:"end",ls:1.5,up:!0,lh:1,maxWidth:600})}
        `},{id:"signature-email",name:"Signature e-mail",family:"Digital",group:"digital",tone:"sombre",unit:"px",w:600,h:180,margin:16,dims:"600 × 180 px",note:"À insérer en image dans la signature. Exporter en ×2 pour les écrans Retina.",fields:[{key:"person",label:"Nom",value:"JIE’N ZAMON"},{key:"role",label:"Fonction",value:"Directeur de création"}],build:({c:e,a:l,ag:t})=>`
            <rect width="600" height="180" rx="14" fill="${n.black}"/>
            ${S({cx:592,cy:8,rad:62})}
            ${R(l,{x:24,y:56,w:160})}
            ${A({x:200,y:40,w:2,h:100,fill:n.yellow})}
            ${x(e.person,{x:226,y:66,fs:26,ff:u.head,w:700,fill:n.white,up:!0,ls:-.2,lh:1,maxWidth:350})}
            ${x(e.role,{x:226,y:88,fs:15,ff:u.body,w:600,fill:n.yellow,lh:1,maxWidth:350})}
            ${x(`${t.phone}  ·  ${t.email}`,{x:226,y:116,fs:14,ff:u.body,w:400,fill:n.light,op:.85,lh:1,maxWidth:350})}
            ${x(t.site,{x:226,y:138,fs:14,ff:u.body,w:600,fill:n.light,op:.6,lh:1,maxWidth:350})}
        `},{id:"signature-email-claire",name:"Signature e-mail — fond blanc",family:"Digital",group:"digital",tone:"clair",unit:"px",w:600,h:180,margin:16,dims:"600 × 180 px",note:"Version claire : se fond dans le corps blanc des messageries.",fields:[{key:"person",label:"Nom",value:"JIE’N ZAMON"},{key:"role",label:"Fonction",value:"Directeur de création"}],build:({c:e,a:l,ag:t})=>`
            <rect width="600" height="180" rx="14" fill="${n.white}"/>
            <rect x="0" y="0" width="600" height="180" rx="14" fill="none" stroke="#E6E6E6" stroke-width="2"/>
            ${S({cx:596,cy:4,rad:52})}
            ${R(l,{x:24,y:56,w:160,tone:"light"})}
            ${A({x:200,y:40,w:2,h:100,fill:n.yellow})}
            ${x(e.person,{x:226,y:66,fs:26,ff:u.head,w:700,fill:n.black,up:!0,ls:-.2,lh:1,maxWidth:340})}
            ${x(e.role,{x:226,y:88,fs:15,ff:u.body,w:600,fill:n.black,op:.7,lh:1,maxWidth:340})}
            ${x(`${t.phone}  ·  ${t.email}`,{x:226,y:116,fs:14,ff:u.body,w:400,fill:n.black,op:.8,lh:1,maxWidth:340})}
            ${x(t.site,{x:226,y:138,fs:14,ff:u.body,w:600,fill:n.black,op:.55,lh:1,maxWidth:340})}
        `},{id:"charte-planche",name:"Planche de charte A3",family:"Charte",group:"charte",tone:"sombre",unit:"mm",w:420,h:297,dpi:300,margin:22,dims:"420 × 297 mm — 300 DPI",note:"Récapitulatif de l’identité : à transmettre aux imprimeurs et partenaires.",fields:[{key:"title",label:"Titre",value:"CHARTE GRAPHIQUE"},{key:"version",label:"Version",value:"V1 · 2026"}],build:({c:e,a:l,brand:t,ag:i})=>{const a=t.colors.primary,o=t.colors.secondary,s=a.map((h,p)=>{const m=22+p*66;return U({x:m,y:88,w:58,h:52,rx:4,fill:h.hex,stroke:"rgba(255,255,255,.18)",sw:.3})+x(h.name,{x:m,y:150,fs:4.4,ff:u.head,w:700,fill:n.white,up:!0,ls:.2,lh:1,maxWidth:58})+b(h.hex,{x:m,y:157,fs:4.6,ff:u.body,w:600,fill:n.yellow,lh:1})+b(`RVB ${h.rgb}`,{x:m,y:163,fs:3.2,ff:u.body,w:400,fill:n.light,op:.7,lh:1})+b(`CMJN ${h.cmyk}`,{x:m,y:168,fs:3.2,ff:u.body,w:400,fill:n.light,op:.7,lh:1})}).join(""),f=o.map((h,p)=>{const m=22+p*48;return U({x:m,y:184,w:42,h:20,rx:3,fill:h.hex,stroke:"rgba(255,255,255,.18)",sw:.3})+x(h.name,{x:m,y:210,fs:3.1,ff:u.head,w:700,fill:n.white,up:!0,ls:.15,lh:1,maxWidth:44})+b(h.hex,{x:m,y:215,fs:3.1,ff:u.body,w:400,fill:n.light,op:.7,lh:1})}).join(""),r=t.fonts.map((h,p)=>{const m=96+p*34;return A({x:232,y:m-12,w:166,h:.3,fill:n.light,op:.2})+x(h.specimen,{x:232,y:m,fs:12,ff:h.family,w:700,fill:n.white,lh:1,maxWidth:166})+b(`${h.family} — ${h.weights}`,{x:232,y:m+8,fs:3.8,ff:u.head,w:700,fill:n.yellow,up:!0,ls:.5,lh:1})+b(be(h.usage,62),{x:232,y:m+14,fs:3.1,lh:1.3,ff:u.body,w:400,fill:n.light,op:.7})}).join(""),c=t.logo.do.map(h=>`+  ${h}`).join(`
`),d=t.logo.dont.map(h=>`×  ${h}`).join(`
`);return`
                <rect width="420" height="297" fill="${n.black}"/>
                ${S({cx:418,cy:2,rad:44})}

                ${oe({x:22,y:44,size:20,fg:n.white,accent:n.yellow,sub:i.claim,subColor:n.light})}
                ${F({x:300,y:26,w:98,h:13,label:e.title,fs:5.6})}
                ${b(e.version,{x:398,y:50,fs:3.6,ff:u.body,w:600,fill:n.light,op:.6,anchor:"end",ls:1,up:!0,lh:1})}
                ${A({x:22,y:62,w:376,h:.8})}

                ${b("01 — COULEURS",{x:22,y:78,fs:6,ff:u.head,w:700,fill:n.white,up:!0,ls:.6,lh:1})}
                ${s}
                ${b("SECONDAIRES",{x:22,y:179,fs:3.6,ff:u.head,w:700,fill:n.yellow,up:!0,ls:.8,lh:1})}
                ${f}

                ${b("02 — TYPOGRAPHIE",{x:232,y:78,fs:6,ff:u.head,w:700,fill:n.white,up:!0,ls:.6,lh:1})}
                ${r}

                ${A({x:22,y:228,w:376,h:.4,fill:n.light,op:.25})}
                ${b("03 — LOGO",{x:22,y:240,fs:6,ff:u.head,w:700,fill:n.white,up:!0,ls:.6,lh:1})}
                ${R(l,{x:26,y:250,w:62,tone:"light",chip:!0,pad:3,rx:3})}
                ${R(l,{x:104,y:250,w:62})}
                ${b("Sur fond clair",{x:26,y:288,fs:2.9,ff:u.body,w:400,fill:n.light,op:.6,lh:1})}
                ${b("Sur fond sombre",{x:104,y:288,fs:2.9,ff:u.body,w:400,fill:n.light,op:.6,lh:1})}
                ${b(c,{x:186,y:248,fs:3.2,lh:1.5,ff:u.body,w:400,fill:n.yellow})}
                ${b(d,{x:300,y:248,fs:3.2,lh:1.5,ff:u.body,w:400,fill:n.light,op:.6})}
                ${b(t.logo.clearspace,{x:22,y:293,fs:2.9,ff:u.body,w:400,fill:n.light,op:.45,lh:1})}
            `}},{id:"charte-planche-claire",name:"Planche de charte A3 — fond blanc",family:"Charte",group:"charte",tone:"clair",unit:"mm",w:420,h:297,dpi:300,margin:22,dims:"420 × 297 mm — 300 DPI",note:"Version imprimable de la charte : lisible en noir et blanc, économe en encre.",fields:[{key:"title",label:"Titre",value:"CHARTE GRAPHIQUE"},{key:"version",label:"Version",value:"V1 · 2026"}],build:({c:e,a:l,brand:t,ag:i})=>{const a=t.colors.primary,o=t.colors.secondary,s=a.map((c,d)=>{const h=22+d*66;return U({x:h,y:88,w:58,h:52,rx:4,fill:c.hex,stroke:"rgba(0,0,0,.15)",sw:.3})+x(c.name,{x:h,y:150,fs:4.4,ff:u.head,w:700,fill:n.black,up:!0,ls:.2,lh:1,maxWidth:58})+b(c.hex,{x:h,y:157,fs:4.6,ff:u.body,w:600,fill:n.black,lh:1})+b(`RVB ${c.rgb}`,{x:h,y:163,fs:3.2,ff:u.body,w:400,fill:n.black,op:.6,lh:1})+b(`CMJN ${c.cmyk}`,{x:h,y:168,fs:3.2,ff:u.body,w:400,fill:n.black,op:.6,lh:1})}).join(""),f=o.map((c,d)=>{const h=22+d*48;return U({x:h,y:184,w:42,h:20,rx:3,fill:c.hex,stroke:"rgba(0,0,0,.15)",sw:.3})+x(c.name,{x:h,y:210,fs:3.1,ff:u.head,w:700,fill:n.black,up:!0,ls:.15,lh:1,maxWidth:44})+b(c.hex,{x:h,y:215,fs:3.1,ff:u.body,w:400,fill:n.black,op:.6,lh:1})}).join(""),r=t.fonts.map((c,d)=>{const h=96+d*34;return A({x:232,y:h-12,w:166,h:.3,fill:n.black,op:.15})+x(c.specimen,{x:232,y:h,fs:12,ff:c.family,w:700,fill:n.black,lh:1,maxWidth:166})+b(`${c.family} — ${c.weights}`,{x:232,y:h+8,fs:3.8,ff:u.head,w:700,fill:n.black,up:!0,ls:.5,lh:1})+b(be(c.usage,62),{x:232,y:h+14,fs:3.1,lh:1.3,ff:u.body,w:400,fill:n.black,op:.6})}).join("");return`
                <rect width="420" height="297" fill="${n.white}"/>
                ${S({cx:418,cy:2,rad:40})}

                ${R(l,{x:22,y:24,w:120,tone:"light"})}
                ${F({x:300,y:26,w:98,h:13,label:e.title,fs:5.6,bg:n.black,fg:n.yellow})}
                ${b(e.version,{x:398,y:50,fs:3.6,ff:u.body,w:600,fill:n.black,op:.6,anchor:"end",ls:1,up:!0,lh:1})}
                ${A({x:22,y:62,w:376,h:.8,fill:n.black})}

                ${b("01 — COULEURS",{x:22,y:78,fs:6,ff:u.head,w:700,fill:n.black,up:!0,ls:.6,lh:1})}
                ${s}
                ${b("SECONDAIRES",{x:22,y:179,fs:3.6,ff:u.head,w:700,fill:n.black,up:!0,ls:.8,lh:1})}
                ${f}

                ${b("02 — TYPOGRAPHIE",{x:232,y:78,fs:6,ff:u.head,w:700,fill:n.black,up:!0,ls:.6,lh:1})}
                ${r}

                ${A({x:22,y:228,w:376,h:.4,fill:n.black,op:.2})}
                ${b("03 — LOGO",{x:22,y:240,fs:6,ff:u.head,w:700,fill:n.black,up:!0,ls:.6,lh:1})}
                ${R(l,{x:26,y:250,w:62,tone:"light"})}
                ${U({x:98,y:244,w:74,h:40,rx:3,fill:n.black})}
                ${R(l,{x:104,y:250,w:62})}
                ${b("Sur fond clair",{x:26,y:290,fs:2.9,ff:u.body,w:400,fill:n.black,op:.6,lh:1})}
                ${b("Sur fond sombre",{x:104,y:290,fs:2.9,ff:u.body,w:400,fill:n.black,op:.6,lh:1})}
                ${b(t.logo.do.map(c=>`+  ${c}`).join(`
`),{x:186,y:248,fs:3.2,lh:1.5,ff:u.body,w:400,fill:n.black})}
                ${b(t.logo.dont.map(c=>`×  ${c}`).join(`
`),{x:300,y:248,fs:3.2,lh:1.5,ff:u.body,w:400,fill:n.black,op:.6})}
                ${b(t.logo.clearspace,{x:22,y:293,fs:2.9,ff:u.body,w:400,fill:n.black,op:.45,lh:1})}
            `}}],De=e=>Object.fromEntries(e.fields.map(l=>[l.key,l.value])),ee=window.__KIT__||{},ll=[{family:"Fredoka",weight:600,file:"fredoka-latin-600-normal.woff2"},{family:"Fredoka",weight:700,file:"fredoka-latin-700-normal.woff2"},{family:"Space Grotesk",weight:400,file:"space-grotesk-latin-400-normal.woff2"},{family:"Space Grotesk",weight:700,file:"space-grotesk-latin-700-normal.woff2"},{family:"Inter",weight:400,file:"inter-latin-400-normal.woff2"},{family:"Inter",weight:600,file:"inter-latin-600-normal.woff2"},{family:"Caveat",weight:700,file:"caveat-latin-700-normal.woff2"}],tl=e=>{const l=new Uint8Array(e),t=32768;let i="";for(let a=0;a<l.length;a+=t)i+=String.fromCharCode.apply(null,l.subarray(a,a+t));return btoa(i)};async function Ue(e,l){const t=await fetch(e);if(!t.ok)throw new Error(`Ressource introuvable : ${e}`);const i=await t.arrayBuffer();return`data:${l};base64,${tl(i)}`}const ye=e=>new Promise((l,t)=>{const i=new Image;i.onload=()=>l(i),i.onerror=()=>t(new Error("Image illisible")),i.src=e});let se=null;async function me(){if(se)return se;const e=(ee.assets?.fontsBase||"/fonts/kit/").replace(/\/?$/,"/");return se=(await Promise.all(ll.map(async t=>{const i=await Ue(e+t.file,"font/woff2");return`@font-face{font-family:'${t.family}';font-style:normal;font-weight:${t.weight};src:url(${i}) format('woff2');}`}))).join(""),se}async function il(e,l=.015){const t=await ye(e),i=document.createElement("canvas");i.width=t.naturalWidth,i.height=t.naturalHeight;const a=i.getContext("2d");a.drawImage(t,0,0);const{data:o}=a.getImageData(0,0,i.width,i.height);let s=i.width,f=i.height,r=-1,c=-1;for(let w=0;w<i.height;w++)for(let k=0;k<i.width;k++)o[(w*i.width+k)*4+3]>8&&(k<s&&(s=k),k>r&&(r=k),w<f&&(f=w),w>c&&(c=w));if(r<0)return{src:e,ratio:i.width/i.height};const d=r-s+1,h=c-f+1,p=Math.round(Math.max(d,h)*l),m=document.createElement("canvas");return m.width=d+p*2,m.height=h+p*2,m.getContext("2d").drawImage(t,s,f,d,h,p,p,d,h),{src:m.toDataURL("image/png"),ratio:m.width/m.height}}async function al(){const e=await Ue(ee.assets?.logo,"image/png"),{src:l,ratio:t}=await il(e),i=await nl(l);return{logo:l,logoWhite:i,master:e,ratio:t}}async function nl(e,l="#FFFFFF"){const t=await ye(e),i=document.createElement("canvas");i.width=t.naturalWidth,i.height=t.naturalHeight;const a=i.getContext("2d");a.drawImage(t,0,0);const o=[1,3,5].map(r=>parseInt(l.slice(r,r+2),16)),s=a.getImageData(0,0,i.width,i.height),f=s.data;for(let r=0;r<f.length;r+=4)f[r+3]<8||Math.max(f[r],f[r+1],f[r+2])<120&&(f[r]=o[0],f[r+1]=o[1],f[r+2]=o[2]);return a.putImageData(s,0,0),i.toDataURL("image/png")}async function Pe(e,l="#0A0A0A"){const t=await ye(e),i=document.createElement("canvas");i.width=t.naturalWidth,i.height=t.naturalHeight;const a=i.getContext("2d");return a.drawImage(t,0,0),a.globalCompositeOperation="source-in",a.fillStyle=l,a.fillRect(0,0,i.width,i.height),i.toDataURL("image/png")}function pe(e,l=1){if(e.unit==="mm"){const t=i=>Math.round(i/25.4*e.dpi*l);return[t(e.w),t(e.h)]}return[Math.round(e.w*l),Math.round(e.h*l)]}function _e(e,l=1){const[t,i]=pe(e,l),a=e.unit==="mm"?` · ${Math.round(e.dpi*l)} DPI`:"";return`${t} × ${i} px${a}`}function ge(e,l,t,i={}){const a=e.build({c:l,a:t,ag:ee.agency||{},brand:ee.brand||{}}),o=i.fontCss?`<style>${i.fontCss}</style>`:"",s=i.withGuides?Ye(e.w,e.h,e.margin,e.dims):"",f=i.width?` width="${i.width}" height="${i.height}"`:"";return`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${e.w} ${e.h}"${f} shape-rendering="geometricPrecision" text-rendering="geometricPrecision">`+o+a+s+"</svg>"}const de=16e3;async function Ve(e,l,t,i=null){const a=new Blob([e],{type:"image/svg+xml;charset=utf-8"}),o=URL.createObjectURL(a);try{const s=await ye(o),f=document.createElement("canvas");f.width=l,f.height=t;const r=f.getContext("2d");return r.imageSmoothingQuality="high",i&&(r.fillStyle=i,r.fillRect(0,0,l,t)),r.drawImage(s,0,0,l,t),f}finally{URL.revokeObjectURL(o)}}const je=(e,l,t)=>new Promise((i,a)=>e.toBlob(o=>o?i(o):a(new Error("Rasterisation impossible")),l,t));async function ol(e,l,t){const i=await Ve(e,l,t);return je(i,"image/png")}async function Ge(e,l,t,i=1){let[a,o]=pe(e,i),s=!1;if(Math.max(a,o)>de){const d=de/Math.max(a,o);a=Math.round(a*d),o=Math.round(o*d),s=!0}const f=await me(),r=ge(e,l,t,{fontCss:f,width:a,height:o});return{blob:await ol(r,a,o),filename:`impakt-studio_${e.id}_${a}x${o}.png`,width:a,height:o,clamped:s}}function rl({jpeg:e,ptW:l,ptH:t,title:i,dpi:a}){const o=new TextEncoder,s=[];let f=0;const r=E=>{const W=typeof E=="string"?o.encode(E):E;s.push(W),f+=W.length},c=[],d=(E,W,J=null)=>{c[E]=f,r(`${E} 0 obj
${W}
`),J&&(r(`stream
`),r(J),r(`
endstream
`)),r(`endobj
`)};r(`%PDF-1.4
`),r(new Uint8Array([37,226,227,207,211,10]));const h=E=>(Math.round(E*1e3)/1e3).toString(),p=E=>String(E).replace(/([\\()])/g,"\\$1");d(1,"<< /Type /Catalog /Pages 2 0 R >>"),d(2,"<< /Type /Pages /Kids [3 0 R] /Count 1 >>"),d(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${h(l)} ${h(t)}] /TrimBox [0 0 ${h(l)} ${h(t)}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`),d(4,`<< /Type /XObject /Subtype /Image /Width ${e.width} /Height ${e.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${e.bytes.length} >>`,e.bytes);const m=`q
${h(l)} 0 0 ${h(t)} 0 0 cm
/Im0 Do
Q`;d(5,`<< /Length ${o.encode(m).length} >>`,m),d(6,`<< /Title (${p(i)}) /Creator (IMPAKT STUDIO — kit de communication) /Producer (impakt-studio · ${a} DPI) >>`);const w=f,k=E=>String(E).padStart(10,"0");let T=`xref
0 7
0000000000 65535 f 
`;for(let E=1;E<=6;E++)T+=`${k(c[E])} 00000 n 
`;return r(T),r(`trailer
<< /Size 7 /Root 1 0 R /Info 6 0 R >>
startxref
${w}
%%EOF
`),new Blob(s,{type:"application/pdf"})}async function He(e,l,t,i=1){if(e.unit!=="mm")throw new Error("le PDF est réservé aux supports imprimés (formats en millimètres)");let[a,o]=pe(e,i),s=!1;if(Math.max(a,o)>de){const w=de/Math.max(a,o);a=Math.round(a*w),o=Math.round(o*w),s=!0}const f=await me(),r=ge(e,l,t,{fontCss:f,width:a,height:o}),c=await Ve(r,a,o,"#FFFFFF"),d=await je(c,"image/jpeg",.96),h=new Uint8Array(await d.arrayBuffer()),p=Math.round(a/(e.w/25.4));return{blob:rl({jpeg:{bytes:h,width:a,height:o},ptW:e.w/25.4*72,ptH:e.h/25.4*72,title:`IMPAKT STUDIO — ${e.name}`,dpi:p}),filename:`impakt-studio_${e.id}_${e.w}x${e.h}mm_${p}dpi.pdf`,dpi:p,width:a,height:o,clamped:s}}async function sl(e,l,t){const i=await me(),[a,o]=pe(e,1),s=ge(e,l,t,{fontCss:i,width:a,height:o});return{blob:new Blob([s],{type:"image/svg+xml;charset=utf-8"}),filename:`impakt-studio_${e.id}.svg`}}function Z(e,l){const t=URL.createObjectURL(e),i=document.createElement("a");i.href=t,i.download=l,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}const j=e=>e<0?0:e>1?1:e,$=(e,l,t)=>j((e-l)/t),V=e=>1-Math.pow(1-e,3),M=e=>e>=1?1:1-Math.pow(2,-10*e),X=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,Y=e=>1+2.9*Math.pow(e-1,3)+1.9*Math.pow(e-1,2),le=(e,l,t)=>e+(l-e)*t,y={yellow:"#FFCF1C",black:"#0A0A0A",white:"#FFFFFF",grey:"#1A1A1A",light:"#F0F0F0"};function ve(e,{fs:l,ff:t="Space Grotesk",w:i=700,ls:a=0}){e.font=`${i} ${l}px "${t}", sans-serif`,"letterSpacing"in e&&(e.letterSpacing=`${a}px`)}function v(e,l,t){const{x:i,y:a,fill:o=y.white,align:s="left",up:f=!1,alpha:r=1}=t;e.save(),e.globalAlpha*=r,ve(e,t),e.fillStyle=o,e.textAlign=s,e.textBaseline="alphabetic",e.fillText(f?String(l).toLocaleUpperCase("fr"):String(l),i,a),e.restore()}function Fe(e,l,t){const{x:i,y:a,stroke:o=y.white,align:s="left",up:f=!1,alpha:r=1,sw:c}=t;e.save(),e.globalAlpha*=r,ve(e,t),e.strokeStyle=o,e.lineWidth=c??t.fs*.022,e.textAlign=s,e.textBaseline="alphabetic",e.strokeText(f?String(l).toLocaleUpperCase("fr"):String(l),i,a),e.restore()}function qe(e,l,t){e.save(),ve(e,t);const i=e.measureText(l).width;return e.restore(),i}function fe(e,l,t){const i=t.up?String(l).toLocaleUpperCase("fr"):String(l);let a=t.fs,o=120;for(;a>6&&o-- >0&&qe(e,i,{...t,fs:a})>t.maxWidth;)a*=.97;v(e,l,{...t,fs:a})}function fl(e,l,t,i,a,o,s=0){e.save(),e.beginPath(),s&&e.roundRect?e.roundRect(t,i,a,o,s):e.rect(t,i,a,o),e.clip();const f=Math.max(a/l.naturalWidth,o/l.naturalHeight),r=l.naturalWidth*f,c=l.naturalHeight*f;e.drawImage(l,t+(a-r)/2,i+(o-c)/2,r,c),e.restore()}function cl(e,l,t,i,a,o,s){e.save(),e.beginPath(),e.roundRect?e.roundRect(l,t,i,a,o):e.rect(l,t,i,a),e.fillStyle=s,e.fill(),e.restore()}function P(e,l,t,i,a,o=1){e.save(),e.globalAlpha*=o,e.beginPath(),e.arc(l,t,Math.max(0,i),0,Math.PI*2),e.fillStyle=a,e.fill(),e.restore()}function ne(e,{x:l,y:t,w:i,h:a,label:o,fs:s=a*.5,rot:f=-3,bg:r=y.yellow,fg:c=y.black,alpha:d=1}){e.save(),e.globalAlpha*=d,e.translate(l+i/2,t+a/2),e.rotate(f*Math.PI/180),cl(e,-i/2,-a/2,i,a,a*.24,r),v(e,o,{x:0,y:s*.36,fs:s,w:700,fill:c,align:"center",up:!0,ls:s*.1}),e.restore()}function ce(e,l,t){const{x:i,y:a,fs:o,fill:s=y.black,bg:f=y.yellow,up:r=!0,reveal:c=1,align:d="left",pad:h=o*.16,alpha:p=1}=t,m=r?String(l).toLocaleUpperCase("fr"):String(l),w=qe(e,m,t),k=d==="center"?i-w/2:d==="right"?i-w:i;e.save(),e.globalAlpha*=p,e.beginPath(),e.rect(k-h,a-o*.8,(w+h*2)*j(c),o*1.04),e.fillStyle=f,e.fill(),e.restore(),v(e,l,{...t,fill:s,align:d,up:r,alpha:p})}function hl(e,l,t,i,a,o=1){e.save(),e.globalAlpha*=o,e.beginPath();for(let s=0;s<10;s++){const f=Math.PI/5*s-Math.PI/2,r=s%2===0?i:i*.44;e[s?"lineTo":"moveTo"](l+Math.cos(f)*r,t+Math.sin(f)*r)}e.closePath(),e.fillStyle=a,e.fill(),e.restore()}function xe(e,l,t,i,a,o,s){if(!(i<=0||i>=1)){e.save();for(let f=0;f<3;f++){const r=j(i-f*.14);r<=0||r>=1||(e.globalAlpha=(1-r)*.7,e.beginPath(),e.arc(l,t,V(r)*o,0,Math.PI*2),e.strokeStyle=a,e.lineWidth=s*(1-r),e.stroke())}e.restore()}}function ue(e,l,t){if(l<=0||l>=1)return;const i=(1-l)*t;e.translate(Math.sin(l*42)*i,Math.cos(l*33)*i*.6)}function _(e,l,t,i,a,o){if(!l)return;const s=Math.min(a/l.naturalWidth,o/l.naturalHeight),f=l.naturalWidth*s,r=l.naturalHeight*s;e.drawImage(l,t+(a-f)/2,i+(o-r)/2,f,r)}const Be=[{id:"logo-impact",name:"Habillage logo — Impact",w:1920,h:1080,duration:4.6,fps:30,poster:1.2,ratio:"16:9",tone:"sombre",usage:"Générique d’ouverture et de fermeture des vidéos, bumper YouTube.",draw(e,l,t){const i=this.w,a=this.h,o=i/2,s=470;e.fillStyle=y.black,e.fillRect(0,0,i,a),P(e,120,980,320,y.grey,.9),P(e,1840,90,240,y.grey,.6),e.save(),ue(e,$(l,.95,.35),16);const f=M($(l,.05,.75));e.fillStyle=y.yellow,e.fillRect(0,s-160,i*f,320);const r=$(l,.5,.5);if(r>0){const p=le(1.75,1,Y(r));e.save(),e.globalAlpha=Math.min(1,r*3),e.translate(o,s),e.scale(p,p),_(e,t.logo,-380,-170,760,340),e.restore()}xe(e,o,s,$(l,.92,.9),y.black,620,16),e.restore();const c=$(l,1.3,.6);c>0&&v(e,t.ag.claim,{x:o,y:730-(1-V(c))*30,fs:40,ff:"Inter",w:600,fill:y.light,align:"center",ls:le(30,10,V(c)),up:!0,alpha:c});const d=t.ag.services||[];d.forEach((p,m)=>{const w=$(l,2+m*.22,.5);if(w<=0)return;const T=i/(d.length+1)*(m+1),E=880+(1-M(w))*70;P(e,T,E-62,9,y.yellow,w),v(e,p,{x:T,y:E,fs:34,w:700,fill:y.white,align:"center",ls:3,up:!0,alpha:w})});const h=$(l,3.4,.6);h>0&&(e.fillStyle=y.yellow,e.globalAlpha=h,e.fillRect(0,a-12,i*M(h),12),e.globalAlpha=1,v(e,`${t.ag.site}   ·   ${t.ag.phone}`,{x:o,y:a-46,fs:30,ff:"Inter",w:600,fill:y.light,align:"center",ls:4,up:!0,alpha:h}))}},{id:"slogan-kinetique",name:"Slogan cinétique",w:1080,h:1080,duration:5.4,fps:30,poster:1.8,ratio:"1:1",tone:"sombre",usage:"Post animé pour le fil Instagram / LinkedIn.",draw(e,l,t){const i=this.w,a=this.h,o=["ON NE","FAIT PAS","DU BRUIT."],s=["ON FAIT","DE","L’IMPAKT."];e.fillStyle=y.black,e.fillRect(0,0,i,a),P(e,1040,60,190,y.grey,.85),o.forEach((r,c)=>{const d=$(l,.25+c*.3,.55);if(d<=0)return;const h=400+c*130+(1-M(d))*90;e.save(),e.beginPath(),e.rect(0,400+c*130-105,i,125),e.clip();const p={x:80,y:h,fs:112,w:700,ls:-2,up:!0};c===1?Fe(e,r,{...p,stroke:y.white}):v(e,r,{...p,fill:c===2?y.yellow:y.white}),e.restore()});const f=$(l,2.35,.65);if(f>0){const r=X(f);e.save(),e.beginPath(),e.moveTo(0,a-(a+420)*r),e.lineTo(i,a-(a+420)*r+420),e.lineTo(i,a*2),e.lineTo(0,a*2),e.closePath(),e.fillStyle=y.yellow,e.fill(),e.clip(),s.forEach((d,h)=>{const p=$(l,2.9+h*.26,.5);if(p<=0)return;const w={x:80,y:430+h*132+(1-M(p))*60,fs:h===2?128:108,w:700,ls:-2,up:!0,alpha:p};v(e,d,{...w,fill:h===2?y.white:y.black})});const c=$(l,4.1,.6);if(c>0){const d=200*M(c);if(e.fillStyle=y.black,e.fillRect(0,a-d,i,d),c>.4){const h=$(l,4.4,.5);_(e,t.logoWhite,70,a-150,300,110),v(e,t.ag.site,{x:i-70,y:a-88,fs:30,ff:"Inter",w:600,fill:y.yellow,align:"right",ls:3,up:!0,alpha:h})}}e.restore()}ne(e,{x:80,y:150,w:330,h:66,label:t.ag.claim.split("·")[0].trim(),fs:26,alpha:$(l,0,.5)*(f>.5?1-$(l,2.6,.4):1)})}},{id:"story-services",name:"Story — Nos expertises",w:1080,h:1920,duration:6.2,fps:30,poster:3,ratio:"9:16",tone:"sombre",usage:"Story Instagram / Reel de présentation des services.",draw(e,l,t){const i=this.w,a=this.h,o=t.ag.services||[],s=["Identité, logo, charte, positionnement.","Tournage, montage, motion design.","Sites vitrines, e-commerce, refonte.","Réseaux sociaux, contenu, publicité."];e.fillStyle=y.black,e.fillRect(0,0,i,a),P(e,1080,420,300,y.grey,.8),P(e,0,1500,240,y.grey,.55),e.fillStyle="rgba(255,255,255,.22)",e.fillRect(90,120,i-180,8),e.fillStyle=y.yellow,e.fillRect(90,120,(i-180)*j(l/this.duration),8);const f=$(l,.1,.6);e.save(),e.globalAlpha=f,_(e,t.logoWhite,90,200+(1-V(f))*30,280,120),e.restore();const r=$(l,.5,.6);r>0&&(v(e,"NOS",{x:90,y:480+(1-M(r))*40,fs:104,w:700,fill:y.white,ls:-2,up:!0,alpha:r}),v(e,"EXPERTISES",{x:90,y:580+(1-M(r))*40,fs:104,w:700,fill:y.yellow,ls:-2,up:!0,alpha:r})),o.forEach((d,h)=>{const p=$(l,1.2+h*.45,.6);if(p<=0)return;const m=760+h*200,w=(1-M(p))*-180;e.save(),e.globalAlpha=p,e.translate(w,0),e.fillStyle="rgba(255,255,255,.18)",e.fillRect(90,m-40,(i-180)*V(p),2),v(e,String(h+1).padStart(2,"0"),{x:90,y:m+52,fs:62,w:700,fill:y.yellow}),v(e,d,{x:230,y:m+34,fs:56,w:700,fill:y.white,ls:.5,up:!0}),v(e,s[h]||"",{x:230,y:m+82,fs:30,ff:"Inter",w:400,fill:y.light,alpha:.75}),e.restore()});const c=$(l,4.6,.8);if(c>0){const d=560*M(c);e.save(),e.beginPath(),e.rect(0,a-d,i,d),e.clip(),e.fillStyle=y.yellow,e.fillRect(0,a-560,i,560),v(e,"DEVIS",{x:90,y:a-380,fs:128,w:700,fill:y.black,ls:-3,up:!0}),v(e,"GRATUIT",{x:90,y:a-250,fs:128,w:700,fill:y.white,ls:-3,up:!0}),v(e,`${t.ag.phone}   ·   ${t.ag.site}`,{x:90,y:a-150,fs:34,ff:"Inter",w:600,fill:y.black}),v(e,"réponse en 48 h",{x:90,y:a-80,fs:56,ff:"Caveat",w:700,fill:y.black}),e.restore()}}},{id:"promo-devis",name:"Promo — Devis gratuit",w:1920,h:1080,duration:5,fps:30,poster:2.4,ratio:"16:9",tone:"sombre",usage:"Publicité courte, écran d’attente en salon, bannière vidéo.",draw(e,l,t){const i=this.w,a=this.h;e.fillStyle=y.black,e.fillRect(0,0,i,a);const o=X($(l,0,.9));e.save(),e.translate(i/2,a/2),e.rotate(-12*Math.PI/180),e.fillStyle=y.yellow,e.fillRect(-i,-260,i*2*o,520),e.restore();const s=$(l,.7,.5);s>0&&(e.save(),ue(e,$(l,.85,.3),10),v(e,"DEVIS GRATUIT",{x:i/2,y:520+(1-Y(s))*40,fs:168,w:700,fill:y.black,align:"center",ls:-4,up:!0,alpha:s}),e.restore());const f=$(l,1.3,.5);f>0&&Fe(e,"RÉPONSE EN 48 HEURES",{x:i/2,y:620,fs:76,w:700,stroke:y.black,align:"center",ls:2,up:!0,alpha:f,sw:2.5});const r=$(l,2,.6);r>0&&(ne(e,{x:i/2-380,y:760,w:760,h:110,label:t.ag.phone,fs:58,bg:y.black,fg:y.yellow,rot:-2,alpha:r}),v(e,t.ag.site,{x:i/2,y:940,fs:36,ff:"Inter",w:600,fill:y.light,align:"center",ls:5,up:!0,alpha:r}));const c=$(l,.4,.5);e.save(),e.globalAlpha=c,_(e,t.logoWhite,90,90,300,130),e.restore();const d=$(l,4.1,.5);d>0&&(e.save(),e.globalAlpha=V(d),e.fillStyle=y.yellow,e.fillRect(0,0,i,a),e.globalAlpha=1,_(e,t.logo,i/2-340,a/2-170,680,300),v(e,t.ag.claim,{x:i/2,y:a/2+210,fs:32,ff:"Inter",w:600,fill:y.black,align:"center",ls:8,up:!0,alpha:$(l,4.35,.4)}),e.restore())}}];Be.push({id:"logo-clair",name:"Habillage logo — fond blanc",w:1920,h:1080,duration:4.4,fps:30,poster:1.4,ratio:"16:9",tone:"clair",usage:"Générique clair : vidéos tournées en extérieur, interviews, tutoriels.",draw(e,l,t){const i=this.w,a=this.h,o=460;e.fillStyle=y.white,e.fillRect(0,0,i,a),P(e,1880,70,260,y.yellow,.16),P(e,60,1010,220,"#F2F2F2"),e.save(),ue(e,$(l,.95,.32),12);const s=M($(l,.05,.75));e.fillStyle=y.yellow,e.fillRect(0,o-150,i*s,300);const f=$(l,.5,.5);if(f>0){const h=le(1.7,1,Y(f));e.save(),e.globalAlpha=Math.min(1,f*3),e.translate(i/2,o),e.scale(h,h),_(e,t.logo,-360,-160,720,320),e.restore()}xe(e,i/2,o,$(l,.92,.9),y.black,600,12),e.restore();const r=$(l,1.35,.6);r>0&&v(e,t.ag.claim,{x:i/2,y:720-(1-V(r))*26,fs:38,ff:"Inter",w:600,fill:y.black,align:"center",ls:le(28,9,V(r)),up:!0,alpha:r});const c=t.ag.services||[];c.forEach((h,p)=>{const m=$(l,1.95+p*.2,.5);if(m<=0)return;const k=i/(c.length+1)*(p+1),T=870+(1-M(m))*60;P(e,k,T-60,9,y.yellow,m),v(e,h,{x:k,y:T,fs:32,w:700,fill:y.black,align:"center",ls:3,up:!0,alpha:m})});const d=$(l,3.3,.6);d>0&&(e.fillStyle=y.black,e.fillRect(0,a-74,i*M(d),74),v(e,`${t.ag.site}   ·   ${t.ag.phone}`,{x:i/2,y:a-26,fs:28,ff:"Inter",w:600,fill:y.yellow,align:"center",ls:4,up:!0,alpha:$(l,3.5,.4)}))}},{id:"post-clair-anime",name:"Post animé — fond blanc",w:1080,h:1080,duration:5.2,fps:30,poster:2.6,ratio:"1:1",tone:"clair",usage:"Post carré animé pour le fil : le surlignage jaune se trace à l’écran.",draw(e,l,t){const i=this.w,a=this.h;e.fillStyle=y.white,e.fillRect(0,0,i,a),P(e,1050,40,165,y.yellow),P(e,30,1060,130,"#F2F2F2"),ne(e,{x:72,y:84,w:260,h:56,label:"CONSEIL N°02",fs:24,bg:y.black,fg:y.yellow,alpha:$(l,.1,.45)});const o=$(l,.5,.5);o>0&&(e.save(),e.beginPath(),e.rect(0,300,i,140),e.clip(),v(e,"VOTRE SITE",{x:72,y:420+(1-M(o))*80,fs:104,w:700,fill:y.black,ls:-2,up:!0}),e.restore());const s=$(l,1.1,.55),f=$(l,1.35,.7);s>0&&ce(e,"DOIT VENDRE",{x:72,y:560,fs:104,w:700,ls:-2,up:!0,reveal:X(f),alpha:s});const r=$(l,1.9,.5);r>0&&(e.save(),e.beginPath(),e.rect(0,600,i,140),e.clip(),v(e,"PAS JUSTE PLAIRE.",{x:72,y:700+(1-M(r))*70,fs:82,w:700,fill:y.black,ls:-1.5,up:!0}),e.restore());const c=$(l,2.6,.5);c>0&&(e.save(),e.translate(78,810),e.rotate(-3*Math.PI/180),v(e,"on t’explique →",{x:0,y:0,fs:60,ff:"Caveat",w:700,fill:y.black,alpha:c}),e.restore());const d=$(l,3.2,.6);d>0&&(e.fillStyle=y.black,e.fillRect(72,866,(i-144)*M(d),3),_(e,t.logo,72,900,260,120),v(e,t.ag.site,{x:1008,y:972,fs:28,ff:"Inter",w:600,fill:y.black,align:"right",ls:2,up:!0,alpha:d}))}},{id:"carrousel-clair",name:"Carrousel 4:5 — fond blanc",w:1080,h:1350,duration:5.8,fps:30,poster:3.4,ratio:"4:5",tone:"clair",usage:"Format portrait : occupe le maximum d’écran dans le fil Instagram.",draw(e,l,t){const i=this.w,a=this.h,o=t.ag.services||[],s=["Identité, logo, charte, positionnement.","Tournage, montage, motion design.","Sites vitrines, e-commerce, refonte.","Réseaux sociaux, contenu, publicité."];e.fillStyle=y.white,e.fillRect(0,0,i,a),P(e,1060,1340,190,y.yellow),P(e,20,260,130,"#F4F4F4");const f=$(l,.05,.5);e.save(),e.globalAlpha=f,_(e,t.logo,80,90,250,110),e.restore();const r=$(l,.45,.5);r>0&&v(e,"NOS",{x:80,y:380+(1-M(r))*50,fs:96,w:700,fill:y.black,ls:-2,up:!0,alpha:r});const c=$(l,.8,.5);c>0&&ce(e,"EXPERTISES",{x:80,y:490,fs:96,w:700,ls:-2,up:!0,reveal:X($(l,.95,.6)),alpha:c}),o.forEach((h,p)=>{const m=$(l,1.6+p*.42,.55);if(m<=0)return;const w=660+p*140;e.save(),e.globalAlpha=m,e.translate((1-M(m))*-140,0),e.fillStyle="rgba(0,0,0,.12)",e.fillRect(80,w-46,(i-160)*V(m),2),P(e,96,w-12,15,y.yellow),v(e,h,{x:138,y:w,fs:52,w:700,fill:y.black,ls:.5,up:!0}),v(e,s[p]||"",{x:138,y:w+44,fs:27,ff:"Inter",w:400,fill:y.black,alpha:.65}),e.restore()});const d=$(l,4.2,.7);d>0&&(ne(e,{x:80,y:1200,w:340*M(d),h:76,label:d>.5?"PARLONS-EN":"",fs:30,bg:y.black,fg:y.yellow,rot:-2}),v(e,`${t.ag.phone}  ·  ${t.ag.site}`,{x:1e3,y:1252,fs:26,ff:"Inter",w:600,fill:y.black,align:"right",alpha:$(l,4.6,.5)}))}},{id:"offre-flash",name:"Offre flash 9:16",w:1080,h:1920,duration:5.4,fps:30,poster:2.8,ratio:"9:16",tone:"sombre",usage:"Story promotionnelle : offre limitée, lancement, opération commerciale.",draw(e,l,t){const i=this.w,a=this.h;e.fillStyle=y.black,e.fillRect(0,0,i,a);const o=$(l,.1,.7);if(o>0){e.save(),e.translate(i/2,860),e.rotate(l*.22),e.globalAlpha=.95*o;const p=Y(o);e.scale(p,p),e.beginPath();for(let m=0;m<24;m++){const w=Math.PI*2*m/24,k=m%2===0?470:430;e[m?"lineTo":"moveTo"](Math.cos(w)*k,Math.sin(w)*k)}e.closePath(),e.fillStyle=y.yellow,e.fill(),e.restore()}const s=.5+.5*Math.sin(l*4.2);e.save(),e.globalAlpha=.35*o,e.beginPath(),e.arc(i/2,860,500+s*26,0,Math.PI*2),e.strokeStyle=y.yellow,e.lineWidth=4,e.stroke(),e.restore();const f=$(l,.35,.5);e.save(),e.globalAlpha=f,_(e,t.logoWhite,90,250,280,120),e.restore(),["AUDIT","DE MARQUE","OFFERT"].forEach((p,m)=>{const w=$(l,.9+m*.26,.5);w<=0||(e.save(),ue(e,$(l,1+m*.26,.25),8),v(e,p,{x:i/2,y:760+m*118,fs:m===1?96:118,w:700,fill:y.black,align:"center",ls:-3,up:!0,alpha:w}),e.restore())});const c=$(l,2.1,.5);c>0&&v(e,"jusqu’au 30 du mois",{x:i/2,y:1120,fs:66,ff:"Caveat",w:700,fill:y.black,align:"center",alpha:c});const d=$(l,2.7,.6);d>0&&(ne(e,{x:120,y:1450,w:840,h:120,label:t.ag.phone,fs:58,bg:y.yellow,fg:y.black,rot:-2,alpha:d}),v(e,t.ag.site,{x:i/2,y:1640,fs:34,ff:"Inter",w:600,fill:y.light,align:"center",ls:5,up:!0,alpha:d}));const h=$(l,4.5,.45);h>0&&(e.save(),e.globalAlpha=V(h),e.fillStyle=y.yellow,e.fillRect(0,0,i,a),e.globalAlpha=1,_(e,t.logo,i/2-320,a/2-160,640,300),e.restore())}},{id:"temoignage-clair",name:"Témoignage client — fond blanc",w:1080,h:1080,duration:5.6,fps:30,poster:3.2,ratio:"1:1",tone:"clair",usage:"Preuve sociale : avis client, note, retour de mission.",draw(e,l,t){const i=this.w,a=this.h,o=["« Ils ont compris","notre marque mieux","que nous. »"];e.fillStyle=y.white,e.fillRect(0,0,i,a),P(e,1060,1060,170,y.yellow),P(e,20,40,120,"#F4F4F4");const s=$(l,.05,.45);e.save(),e.globalAlpha=s,_(e,t.logo,72,80,230,100),e.restore();for(let c=0;c<5;c++){const d=$(l,.45+c*.14,.35);if(d<=0)continue;const h=Y(d);e.save(),e.translate(96+c*88,320),e.scale(h,h),hl(e,0,0,34,y.yellow,Math.min(1,d*2)),e.restore()}o.forEach((c,d)=>{const h=$(l,1.4+d*.3,.55);h<=0||(e.save(),e.globalAlpha=h,e.beginPath(),e.rect(0,400+d*110,i,110),e.clip(),v(e,c,{x:72,y:490+d*110+(1-M(h))*60,fs:72,w:700,fill:y.black,ls:-1.5,up:!0}),e.restore())});const f=$(l,2.9,.5);f>0&&(e.fillStyle=y.black,e.fillRect(72,800,120*M(f),5),v(e,"MARIE L.",{x:72,y:872,fs:40,w:700,fill:y.black,up:!0,ls:1,alpha:f}),v(e,"Restauratrice · Le Robert",{x:72,y:912,fs:26,ff:"Inter",w:400,fill:y.black,alpha:f*.65}));const r=$(l,3.9,.6);r>0&&(ce(e,"À VOTRE TOUR",{x:72,y:1010,fs:44,w:700,ls:1,up:!0,reveal:X($(l,4.1,.55)),alpha:r}),v(e,t.ag.site,{x:1008,y:1010,fs:26,ff:"Inter",w:600,fill:y.black,align:"right",ls:2,up:!0,alpha:$(l,4.5,.4)}))}});const ae=2.4,Q=2.1,dl=3.4,Ce={sombre:{bg:y.black,ink:y.white,sub:y.light,panel:y.grey,veil:"rgba(255,255,255,.16)",logo:"logoWhite",label:"fond noir"},clair:{bg:y.white,ink:y.black,sub:y.black,panel:"#F2F2F2",veil:"rgba(0,0,0,.12)",logo:"logo",label:"fond blanc"}};function ul(e,l,t,i,a,o,s,f){const r=o%2===1,c=r?y.black:y.yellow,d=r?y.yellow:y.black;e.save(),e.beginPath(),e.roundRect?e.roundRect(l,t,i,a,24):e.rect(l,t,i,a),e.clip(),e.fillStyle=c,e.fillRect(l,t,i,a),P(e,l+i,t,a*.52,d,.16),P(e,l,t+a,a*.34,d,.12),e.fillStyle=d,e.fillRect(l,t+a*.55,i,6),fe(e,s.category||"PROJET",{x:l+48,y:t+a*.48,fs:a*.14,w:700,fill:r?y.white:y.black,up:!0,ls:2,maxWidth:i-96}),v(e,"VISUEL À VENIR",{x:l+48,y:t+a*.7,fs:a*.048,ff:"Inter",w:600,fill:d,up:!0,ls:5,alpha:.85}),e.restore()}function yl(e=[]){const l=e.slice(0,8);if(!l.length)return[];const t=+(ae+l.length*Q+dl).toFixed(1),i=a=>({id:`showreel-realisations${a==="clair"?"-clair":""}`,name:`Showreel réalisations — ${Ce[a].label}`,w:1920,h:1080,duration:t,fps:30,poster:+(ae+Q*.55).toFixed(2),ratio:"16:9",tone:a,usage:`Présentation du portfolio (${l.length} réalisations) : site, YouTube, écran de salon, rendez-vous client.`,draw(o,s,f){const r=this.w,c=this.h,d=Ce[a],h=f[d.logo];if(o.fillStyle=d.bg,o.fillRect(0,0,r,c),P(o,1900,40,200,a==="clair"?y.yellow:y.grey,a==="clair"?.18:.7),s<ae){const H=M($(s,.05,.7));o.fillStyle=y.yellow,o.fillRect(0,430,r*H,240);const D=$(s,.45,.5);if(D>0){const te=le(1.5,1,Y(D));o.save(),o.globalAlpha=Math.min(1,D*3),o.translate(r/2,550),o.scale(te,te),_(o,f.logo,-300,-130,600,260),o.restore()}xe(o,r/2,550,$(s,.85,.8),y.black,520,12);const N=$(s,1.25,.6);N>0&&v(o,"NOS RÉALISATIONS",{x:r/2,y:800-(1-V(N))*24,fs:62,w:700,fill:d.ink,align:"center",ls:le(24,8,V(N)),up:!0,alpha:N});return}_(o,h,90,66,210,92),v(o,"RÉALISATIONS",{x:r-90,y:128,fs:26,ff:"Inter",w:600,fill:d.sub,align:"right",ls:5,up:!0,alpha:a==="clair"?.6:.75});const p=ae+l.length*Q;if(s>=p){const H=$(s,p,.7),D=(1-M(H))*80;ce(o,"PARLONS DE",{x:150,y:470+D,fs:118,w:700,ls:-2,up:!0,reveal:X($(s,p+.15,.5)),alpha:H}),v(o,"VOTRE PROJET.",{x:150,y:610+D,fs:118,w:700,fill:d.ink,ls:-2,up:!0,alpha:H});const N=$(s,p+.9,.6);N>0&&(o.fillStyle=y.yellow,o.fillRect(150,680,160*M(N),6),v(o,f.ag.phone,{x:150,y:790,fs:56,w:700,fill:d.ink,alpha:N}),v(o,`${f.ag.email}   ·   ${f.ag.site}`,{x:150,y:856,fs:30,ff:"Inter",w:400,fill:d.sub,alpha:N*(a==="clair"?.75:.9)}));return}const m=s-ae,w=Math.min(l.length-1,Math.floor(m/Q)),k=l[w],T=(m-w*Q)/Q,E=M(j(T/.3)),W=j((T-.84)/.16),J=Math.min(E,1-W),Qe=(1-E)*220-W*120;o.save(),o.globalAlpha=J,o.translate(Qe,0);const Se=110,Ie=250,Te=940,Ae=620;k.img?fl(o,k.img,Se,Ie,Te,Ae,24):ul(o,Se,Ie,Te,Ae,w,k);const G=1130;v(o,String(w+1).padStart(2,"0"),{x:G,y:350,fs:150,w:700,fill:y.yellow,ls:-4}),v(o,`/ ${String(l.length).padStart(2,"0")}`,{x:G+190,y:350,fs:54,w:700,fill:d.sub,alpha:a==="clair"?.45:.6}),fe(o,k.title,{x:G,y:500,fs:76,w:700,fill:d.ink,up:!0,ls:-1.5,maxWidth:680}),o.fillStyle=y.yellow,o.fillRect(G,550,110*E,6),v(o,k.category||"",{x:G,y:640,fs:34,ff:"Inter",w:600,fill:y.yellow,up:!0,ls:3});const Re=[k.client,k.year].filter(Boolean).join("  ·  ");Re&&fe(o,Re,{x:G,y:700,fs:30,ff:"Inter",w:400,fill:d.sub,maxWidth:680,alpha:a==="clair"?.7:.85}),(k.services||[]).forEach((H,D)=>{const N=j((T-.2-D*.09)/.25);if(N<=0)return;const te=780+D*52;P(o,G+8,te-10,7,y.yellow,N),fe(o,H,{x:G+34,y:te,fs:27,ff:"Inter",w:600,fill:d.ink,maxWidth:640,alpha:N*(a==="clair"?.85:.95)})}),o.restore(),o.fillStyle=d.veil,o.fillRect(150,c-90,r-300,4),o.fillStyle=y.yellow,o.fillRect(150,c-90,(r-300)*j(m/(l.length*Q)),4),l.forEach((H,D)=>{const N=150+(r-300)/l.length*D;P(o,N,c-88,D===w?9:5,D<=w?y.yellow:d.veil)})}});return[i("sombre"),i("clair")]}function ml(e,l,t,{scale:i=1,onTime:a}={}){l.width=Math.round(e.w*i),l.height=Math.round(e.h*i);const o=l.getContext("2d");let s=null,f=0,r=0;const c=p=>{o.save(),o.setTransform(i,0,0,i,0,0),e.draw(o,p,t),o.restore(),a?.(p)},d=()=>{const p=(performance.now()-f)/1e3%e.duration;c(p),s=requestAnimationFrame(d)},h={get playing(){return s!==null},play(){s===null&&(f=performance.now()-r*1e3,d())},pause(){s!==null&&(r=(performance.now()-f)/1e3%e.duration,cancelAnimationFrame(s),s=null)},stop(){s!==null&&cancelAnimationFrame(s),s=null,r=0,c(0)},seek(p){r=p,s!==null?f=performance.now()-p*1e3:c(p)}};return c(e.poster??0),h}const pl=[{type:"video/mp4;codecs=avc1.42E01E",ext:"mp4",label:"MP4 (H.264)"},{type:"video/mp4",ext:"mp4",label:"MP4"},{type:"video/webm;codecs=vp9",ext:"webm",label:"WebM (VP9)"},{type:"video/webm;codecs=vp8",ext:"webm",label:"WebM (VP8)"},{type:"video/webm",ext:"webm",label:"WebM"}];function Ee(){return typeof MediaRecorder>"u"?null:pl.find(e=>MediaRecorder.isTypeSupported(e.type))||null}async function gl(e,l,{scale:t=1,fps:i,onProgress:a}={}){const o=Ee();if(!o)throw new Error("Enregistrement vidéo non pris en charge par ce navigateur.");const s=i||e.fps||30,f=document.createElement("canvas");f.width=Math.round(e.w*t),f.height=Math.round(e.h*t);const r=f.getContext("2d"),c=f.captureStream(s),d=Math.min(24e6,Math.round(f.width*f.height*s*.14)),h=new MediaRecorder(c,{mimeType:o.type,videoBitsPerSecond:d}),p=[];h.ondataavailable=k=>k.data.size&&p.push(k.data);const m=new Promise(k=>{h.onstop=k});r.setTransform(t,0,0,t,0,0),e.draw(r,0,l),h.start(200);const w=performance.now();return await new Promise(k=>{const T=()=>{const E=(performance.now()-w)/1e3;r.setTransform(t,0,0,t,0,0),e.draw(r,Math.min(E,e.duration),l),a?.(j(E/e.duration)),E>=e.duration?k():requestAnimationFrame(T)};requestAnimationFrame(T)}),await new Promise(k=>setTimeout(k,260)),h.stop(),c.getTracks().forEach(k=>k.stop()),await m,{blob:new Blob(p,{type:o.type}),filename:`impakt-studio_${e.id}_${f.width}x${f.height}.${o.ext}`,label:o.label}}async function bl(e,l,{scale:t=1,time:i=null}={}){const a=document.createElement("canvas");a.width=Math.round(e.w*t),a.height=Math.round(e.h*t);const o=a.getContext("2d");return o.setTransform(t,0,0,t,0,0),e.draw(o,i??e.poster??0,l),{blob:await new Promise((f,r)=>a.toBlob(c=>c?f(c):r(new Error("Export impossible")),"image/png")),filename:`impakt-studio_${e.id}_frame_${a.width}x${a.height}.png`}}const wl={print:"Imprimé",digital:"Digital & réseaux",charte:"Charte"},$l={sombre:"Fond noir",clair:"Fond blanc",jaune:"Fond jaune"},kl=[{v:.5,label:"Aperçu (½)"},{v:1,label:"Taille réelle"},{v:2,label:"Haute déf. (×2)"}],I={assets:null,images:null,content:{},guides:{},filter:"all"},L=(e,l=document)=>l.querySelector(e),q=(e,l=document)=>Array.from(l.querySelectorAll(e));let Le=null;function B(e,l="info"){const t=L("#kitToast");t&&(t.textContent=e,t.dataset.kind=l,t.classList.add("is-visible"),clearTimeout(Le),Le=setTimeout(()=>t.classList.remove("is-visible"),4200))}async function vl(){const e=['600 32px "Fredoka"','700 32px "Fredoka"','400 32px "Space Grotesk"','700 32px "Space Grotesk"','400 32px "Inter"','600 32px "Inter"','700 32px "Caveat"'];await Promise.all(e.map(l=>document.fonts.load(l).catch(()=>null))),await document.fonts.ready}const $e=(e,l=!1)=>new Promise((t,i)=>{const a=new Image;l&&(a.crossOrigin="anonymous"),a.onload=()=>t(a),a.onerror=()=>i(new Error(`image illisible : ${e}`)),a.src=e});function xl(e){try{const l=document.createElement("canvas");l.width=l.height=2;const t=l.getContext("2d");return t.drawImage(e,0,0,2,2),t.getImageData(0,0,1,1),!0}catch{return!1}}async function El(e){return Promise.all(e.map(async l=>{if(!l.image)return{...l,img:null};try{const t=await $e(l.image,!l.local);return{...l,img:xl(t)?t:null}}catch{return{...l,img:null}}}))}function Sl(e){const l=document.createElement("article");l.className="kit-card",l.dataset.group=e.group,l.dataset.tone=e.tone,l.dataset.tpl=e.id;const t=e.fields.map(i=>{const a=I.content[e.id][i.key],s=String(i.value).includes(`
`)||String(i.value).length>46?`<textarea rows="${String(i.value).split(`
`).length+1}" data-field="${i.key}">${a}</textarea>`:`<input type="text" data-field="${i.key}" value="${String(a).replace(/"/g,"&quot;")}">`;return`<label class="kit-field"><span>${i.label}</span>${s}</label>`}).join("");return l.innerHTML=`
        <div class="kit-card__stage">
            <div class="kit-card__art" role="img" aria-label="Aperçu : ${e.name}"></div>
        </div>
        <div class="kit-card__body">
            <p class="kit-card__family">
                ${e.family} · ${wl[e.group]||""}
                <span class="kit-tone" data-tone="${e.tone}">${$l[e.tone]||""}</span>
            </p>
            <h3 class="kit-card__title">${e.name}</h3>
            <p class="kit-card__dims">${e.dims}</p>
            <p class="kit-card__note">${e.note}</p>

            <div class="kit-card__row">
                <label class="kit-select">
                    <span class="visually-hidden">Résolution d’export</span>
                    <select data-role="factor">
                        ${kl.map(i=>`<option value="${i.v}"${i.v===1?" selected":""}>${i.label}</option>`).join("")}
                    </select>
                </label>
                <output class="kit-card__size" data-role="size">${_e(e,1)}</output>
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
    `,l}function he(e,l){const t=L(".kit-card__art",l);t.innerHTML=ge(e,I.content[e.id],I.assets,{withGuides:!!I.guides[e.id],width:e.w,height:e.h})}function Il(e,l){const t=L('[data-role="status"]',l),i=L('[data-role="factor"]',l),a=L('[data-role="size"]',l),o=()=>parseFloat(i.value),s=(f,r="")=>{t.textContent=f,t.dataset.kind=r};i.addEventListener("change",()=>{a.textContent=_e(e,o())}),q("[data-field]",l).forEach(f=>{f.addEventListener("input",()=>{I.content[e.id][f.dataset.field]=f.value,he(e,l)})}),l.addEventListener("click",async f=>{const r=f.target.closest("[data-act]");if(!r)return;const c=r.dataset.act;if(c==="guides"){I.guides[e.id]=!I.guides[e.id],r.setAttribute("aria-pressed",String(!!I.guides[e.id])),r.classList.toggle("is-on",!!I.guides[e.id]),he(e,l),s(I.guides[e.id]?"Repères visibles à l’écran uniquement — ils ne sont jamais exportés.":"");return}if(c==="reset"){I.content[e.id]=De(e),q("[data-field]",l).forEach(h=>{h.value=I.content[e.id][h.dataset.field]}),he(e,l),s("Contenus d’origine rétablis.");return}r.disabled=!0;const d=r.innerHTML;r.innerHTML='<i class="bi bi-hourglass-split" aria-hidden="true"></i> …';try{if(c==="png"){s("Rasterisation en cours…");const h=await Ge(e,I.content[e.id],I.assets,o());Z(h.blob,h.filename),s(h.clamped?`Téléchargé en ${h.width} × ${h.height} px (bridé à la limite du navigateur).`:`Téléchargé — ${h.width} × ${h.height} px.`,"ok")}else if(c==="pdf"){s("Génération du PDF au format fini…");const h=await He(e,I.content[e.id],I.assets,o());Z(h.blob,h.filename),s(`PDF téléchargé — ${e.w} × ${e.h} mm à ${h.dpi} DPI (${(h.blob.size/1048576).toFixed(1)} Mo)${h.clamped?", résolution bridée":""}.`,"ok")}else if(c==="svg"){const h=await sl(e,I.content[e.id],I.assets);Z(h.blob,h.filename),s("SVG vectoriel téléchargé (polices incorporées).","ok")}}catch(h){s(`Échec de l’export : ${h.message}`,"error"),B(`Export impossible : ${h.message}`,"error")}finally{r.disabled=!1,r.innerHTML=d}})}function Tl(){const e=L("#kitSupports");if(!e)return;we.forEach(t=>{I.content[t.id]=De(t);const i=Sl(t);e.appendChild(i),he(t,i),Il(t,i)}),q("[data-filter]").forEach(t=>{t.addEventListener("click",()=>{I.filter=t.dataset.filter,q("[data-filter]").forEach(o=>o.classList.toggle("is-active",o===t)),q(".kit-card",e).forEach(o=>{o.hidden=!ze(o.dataset)});const i=q(".kit-card",e).filter(o=>!o.hidden).length,a=L("#kitCount");a&&(a.textContent=`${i} support${i>1?"s":""} affiché${i>1?"s":""}`)})});const l=L("#kitCount");l&&(l.textContent=`${we.length} supports affichés`)}const ze=({group:e,tone:l})=>I.filter==="all"||e===I.filter||l===I.filter;function Al(e){const l=document.createElement("article");return l.className="kit-motion",l.dataset.scene=e.id,l.innerHTML=`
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
    `,l}function Rl(e,l,t){const i=L('[data-role="canvas"]',l),a=L('[data-role="progress"]',l),o=L('[data-role="status"]',l),s=L('[data-act="toggle"]',l),f=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=Math.min(1,640/Math.max(e.w,e.h)),c=ml(e,i,t,{scale:r,onTime:p=>{a.style.width=`${p/e.duration*100}%`}}),d=()=>{s.innerHTML=c.playing?'<i class="bi bi-pause-fill" aria-hidden="true"></i>':'<i class="bi bi-play-fill" aria-hidden="true"></i>',s.setAttribute("aria-label",c.playing?"Mettre en pause":"Lire la séquence"),l.classList.toggle("is-playing",c.playing)},h=(p,m="")=>{o.textContent=p,o.dataset.kind=m};l.addEventListener("click",async p=>{const m=p.target.closest("[data-act]");if(!m)return;if(m.dataset.act==="toggle"){c.playing?c.pause():c.play(),d();return}const w=m.innerHTML;m.disabled=!0;try{if(m.dataset.act==="frame"){m.innerHTML='<i class="bi bi-hourglass-split" aria-hidden="true"></i> …';const k=await bl(e,t,{scale:1});Z(k.blob,k.filename),h(`Image d’affiche téléchargée — ${e.w} × ${e.h} px.`,"ok")}else if(m.dataset.act==="video"){const k=Ee();if(!k)throw new Error("ce navigateur ne sait pas enregistrer de vidéo (essayez Chrome ou Edge)");c.pause(),d(),h(`Enregistrement ${k.label} en temps réel — ${e.duration.toFixed(1)} s…`);const T=await gl(e,t,{scale:1,onProgress:E=>{m.innerHTML=`<i class="bi bi-record-circle" aria-hidden="true"></i> ${Math.round(E*100)} %`}});Z(T.blob,T.filename),h(`${T.label} téléchargé — ${(T.blob.size/1048576).toFixed(1)} Mo.`,"ok")}}catch(k){h(`Échec : ${k.message}`,"error"),B(`Export vidéo impossible : ${k.message}`,"error")}finally{m.disabled=!1,m.innerHTML=w}}),!f&&window.matchMedia("(pointer: fine)").matches&&(l.addEventListener("mouseenter",()=>{c.play(),d()}),l.addEventListener("mouseleave",()=>{c.pause(),d()})),new IntersectionObserver(p=>{p.forEach(m=>{!m.isIntersecting&&c.playing&&(c.pause(),d())})},{threshold:.15}).observe(l)}function Ml(e,l){const t=L("#kitMotion");if(!t)return;const i=Ee(),a=L("#kitMotionSupport");if(a){const o=[];o.push(i?`Export vidéo disponible dans ce navigateur : ${i.label}. L’enregistrement se fait en temps réel.`:"Ce navigateur ne prend pas en charge l’enregistrement vidéo. Les séquences restent lisibles et exportables en image.");const s=e.projects||[];if(s.length){const f=s.filter(r=>r.img).length;o.push(`Showreel construit depuis ${s.length} réalisation${s.length>1?"s":""} publiée${s.length>1?"s":""}`+(f===s.length?" avec leurs visuels.":` — ${f}/${s.length} visuel${f>1?"s":""} exploitable${f>1?"s":""}. Les autres reçoivent une tuile de marque : déposez les images dans l’admin pour les voir apparaître.`))}a.textContent=o.join(" "),a.dataset.kind=i?"ok":"warn"}l.forEach(o=>{const s=Al(o);t.appendChild(s),Rl(o,s,e)})}async function Pl(){const e=L("#kitLogoPack");if(!e)return;[{id:"principal",name:"Version principale",desc:"Fond blanc ou clair.",bg:"#ffffff",src:I.assets.logo},{id:"fond-sombre",name:"Version fond sombre",desc:"Encre passée en blanc, jaune conservé.",bg:"#0a0a0a",src:I.assets.logoWhite},{id:"monochrome-noir",name:"Monochrome noir",desc:"Gravure, tampon, fax, fond jaune.",bg:"#FFCF1C",src:await Pe(I.assets.logo,"#0A0A0A")},{id:"monochrome-blanc",name:"Monochrome blanc",desc:"Marquage textile, sérigraphie 1 couleur.",bg:"#1a1a1a",src:await Pe(I.assets.logo,"#FFFFFF")}].forEach(t=>{const i=document.createElement("figure");i.className="kit-logo",i.innerHTML=`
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
        `,L("[data-dl]",i).addEventListener("click",async()=>{const a=await(await fetch(t.src)).blob();Z(a,`impakt-studio_logo_${t.id}.png`),B(`Logo « ${t.name} » téléchargé.`,"ok")}),e.appendChild(i)})}function Fl(){q("[data-copy]").forEach(e=>{e.addEventListener("click",async()=>{const l=e.dataset.copy;try{await navigator.clipboard.writeText(l),B(`${l} copié dans le presse-papiers.`,"ok")}catch{B(`Copie refusée par le navigateur — valeur : ${l}`,"warn")}})})}function Cl(){q("[data-batch]").forEach(e=>{const l=e.dataset.batch;e.addEventListener("click",async()=>{const t=we.filter(a=>ze(a)).filter(a=>l!=="pdf"||a.unit==="mm");if(!t.length){B("Aucun support imprimé dans la sélection courante.","warn");return}e.disabled=!0;const i=e.innerHTML;try{for(let a=0;a<t.length;a++){const o=t[a];e.innerHTML=`<i class="bi bi-hourglass-split" aria-hidden="true"></i> ${a+1}/${t.length} — ${o.name}`;const s=l==="pdf"?await He(o,I.content[o.id],I.assets,1):await Ge(o,I.content[o.id],I.assets,1);Z(s.blob,s.filename),await new Promise(f=>setTimeout(f,700))}B(`${t.length} supports exportés en ${l.toUpperCase()}.`,"ok")}catch(a){B(`Export groupé interrompu : ${a.message}`,"error")}finally{e.disabled=!1,e.innerHTML=i}})})}async function Ne(){const e=L("#kitLoader");try{await vl(),await me(),I.assets=await al(),I.images={logo:await $e(I.assets.logo),logoWhite:await $e(I.assets.logoWhite)};const l=await El(ee.projects||[]),t={...I.images,ag:ee.agency||{},projects:l};Tl(),Ml(t,[...Be,...yl(l)]),await Pl(),Fl(),Cl(),e?.remove()}catch(l){e&&(e.innerHTML=`<p class="kit-card__status" data-kind="error">
                Le kit n’a pas pu être chargé : ${l.message}
            </p>`),console.error("[kit] initialisation impossible",l)}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ne):Ne();
