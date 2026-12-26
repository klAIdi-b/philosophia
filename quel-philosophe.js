// Chaque réponse : [texte, philosophe le plus proche (3 points), philosophe voisin (1 point)]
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
let rep,ordre;
const melange=n=>{const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const debut=()=>{rep=[];ordre=TEST.map(q=>melange(q[1].length))};
const placer=()=>{boite.querySelector("h2").focus({preventScroll:true});const y=boite.getBoundingClientRect().top;if(y<0||y>innerHeight*.5)boite.scrollIntoView({block:"start"})};
function question(premier){
 const i=rep.length,[q,o]=TEST[i];
 boite.innerHTML=`<p class="etape">Question ${i+1} sur ${TEST.length}</p><div class="avance" aria-hidden="true"><i style="width:${i/TEST.length*100}%"></i></div><h2 tabindex="-1">${NB(q)}</h2><div class="choix">${ordre[i].map(k=>`<button type="button" data-r="${k}">${NB(o[k][0])}</button>`).join("")}</div>${i?'<button type="button" class="passer" data-retour>Revenir à la question précédente</button>':""}`;
 if(!premier)placer()}
function resultat(){
 const c=compter(rep),[k,s]=c[0],[n,t,adv,mot]=PHILO[k],[k2,s2]=c.slice(1).find(x=>x[0]!==adv);
 boite.innerHTML=`<p class="etape">Votre résultat</p><div class="gagne">${dessin(k)}<div><h2 tabindex="-1">Vous vous entendriez bien avec ${n}</h2></div></div><p>${NB(t)}</p><div class="voisins"><div>${dessin(k2)}<p><b>${s===s2?"À égalité, ou presque, avec":"Vous n’êtes pas loin non plus de"} ${PHILO[k2][0]}</b><a href="${k2}.html">Lire son portrait</a></p></div><div>${dessin(adv)}<p><b>La discussion serait plus animée avec ${PHILO[adv][0]}</b>${NB(mot)}</p></div></div><div class="choix"><a class="btn" href="${k}.html">Lire le portrait de ${n}</a><button type="button" class="leger" data-encore>Recommencer</button></div>`;
 document.getElementById("detail").innerHTML=rep.map((r,i)=>`<li><b>${NB(TEST[i][0])}</b><span>${NB("« "+TEST[i][1][r][0]+" »")}</span><small>Une réponse assez proche de <a href="${TEST[i][1][r][1]}.html">${PHILO[TEST[i][1][r][1]][0]}</a></small></li>`).join("");
 suite.hidden=false;placer()}
boite.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if("retour"in b.dataset){rep.pop();question()}
 else if("encore"in b.dataset){suite.hidden=true;debut();question()}
 else{rep.push(+b.dataset.r);rep.length<TEST.length?question():resultat()}});
suite.hidden=true;debut();question(true)})();
