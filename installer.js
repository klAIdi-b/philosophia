/* Installation sur le téléphone et lecture sans connexion. */
(()=>{const app=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").then(()=>navigator.serviceWorker.ready).then(r=>{
// une fois installée, l'application garde tout le site, au plus une fois par semaine
if(!app)return;let d=0;try{d=+localStorage.getItem("philosophia-garde")||0}catch(e){}if(Date.now()-d<6048e5||!navigator.onLine)return;r.active.postMessage("tout-garder");try{localStorage.setItem("philosophia-garde",Date.now())}catch(e){}}).catch(()=>{}));
if(app)return;
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),android=/Android/.test(ua);let inv=null;
const E=ios?["Touchez le bouton <b>Partager</b>, le carré avec une flèche vers le haut. S’il n’apparaît pas, touchez d’abord les trois points.","Choisissez <b>Sur l’écran d’accueil</b>.","Touchez <b>Ajouter</b>."]:["Ouvrez le menu du navigateur, en général trois points en haut de l’écran.","Choisissez <b>Installer l’application</b> ou <b>Ajouter à l’écran d’accueil</b>.","Confirmez."];
let fe;const aide=()=>{if(!fe){fe=document.createElement("dialog");fe.className="feuille";fe.setAttribute("aria-label","Installer Philosophia");fe.innerHTML='<div><b>Installer Philosophia</b><button type="button" class="fermer">Fermer</button></div><ol class="inst">'+E.map(x=>"<li><span>"+x+"</span></li>").join("")+"</ol>";fe.onclick=e=>{if(e.target===fe||e.target.closest(".fermer"))fe.close()};document.body.append(fe)}fe.showModal()};
const boutons=[],retirer=()=>boutons.forEach(b=>b.remove());
const lancer=async()=>{if(!inv)return aide();const i=inv;inv=null;i.prompt();await i.userChoice};
const poser=()=>{if(boutons.length)return;const faire=(cl)=>{const b=document.createElement("button");b.type="button";b.className=cl;b.textContent="Installer l’application";b.onclick=lancer;return b};
const p=document.querySelector("footer .pd-n");if(p){const b=faire("b-inst");p.append(b);boutons.push(b)}
const z=document.getElementById("installer");if(z){z.append(faire("bouton"));z.hidden=false;boutons.push(z)}};
if(ios||android)poser();
addEventListener("beforeinstallprompt",e=>{e.preventDefault();inv=e;poser()});addEventListener("appinstalled",retirer)})();
