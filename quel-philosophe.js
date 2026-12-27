// Chaque réponse : [texte, philosophe le plus proche (3 points), deuxième philosophe (1 point)]
const TEST=[
["À la caisse, on vous rend vingt francs de trop. Personne n’a rien vu.",[
 ["Je les rends, car si chacun les gardait, on ne pourrait plus se fier à personne.","kant","descartes"],
 ["Je les rends. Chez nous, on a toujours fait comme cela.","confucius","averroes"],
 ["Je les rends, sinon c’est quelqu’un de mal payé qui les remboursera.","beauvoir","voltaire"],
 ["Je les rends, mais j’ai hésité, et je me demande bien pourquoi.","diderot","spinoza"],
 ["Je les rends, justement parce que personne n’a rien vu.","platon","kant"]]],
["Vous ratez votre train de dix secondes. Le prochain part dans une heure.",[
 ["Je cherche ce qui m’a mis en retard, et la colère passe en cherchant.","spinoza","descartes"],
 ["Tant mieux. Je décide que cette heure est exactement celle qu’il me fallait.","nietzsche","spinoza"],
 ["Je refais mon trajet étape par étape pour trouver l’erreur.","descartes","kant"],
 ["J’ouvre enfin ce livre difficile qui dort dans mon sac.","averroes","platon"],
 ["J’écris à la compagnie une lettre très polie et très méchante.","voltaire","diderot"]]],
["À table, votre oncle affirme une énormité qu’il a lue sur son téléphone.",[
 ["Je lui pose des questions, jusqu’à ce qu’il s’emmêle tout seul.","platon","voltaire"],
 ["Je lui demande d’où cela vient, et je vérifie avant de répondre.","descartes","kant"],
 ["Je lui en parlerai plus tard, sans l’humilier devant tout le monde.","confucius","averroes"],
 ["C’est faux et c’est passionnant. J’en discute avec lui jusqu’au dessert.","diderot","voltaire"],
 ["Je me demande surtout pourquoi il a tant besoin d’y croire.","nietzsche","spinoza"]]],
["Un enfant vous demande si Dieu existe. Que lui répondez-vous ?",[
 ["Oui, et il nous a donné une tête pour que l’on s’en serve.","averroes","descartes"],
 ["Je crois que oui, mais il n’a demandé à personne de se battre pour lui.","voltaire","averroes"],
 ["Personne ne peut le savoir, et l’on a le droit de l’espérer.","kant","confucius"],
 ["Regarde la mer, les fourmis et les étoiles. C’est peut-être cela, Dieu.","spinoza","diderot"],
 ["Je n’y crois pas, et cela nous donne encore plus de responsabilités.","beauvoir","nietzsche"]]],
["Un projet vous tient à cœur, et tout le monde vous conseille d’y renoncer.",[
 ["Raison de plus pour continuer.","nietzsche","beauvoir"],
 ["J’écoute les personnes qui ont de l’expérience, puis je corrige mon projet.","confucius","platon"],
 ["Je reprends leurs arguments un par un, et je garde ceux qui tiennent.","descartes","averroes"],
 ["Je voudrais bien savoir qui a décidé que ce n’était pas pour moi.","beauvoir","nietzsche"],
 ["Je continue le soir, sans le dire, et l’on verra bien plus tard.","diderot","nietzsche"]]],
["On vote dimanche sur une loi importante, et presque personne n’y comprend rien.",[
 ["Il faudrait confier la question à des gens qui l’ont étudiée.","platon","confucius"],
 ["Je vote pour ce que j’accepterais si j’étais à la place de n’importe qui.","kant","beauvoir"],
 ["Je lis les petites lignes, et si c’est injuste, tout le quartier le saura.","voltaire","beauvoir"],
 ["J’essaie de comprendre les deux camps avant de m’indigner.","spinoza","diderot"],
 ["Il faut l’expliquer à chacun avec des mots qu’il connaît.","averroes","platon"]]],
["Vous avez blessé quelqu’un que vous aimez, sans le vouloir.",[
 ["Je lui dis la vérité, même si elle ne m’arrange pas.","kant","platon"],
 ["Je me demande ce qui, en moi, avait pris les commandes.","platon","spinoza"],
 ["J’attends d’y voir clair, puis je lui explique ce qui s’est passé.","descartes","kant"],
 ["On en parle toute la nuit, et l’on finit par en rire ensemble.","diderot","voltaire"],
 ["C’est fait, et c’est à moi d’en répondre, sans chercher d’excuse.","beauvoir","confucius"]]],
["Dans longtemps, que voudriez-vous que l’on dise de vous ?",[
 ["Que l’on a beaucoup appris en me regardant faire.","confucius","platon"],
 ["Que j’ai sorti quelqu’un d’un très mauvais pas.","voltaire","beauvoir"],
 ["Que ma bonne humeur ne dépendait pas du temps qu’il faisait.","spinoza","confucius"],
 ["Que je n’ai ressemblé à personne.","nietzsche","diderot"],
 ["Que j’ai rendu claires des choses difficiles.","averroes","descartes"]]]
];
const PHILO={
confucius:["Confucius","Vous apprenez en regardant les autres, et vous pensez aux personnes avant de penser aux principes. Confucius disait que l’on devient quelqu’un de bien à force de petits gestes, d’abord chez soi, puis avec tout le monde.","beauvoir","Elle vous demanderait si ces bonnes manières conviennent à tout le monde, ou surtout à ceux qui commandent."],
platon:["Platon","Vous ne vous contentez pas de ce que l’on voit au premier coup d’œil. Platon pensait qu’il existe une vérité derrière les apparences, et que la raison doit tenir la barre, même quand personne ne nous regarde.","diderot","Il vous demanderait où se trouvent ces belles Idées, et si vous n’auriez pas oublié votre corps en route."],
averroes:["Averroès","Vous aimez comprendre, et vous aimez que les autres comprennent. Averroès était convaincu que la vérité ne peut pas contredire la vérité, et qu’il n’y a donc rien à craindre d’une bonne question.","kant","Il vous dirait que la raison est moins forte que vous ne le croyez, et qu’elle doit s’arrêter avant d’arriver à Dieu."],
descartes:["Descartes","Vous préférez vérifier par vous-même, et reprendre depuis le début quand quelque chose cloche. Descartes a douté de tout pour savoir ce qui résistait, et il en est sorti plus solide.","spinoza","Il vous dirait que votre esprit n’est pas un capitaine sur un navire, et qu’il est pris dans les vagues comme le reste."],
spinoza:["Spinoza","Vous cherchez à comprendre avant de juger, et cela vous évite bien des colères. Spinoza pensait que tout a des causes, nos humeurs aussi, et que l’on devient plus joyeux en les découvrant.","beauvoir","Elle vous dirait qu’à force de tout comprendre, on risque de ne plus rien changer."],
voltaire:["Voltaire","L’injustice vous empêche de dormir, et vous savez que l’on obtient beaucoup en faisant rire. Voltaire se méfiait des grandes théories, et il pouvait passer trois ans à défendre une famille qu’il ne connaissait pas.","diderot","Il vous taquinerait sur votre Dieu horloger, et la discussion durerait jusqu’au matin."],
diderot:["Diderot","Vous êtes d’une curiosité sans fond, et vous aimez assez la discussion pour laisser l’autre marquer des points. Diderot écrivait volontiers des dialogues, et l’on ne sait pas toujours à qui il donne raison.","platon","Il vous prierait de définir vos mots, et de finir au moins une phrase avant d’en commencer une autre."],
kant:["Kant","Vous vous demandez ce qui se passerait si tout le monde faisait comme vous. Pour Kant, une bonne action se reconnaît à cela, et l’on n’a pas le droit de faire une exception pour soi.","nietzsche","Il vous demanderait si vous obéissez vraiment à la raison, ou à une vieille habitude qui a mis une perruque."],
nietzsche:["Nietzsche","Vous n’aimez pas que l’on pense à votre place, et vous savez dire oui à ce qui arrive. Nietzsche voulait que l’on aime sa vie au point d’accepter de la recommencer.","kant","Il vous rappellerait, montre en main, que les autres existent, et qu’ils ont exactement les mêmes droits que vous."],
beauvoir:["Simone de Beauvoir","Quand on vous dit que c’est comme ça, vous demandez depuis quand. Beauvoir pensait que rien n’est écrit d’avance, que l’on répond de ce que l’on fait, et que l’on n’est pas libre au milieu de gens qui ne le sont pas.","confucius","Il vous dirait que l’on reçoit beaucoup de ses parents, et que l’on ne s’invente pas en une seule vie."]
};
const compter=rep=>{const s={};for(const k in PHILO)s[k]=0;rep.forEach((r,i)=>{const[,a,b]=TEST[i][1][r];s[a]+=3;s[b]+=1});const der={};rep.forEach((r,i)=>der[TEST[i][1][r][1]]=i);return Object.keys(s).sort((a,b)=>s[b]-s[a]||(der[b]??-1)-(der[a]??-1)).map(k=>[k,s[k]])};
if(typeof module!=="undefined")module.exports={TEST,PHILO,compter};
else(()=>{
const NB=s=>s.replace(/« /g,"«\u00a0").replace(/ »/g,"\u00a0»").replace(/ :(?=\s|$)/g,"\u00a0:").replace(/ ([?!;])/g,"\u202f$1");
const boite=document.getElementById("jeu"),suite=document.getElementById("suite"),dessin=k=>`<svg viewBox="0 0 160 160" aria-hidden="true">${DESSINS[k]}</svg>`;
let rep,ordre,issue;
const melange=n=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const debut=()=>{rep=[];ordre=TEST.map(q=>melange(q[1].length))};
const placer=()=>{boite.querySelector("h2").focus({preventScroll:true});const y=boite.getBoundingClientRect().top;if(y<0||y>innerHeight*.5)boite.scrollIntoView({block:"start"})};
function question(premier){
 const i=rep.length,[q,o]=TEST[i];
 boite.innerHTML=`<p class="etape">Question ${i+1} sur ${TEST.length}</p><div class="avance" aria-hidden="true"><i style="width:${i/TEST.length*100}%"></i></div><h2 tabindex="-1">${NB(q)}</h2><div class="choix">${ordre[i].map(k=>`<button type="button" data-r="${k}">${NB(o[k][0])}</button>`).join("")}</div>${i?'<button type="button" class="passer" data-retour>Revenir à la question précédente</button>':""}`;
 if(!premier)placer()}
function resultat(){
 const c=compter(rep),[k,s]=c[0],[n,t,adv,mot]=PHILO[k],[k2,s2]=c.slice(1).find(x=>x[0]!==adv);
 boite.innerHTML=`<p class="etape">Votre résultat</p><div class="gagne">${dessin(k)}<div><h2 tabindex="-1">Vous vous entendriez bien avec ${n}</h2></div></div><p>${NB(t)}</p><div class="voisins"><div>${dessin(k2)}<p><b>${s===s2?"À égalité, ou presque, avec":"Vous n’êtes pas loin non plus de"} ${PHILO[k2][0]}</b><a href="${k2}.html">Lire son portrait</a></p></div><div>${dessin(adv)}<p><b>La discussion serait plus animée avec ${PHILO[adv][0]}</b>${NB(mot)}</p></div></div><div class="choix"><button type="button" data-partager>Partager mon résultat</button><a class="btn" href="${k}.html">Lire le portrait ${de(n)}</a><button type="button" class="leger" data-encore>Recommencer</button></div>`;
 document.getElementById("detail").innerHTML=rep.map((r,i)=>`<li><b>${NB(TEST[i][0])}</b><span>${NB("« "+TEST[i][1][r][0]+" »")}</span><small>Une réponse assez proche de <a href="${TEST[i][1][r][1]}.html">${PHILO[TEST[i][1][r][1]][0]}</a></small></li>`).join("");
 issue=[k,k2,adv];suite.hidden=false;placer()}
/* Partage du résultat, comme sur Œconomia : une image 1080 × 1350 dessinée ici, rien n’est envoyé */
const LIEN="https://klaidi-b.github.io/philosophia/quel-philosophe.html",TITRE='"Titre",Georgia,serif',CORPS='"Geist",system-ui,sans-serif';
const de=n=>(/^[AEIOUÉÈ]/.test(n)?"d’":"de ")+n;
const portrait=k=>new Promise((ok,non)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=non;im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="660" height="660" viewBox="0 0 160 160">${DESSINS[k]}</svg>`)});
async function dessiner(cv,k,k2,adv){
 cv.width=1080;cv.height=1350;
 await Promise.all(["400 74px "+TITRE,"600 40px "+CORPS].map(f=>document.fonts.load(f).catch(()=>0)));
 const im=await portrait(k),x=cv.getContext("2d");
 const ecrire=(t,X,Y,f,c)=>{x.font=f;x.fillStyle=c;x.fillText(t,X,Y)};
 const ajuster=(t,Y,max,c)=>{do{x.font=`400 ${max}px ${TITRE}`;max-=2}while(x.measureText(t).width>940&&max>30);x.fillStyle=c;x.fillText(t,70,Y)};
 x.fillStyle="#F4F2ED";x.fillRect(0,0,1080,1350);
 ecrire("Philosophia",70,122,"400 62px "+TITRE,"#24366B");
 ecrire("Je m’entendrais bien avec",70,235,"500 44px "+CORPS,"#12131A");
 ajuster(PHILO[k][0],355,132,"#12131A");
 x.fillStyle=(DESSINS[k].match(/<rect[^>]*fill="([^"]+)"/)||[])[1]||"#CFE3EF";x.fillRect(0,420,1080,660);x.drawImage(im,210,420,660,660);
 x.fillStyle="#24366B";x.fillRect(0,1080,1080,270);
 ajuster(`Pas loin ${de(PHILO[k2][0])}, en désaccord avec ${PHILO[adv][0]}.`,1185,60,"#fff");
 ecrire("Et vous ?",70,1275,"600 38px "+CORPS,"#F9D9A8");const l=x.measureText("Et vous ?").width;
 ecrire("klaidi-b.github.io/philosophia",96+l,1275,"500 34px "+CORPS,"#E6E9F4")}
let fen;
async function partager(k,k2,adv){
 const n=PHILO[k][0],texte=NB(`J’ai fait le test de Philosophia, et je m’entendrais bien avec ${n}. Et vous, quel philosophe êtes-vous ?`),nom=`philosophia-test-${k}.png`;
 if(!fen){fen=document.createElement("dialog");fen.className="partage";fen.setAttribute("aria-label","Partager mon résultat");document.body.append(fen);fen.addEventListener("click",e=>{if(e.target===fen)fen.close()})}
 fen.innerHTML=`<canvas role="img" aria-label="Image à partager. Je m’entendrais bien avec ${n}."></canvas><div><button type="button" class="p" data-a="partager" hidden disabled>Partager</button><button type="button" data-a="image" disabled>Télécharger l’image</button><button type="button" data-a="lien">Copier le lien du test</button><button type="button" data-a="fermer">Fermer</button></div><p role="status"></p><input readonly hidden aria-label="Lien à copier" value="${LIEN}">`;
 const $=s=>fen.querySelector(s),etat=$("p"),dire=t=>{etat.textContent=t},bt=a=>$(`[data-a="${a}"]`);let image,fichier;
 $("div").addEventListener("click",async e=>{const a=e.target.dataset.a;
  if(a==="fermer")fen.close();
  if(a==="lien"){try{await navigator.clipboard.writeText(LIEN);dire("Lien copié")}catch(_){const c=$("input");c.hidden=false;c.focus();c.select();dire("Copiez ce lien pour l’envoyer.")}}
  if(a==="partager"){try{await navigator.share(fichier?{files:[fichier],text:texte+" "+LIEN}:{text:texte,url:LIEN})}catch(err){if(err.name!=="AbortError")dire("Le partage n’est pas possible ici. Vous pouvez télécharger l’image ou copier le lien.")}}
  if(a==="image"){const u=URL.createObjectURL(image),l=document.createElement("a");l.href=u;l.download=nom;l.click();setTimeout(()=>URL.revokeObjectURL(u),4000);dire("Image téléchargée")}});
 if(navigator.share)bt("partager").hidden=false;
 fen.showModal();const cv=$("canvas"),bi=bt("image"),bp=bt("partager");
 try{await dessiner(cv,k,k2,adv);const o=atob(cv.toDataURL("image/png").split(",")[1]);image=new Blob([Uint8Array.from(o,c=>c.charCodeAt(0))],{type:"image/png"});bi.disabled=false;
  try{const f=new File([image],nom,{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[f]}))fichier=f}catch(_){}}
 catch(_){cv.remove();bi.remove();dire("L’image n’a pas pu être dessinée, mais vous pouvez envoyer le lien.")}
 bp.disabled=false}
boite.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if("retour"in b.dataset){rep.pop();question()}
 else if("partager"in b.dataset)partager(...issue);
 else if("encore"in b.dataset){suite.hidden=true;debut();question()}
 else{rep.push(+b.dataset.r);rep.length<TEST.length?question():resultat()}});
suite.hidden=true;debut();question(true)})();
