/* Menus, taille du texte, progression, sommaire et mots expliqués. Utilise INDEX (recherche.js) et DESSINS (personnages.js). */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],ht=$(".ht"),mn=$(".mn"),bg=$(".burger"),grand=matchMedia("(min-width:941px)");
// menus
const fermer=sauf=>$$(".menu").forEach(b=>{if(b!==sauf){b.setAttribute("aria-expanded","false");b.nextElementSibling.hidden=true}});
const panneau=o=>{mn.classList.toggle("ouvert",o);bg.setAttribute("aria-expanded",String(o));bg.textContent=o?"Fermer":"Menu"};
mn.addEventListener("click",e=>{const b=e.target.closest(".menu");if(!b)return;const o=b.getAttribute("aria-expanded")==="true";fermer(b);b.setAttribute("aria-expanded",String(!o));b.nextElementSibling.hidden=o});
bg.onclick=()=>panneau(!mn.classList.contains("ouvert"));
// taille du texte
const aa=$(".aa"),tl=$("#tailles");const plier=()=>{if(aa){tl.hidden=true;aa.setAttribute("aria-expanded","false")}};
if(aa){const dire=()=>$$("button",tl).forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.t===(document.documentElement.dataset.t||"1"))));dire();aa.onclick=()=>{tl.hidden=!tl.hidden;aa.setAttribute("aria-expanded",String(!tl.hidden))};
tl.onclick=e=>{const b=e.target.closest("button");if(!b)return;document.documentElement.dataset.t=b.dataset.t;try{localStorage.setItem("taille",b.dataset.t)}catch(x){}dire()}}
document.addEventListener("click",e=>{if(!e.target.closest(".mn"))fermer();if(!e.target.closest(".ht"))panneau(false);if(!e.target.closest(".outils"))plier()});
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;const o=$('.menu[aria-expanded="true"]');if(o){fermer();o.focus()}else if(mn.classList.contains("ouvert")){panneau(false);bg.focus()}else if(aa&&!tl.hidden){plier();aa.focus()}});
// sommaire
const so=$(".somm"),liens=so?$$("a",so):[],titres=liens.map(a=>document.getElementById(a.hash.slice(1)));let bs,fe;
if(so){bs=document.createElement("button");bs.type="button";bs.className="b-somm";bs.textContent="Sommaire";bs.hidden=true;fe=document.createElement("dialog");fe.className="feuille";fe.setAttribute("aria-label","Sommaire de la page");fe.innerHTML='<div><b>Sommaire</b><button type="button" class="fermer">Fermer</button></div>';fe.append($("ol",so).cloneNode(true));document.body.append(bs,fe);
bs.onclick=()=>fe.showModal();fe.onclick=e=>{if(e.target===fe||e.target.closest("a,.fermer"))fe.close()}}
// défilement : en-tête discret, progression, titre en cours
const art=$("article")||$(".pas")||$("main"),bar=$(".prog i"),sq=$(".sq");let avant=scrollY,att=false;
const voir=()=>{att=false;const y=scrollY;if(Math.abs(y-avant)>6){ht.classList.toggle("loin",y>avant&&y>220&&!mn.classList.contains("ouvert")&&!(aa&&!tl.hidden)&&!$('.menu[aria-expanded="true"]'));avant=y}
if(bar){const r=art.getBoundingClientRect(),t=r.height-innerHeight*.6;bar.style.transform="scaleX("+Math.min(1,Math.max(0,(innerHeight*.4-r.top-innerHeight*.2)/t))+")"}
if(so){const r=art.getBoundingClientRect(),vu=r.top<220&&r.bottom>innerHeight*.75;so.classList.toggle("vu",vu);bs.hidden=!vu;let k=-1;titres.forEach((t,i)=>{if(t&&t.getBoundingClientRect().top<150)k=i});for(const l of[liens,$$("a",fe)])l.forEach((a,i)=>i===k?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))}};
addEventListener("scroll",()=>{if(!att){att=true;requestAnimationFrame(voir)}},{passive:true});addEventListener("resize",voir);voir();
// portraits : filtre
const fi=$(".filtre");if(fi){const st=$("p",fi),poser=f=>{let n=0;$$(".carte").forEach(c=>{const o=!f||c.dataset.th.split(" ").includes(f);c.hidden=!o;n+=o});$$("button",fi).forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.f===f)));st.textContent=n+" portraits"};fi.onclick=e=>{const b=e.target.closest("button");if(b)poser(b.dataset.f)};poser("")}
// mots et noms expliqués sur place
if(typeof INDEX==="undefined")return;const page=location.pathname.split("/").pop(),MOT={},QUI={};INDEX.forEach(e=>{if(e[0]==="Mot")MOT[e[3]]=e;if(e[0]==="Portrait")QUI[e[3]]=e});
const F={"angoisse":"angoisse","autrui":"autrui","ethique":"éthique","tolerance":"tolérance","vertu":"vertus?","agnostique":"agnostiques?","athee":"ath[ée]es?","categorique-imperatif":"impératif catégorique","contrat-social":"contrat social","deisme":"déis(?:me|tes?)","determinisme":"détermini(?:sme|stes?)","dialectique":"dialectique","droit-naturel":"droits? naturels?","empirisme":"empiris(?:me|tes?)","existentialisme":"existentialis(?:me|tes?)","idealisme":"idéalisme","laicite":"laïcité","libre-arbitre":"libre arbitre","materialisme":"matérialis(?:me|tes?)","metaphysique":"métaphysique","nihilisme":"nihilis(?:me|tes?)","pantheisme":"panthéis(?:me|tes?)","paradoxe":"paradoxes?","rationalisme":"rationalis(?:me|tes?)","relativisme":"relativis(?:me|tes?)","scepticisme":"scepti(?:cisme|ques?)","stoicisme":"stoïci(?:sme|ens?)","utilitarisme":"utilitaris(?:me|tes?)"};
const N={arendt:"(?:Hannah )?Arendt",aristote:"Aristote",averroes:"Averroès",avicenne:"Avicenne",beauvoir:"(?:Simone de )?Beauvoir",bentham:"(?:Jeremy )?Bentham",bouddha:"Bouddha",camus:"(?:Albert )?Camus",chatelet:"Émilie du Châtelet",confucius:"Confucius",descartes:"(?:René )?Descartes",diderot:"(?:Denis )?Diderot",epicure:"Épicure",feuerbach:"(?:Ludwig )?Feuerbach",holbach:"(?:baron )?[dD]’Holbach",hume:"(?:David )?Hume",kant:"(?:Emmanuel )?Kant",leibniz:"Leibniz",locke:"(?:John )?Locke",lucrece:"Lucrèce",marx:"(?:Karl )?Marx",meslier:"(?:Jean )?Meslier",mill:"(?:John Stuart )?Mill",montaigne:"Montaigne",nietzsche:"(?:Friedrich )?Nietzsche",paine:"(?:Thomas )?Paine",pascal:"(?:Blaise )?Pascal",platon:"Platon",rousseau:"(?:Jean-Jacques )?Rousseau",russell:"(?:Bertrand )?Russell",sartre:"(?:Jean-Paul )?Sartre",schopenhauer:"(?:Arthur )?Schopenhauer",socrate:"Socrate",spinoza:"(?:Baruch )?Spinoza",thoreau:"(?:Henry David )?Thoreau",voltaire:"Voltaire",weil:"(?:Simone )?Weil",tristan:"Flora Tristan",wollstonecraft:"(?:Mary )?Wollstonecraft",zhuangzi:"Zhuangzi"};
const R=[...Object.entries(F).map(([k,r])=>["mots.html#"+k,r]).filter(x=>MOT[x[0]]),...Object.entries(N).map(([k,r])=>[k+".html",r]).filter(x=>QUI[x[0]]&&x[0]!==page)];
const tout=new RegExp("(?<![\\p{L}-])(?:"+R.map(x=>"("+x[1]+")").join("|")+")(?![\\p{L}-])","gu");
$$("main article, main .pas, main .voie, main .fond").forEach(z=>{const vus=new Set($$("a[href]",z).filter(a=>!a.closest(".sources,.somm")).map(a=>a.getAttribute("href")));
const w=document.createTreeWalker(z,NodeFilter.SHOW_TEXT,{acceptNode:t=>t.parentElement.closest("a,button,h1,h2,h3,summary,blockquote,svg,small,.sources,.qui,.somm,#jeu,.tour b,script")||!t.parentElement.closest("p,li,dd")?2:1}),L=[];while(w.nextNode())L.push(w.currentNode);
for(const t of L){const s=t.data;let i=0,fr=null;for(const m of s.matchAll(tout)){const u=R[m.slice(1).findIndex(x=>x!==undefined)][0];if(vus.has(u))continue;vus.add(u);fr=fr||document.createDocumentFragment();fr.append(s.slice(i,m.index));const a=document.createElement("a");a.className="mot";a.href=u;a.textContent=m[0];fr.append(a);i=m.index+m[0].length}if(fr){fr.append(s.slice(i));t.replaceWith(fr)}}});
let bu,src;const ranger=foc=>{if(!bu)return;bu.remove();bu=null;if(foc)src.focus({preventScroll:true})};
document.addEventListener("click",e=>{const a=e.target.closest("main a");if(bu&&!e.target.closest(".bulle"))ranger();if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.button||!a.closest("p,dd,li")||a.closest(".aller,.puces,.somm,.sq,.etapes,.bulle,.duree,.gens,.sources,#jeu,.bas,.act"))return;const u=a.getAttribute("href"),x=MOT[u]||QUI[u];if(!x)return;e.preventDefault();src=a;
bu=document.createElement("div");bu.className="bulle";bu.setAttribute("role","dialog");bu.setAttribute("aria-label",x[1]);const k=u.replace(".html",""),q=x[0]==="Portrait";
bu.innerHTML='<div class="b-t">'+(q&&DESSINS[k]?'<svg viewBox="0 0 160 160" aria-hidden="true">'+DESSINS[k]+"</svg>":"")+"<b></b></div><p></p><div class=\"b-b\"><a></a><button type=\"button\" class=\"fermer\">Fermer</button></div>";
$("b",bu).textContent=x[1];$("p",bu).textContent=x[2];const l=$("a",bu);l.href=u;l.textContent=q?"Lire son portrait":"Voir dans le lexique";document.body.append(bu);
const r=a.getClientRects()[0],h=bu.offsetHeight;bu.style.left=Math.max(16,Math.min(r.left+scrollX,document.documentElement.clientWidth-bu.offsetWidth-16))+"px";bu.style.top=scrollY+(r.bottom+h+20>innerHeight&&r.top>h+80?r.top-h-10:r.bottom+10)+"px";
$(".fermer",bu).onclick=()=>ranger(true);l.focus({preventScroll:true})});
document.addEventListener("keydown",e=>{if(e.key==="Escape")ranger(true)});
})();
