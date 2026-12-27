// Chaque réponse : [texte, philosophe le plus proche (3 points), deuxième philosophe (1 point), traits]
// Traits : P principes ou Q conséquences, I idées ou V expérience, C changer le monde ou A s’en accommoder, M soi-même ou N les autres
const TEST=[
["À la caisse, on vous rend vingt francs de trop. Personne n’a rien vu.",[
 ["Je les rends, car si chacun les gardait, on ne pourrait plus se fier à personne.","kant","descartes","PI"],
 ["Je les rends. Chez nous, on a toujours fait comme cela.","confucius","averroes","VN"],
 ["Je les rends, sinon c’est quelqu’un de mal payé qui les remboursera.","beauvoir","weil","QN"],
 ["Je les rends, mais j’ai hésité, et je me demande bien pourquoi.","diderot","hume","VM"],
 ["Je les rends. À force de petits gestes, on finit par devenir honnête.","aristote","platon","VM"]]],
["Vous ratez votre train de dix secondes. Le prochain part dans une heure.",[
 ["Je cherche ce qui m’a mis en retard, et la colère passe en cherchant.","spinoza","hume","IA"],
 ["Tant mieux. Je décide que cette heure est exactement celle qu’il me fallait.","nietzsche","montaigne","AM"],
 ["Je refais mon trajet étape par étape pour trouver l’erreur.","descartes","kant","IC"],
 ["Je regarde passer les gens. Ce train n’était peut-être pas pour moi.","zhuangzi","epicure","AV"],
 ["J’appelle quelqu’un que j’aime bien, et l’on partage un café et un croissant.","epicure","aristote","VN"]]],
["À table, votre oncle affirme une énormité qu’il a lue sur son téléphone.",[
 ["Je lui pose des questions, jusqu’à ce qu’il s’emmêle tout seul.","platon","voltaire","IC"],
 ["Je pense à toutes les bêtises que j’ai crues, et je l’écoute jusqu’au bout.","montaigne","hume","VA"],
 ["Je lui en parlerai plus tard, sans l’humilier devant tout le monde.","confucius","aristote","QN"],
 ["C’est faux et c’est passionnant. J’en discute avec lui jusqu’au dessert.","diderot","mill","IN"],
 ["Je me demande surtout pourquoi il a tant besoin d’y croire.","nietzsche","pascal","VM"]]],
["Un enfant vous demande si Dieu existe. Que lui répondez-vous ?",[
 ["Oui, et il nous a donné une tête pour que l’on s’en serve.","averroes","descartes","I"],
 ["Je crois que oui, mais il n’a demandé à personne de se battre pour lui.","voltaire","averroes","QN"],
 ["Je ne peux pas te le prouver, mais c’est la question la plus importante.","pascal","kant","PM"],
 ["Regarde la mer, les fourmis et les étoiles. C’est peut-être cela, Dieu.","spinoza","zhuangzi","VA"],
 ["Je n’y crois pas, et cela nous donne encore plus de responsabilités.","beauvoir","nietzsche","CM"]]],
["Un projet vous tient à cœur, et tout le monde vous conseille d’y renoncer.",[
 ["Raison de plus pour continuer.","nietzsche","beauvoir","CM"],
 ["J’écoute les personnes qui ont de l’expérience, puis je corrige mon projet.","confucius","mill","VN"],
 ["Je reprends leurs arguments un par un, et je garde ceux qui tiennent.","descartes","kant","IM"],
 ["Je voudrais bien savoir qui a décidé que ce n’était pas pour moi.","beauvoir","wollstonecraft","CP"],
 ["Je vais voir sur place, en faisant le travail moi-même pendant un temps.","weil","diderot","VP"]]],
["On vote dimanche sur une loi importante, et presque personne n’y comprend rien.",[
 ["Il faudrait confier la question à des gens qui l’ont étudiée.","platon","confucius","IP"],
 ["Je vote pour ce que j’accepterais si j’étais à la place de n’importe qui.","kant","arendt","PN"],
 ["Je lis les petites lignes, et si c’est injuste, tout le quartier le saura.","voltaire","beauvoir","CN"],
 ["Je cherche ce qui aidera le plus de monde, et ce que cela coûtera aux autres.","mill","diderot","QN"],
 ["Il faut l’expliquer à chacun avec des mots qu’il connaît.","averroes","wollstonecraft","IN"]]],
["Vous avez blessé quelqu’un que vous aimez, sans le vouloir.",[
 ["Je lui dis la vérité, même si elle ne m’arrange pas.","kant","platon","PN"],
 ["Je me demande ce qui, en moi, avait pris les commandes.","platon","spinoza","IM"],
 ["J’attends d’y voir clair, puis je lui explique ce qui s’est passé.","descartes","arendt","IM"],
 ["On en parle toute la nuit, et l’on finit par en rire ensemble.","diderot","voltaire","VN"],
 ["Je lui demande pardon. C’est la seule façon de pouvoir recommencer.","arendt","confucius","CN"]]],
["Dans longtemps, que voudriez-vous que l’on dise de vous ?",[
 ["Que l’on ne s’ennuyait jamais à ma table, et que je restais aimable.","hume","epicure","VN"],
 ["Que j’ai sorti quelqu’un d’un très mauvais pas.","voltaire","weil","CN"],
 ["Que ma bonne humeur ne dépendait pas du temps qu’il faisait.","spinoza","zhuangzi","AM"],
 ["Que j’ai gagné ma vie sans demander la permission à personne.","wollstonecraft","nietzsche","CM"],
 ["Que j’ai rendu claires des choses difficiles.","averroes","descartes","IN"]]],
["Un dimanche entier s’ouvre devant vous, sans aucune obligation.",[
 ["Du pain, du fromage, un ami. Je ne vois pas ce qu’il faudrait ajouter.","epicure","zhuangzi","AN"],
 ["Je reste sans écran dans une chambre, pour voir ce qui me vient.","pascal","platon","IM"],
 ["Je pars sans savoir où, et je m’arrête quand le chemin s’arrête.","zhuangzi","spinoza","VA"],
 ["Je m’exerce à ce que j’apprends, car c’est là que je me sens le mieux.","aristote","mill","VM"],
 ["Je lis dix pages, je regarde le chat, et j’écris ce que cela m’inspire.","montaigne","epicure","VM"]]],
["À votre travail, on impose une nouvelle règle que tout le monde trouve absurde.",[
 ["Je demande que l’on essaie autrement pendant un mois, puis que l’on compare.","mill","wollstonecraft","QC"],
 ["Je regarde d’abord sur qui elle va peser, et je vais lui parler.","weil","voltaire","VN"],
 ["Je refuse de l’appliquer sans réfléchir, même si l’on me dit que c’est ainsi.","arendt","weil","PC"],
 ["Je demande sur quelle raison elle repose. S’il n’y en a pas, je le dis.","wollstonecraft","beauvoir","IC"],
 ["Je cherche comment elle est née. Une habitude idiote a parfois son utilité.","hume","montaigne","QA"]]],
["Une amie hésite à quitter son emploi pour partir vivre à l’étranger.",[
 ["Je lui demande quelle vie elle veut mener, puis si ce départ l’en rapproche.","aristote","confucius","PM"],
 ["Je lui demande si elle n’a pas déjà ce qu’il lui faut pour être heureuse.","epicure","montaigne","AM"],
 ["Je lui dis que l’on ne sait jamais tout, et qu’il faut quand même parier.","pascal","nietzsche","IC"],
 ["Je veille à ce qu’elle ait de quoi vivre sans dépendre de quelqu’un.","wollstonecraft","diderot","QC"],
 ["C’est sa vie. Je donne mon avis si elle le demande, et je la laisse choisir.","mill","arendt","PM"]]],
["Deux personnes que vous estimez se disputent sur un sujet brûlant.",[
 ["Chacune a un peu raison, et moi, je n’ai pas fini d’hésiter.","montaigne","pascal","VA"],
 ["Je leur demande ce que l’on sait vraiment, avant ce que l’on ressent.","hume","aristote","I"],
 ["J’essaie de voir la chose de la place de l’une, puis de l’autre.","arendt","averroes","IN"],
 ["Vue d’assez loin, leur dispute ressemble à celle de deux moineaux.","zhuangzi","spinoza","A"],
 ["Je me tais, et je les écoute avec toute l’attention dont je suis capable.","weil","pascal","VN"]]]
];
const TRAITS=[["Q","P","Les conséquences","Les principes"],["V","I","L’expérience","Le raisonnement"],["A","C","Faire avec le monde","Changer le monde"],["M","N","Commencer par soi","Commencer par les autres"]];
// clé : [nom, texte, adversaire, sa réplique, le risque de cette manière de penser, page pour commencer, titre du lien]
const PHILO={
confucius:["Confucius","Vous apprenez en regardant les autres, et vous pensez aux personnes avant de penser aux principes. Confucius disait que l’on devient quelqu’un de bien à force de petits gestes, d’abord chez soi, puis avec tout le monde.","beauvoir","Elle vous demanderait si ces bonnes manières conviennent à tout le monde, ou surtout à ceux qui commandent.","À force de ménager les gens, on laisse parfois passer ce qu’il aurait fallu leur dire.","socrate-et-confucius","Sa rencontre imaginaire avec Socrate"],
platon:["Platon","Vous ne vous contentez pas de ce que l’on voit au premier coup d’œil. Platon pensait qu’il existe une vérité derrière les apparences, et que la raison doit tenir la barre, même quand personne ne nous regarde.","diderot","Il vous demanderait où se trouvent ces belles Idées, et si vous n’auriez pas oublié votre corps en route.","Quand on pense avoir vu la lumière, on peut devenir impatient avec les gens restés dans la caverne.","texte-la-caverne","Son texte le plus célèbre, la caverne"],
averroes:["Averroès","Vous aimez comprendre, et vous aimez que les autres comprennent. Averroès était convaincu que la vérité ne peut pas contredire la vérité, et qu’il n’y a donc rien à craindre d’une bonne question.","kant","Il vous dirait que la raison est moins forte que vous ne le croyez, et qu’elle doit s’arrêter avant d’arriver à Dieu.","Tout le monde n’est pas prêt à changer d’avis devant une bonne explication, et cela peut vous décourager.","prouver-dieu","La question de Dieu et de la raison"],
descartes:["Descartes","Vous préférez vérifier par vous-même, et reprendre depuis le début quand quelque chose cloche. Descartes a douté de tout pour savoir ce qui résistait, et il en est sorti plus solide.","spinoza","Il vous dirait que votre esprit n’est pas un capitaine sur un navire, et qu’il est pris dans les vagues comme le reste.","Certaines décisions n’attendent pas que tout soit clair, et Descartes lui-même se donnait des règles provisoires pour vivre entre-temps.","texte-le-bon-sens","Le début de son Discours, expliqué"],
spinoza:["Spinoza","Vous cherchez à comprendre avant de juger, et cela vous évite bien des colères. Spinoza pensait que tout a des causes, nos humeurs aussi, et que l’on devient plus joyeux en les découvrant.","beauvoir","Elle vous dirait qu’à force de tout comprendre, on risque de ne plus rien changer.","Une personne en larmes n’a pas toujours envie que l’on commence par lui expliquer les causes.","suis-je-libre","Son avis sur la liberté"],
voltaire:["Voltaire","L’injustice vous empêche de dormir, et vous savez que l’on obtient beaucoup en faisant rire. Voltaire se méfiait des grandes théories, et il pouvait passer trois ans à défendre une famille qu’il ne connaissait pas.","diderot","Il vous taquinerait sur votre Dieu horloger, et la discussion durerait jusqu’au matin.","Un bon mot fait gagner une dispute, mais il convainc rarement la personne qu’il a visée.","texte-priere-a-dieu","Sa Prière à Dieu, expliquée"],
diderot:["Diderot","Vous êtes d’une curiosité sans fond, et vous aimez assez la discussion pour laisser l’autre marquer des points. Diderot écrivait volontiers des dialogues, et l’on ne sait pas toujours à qui il donne raison.","platon","Il vous prierait de définir vos mots, et de finir au moins une phrase avant d’en commencer une autre.","Quand tout est intéressant, on a du mal à choisir, et certaines choses restent inachevées.","bon-sans-dieu","Une question qu’il aurait adorée"],
kant:["Kant","Vous vous demandez ce qui se passerait si tout le monde faisait comme vous. Pour Kant, une bonne action se reconnaît à cela, et l’on n’a pas le droit de faire une exception pour soi.","nietzsche","Il vous demanderait si vous obéissez vraiment à la raison, ou à une vieille habitude qui a mis une perruque.","Une règle juste peut faire du mal dans un cas que personne n’avait prévu, et il faut alors savoir regarder la personne en face de soi.","peut-on-mentir","Son refus de tout mensonge"],
nietzsche:["Nietzsche","Vous n’aimez pas que l’on pense à votre place, et vous savez dire oui à ce qui arrive. Nietzsche voulait que l’on aime sa vie au point d’accepter de la recommencer.","kant","Il vous rappellerait, montre en main, que les autres existent, et qu’ils ont exactement les mêmes droits que vous.","Tout le monde n’a pas la force de dire oui à son sort, et certains malheurs méritent surtout que l’on aide.","texte-le-fou-a-la-lanterne","Le fou à la lanterne, expliqué"],
beauvoir:["Simone de Beauvoir","Quand on vous dit que c’est comme ça, vous demandez depuis quand. Beauvoir pensait que rien n’est écrit d’avance, que l’on répond de ce que l’on fait, et que l’on n’est pas libre au milieu de gens qui ne le sont pas.","confucius","Il vous dirait que l’on reçoit beaucoup de ses parents, et que l’on ne s’invente pas en une seule vie.","Si tout dépend de nous, on peut finir par se reprocher des choses que l’on n’a pas choisies.","choisit-on-qui-l-on-aime","Une question sur l’amour et le choix"],
aristote:["Aristote","Vous pensez que l’on apprend à bien vivre comme on apprend à jouer d’un instrument, en s’exerçant. Aristote cherchait dans chaque situation la bonne mesure, et il ne croyait pas au bonheur d’une personne sans amis.","pascal","Il vous dirait que la bonne mesure ne suffit pas à rassurer un être qui sait qu’il va mourir.","La juste mesure est difficile à trouver quand une situation demande de prendre franchement parti.","heureux-sans-amis","Ce qu’il disait de l’amitié"],
epicure:["Épicure","Vous savez vous réjouir de peu, et une bonne compagnie vous suffit souvent. Épicure pensait que nous courons après trop de choses inutiles, et que le bonheur consiste surtout à ne pas avoir mal et à ne pas s’inquiéter.","pascal","Il vous demanderait si votre tranquillité n’est pas une façon de ne pas regarder la mort en face.","À rester bien à l’abri dans son jardin, on peut oublier ce qui se passe de l’autre côté du mur.","epicure-et-pascal","Son dîner imaginaire avec Pascal"],
zhuangzi:["Zhuangzi","Vous prenez du recul, et ce qui affole les autres vous fait plutôt sourire. Zhuangzi se moquait des gens trop sûrs d’eux, et il conseillait de suivre le courant plutôt que de se battre contre lui.","confucius","Il vous demanderait qui prépare le repas et s’occupe des parents pendant que vous regardez passer les papillons.","Vu d’assez loin, tout se vaut, et les personnes qui souffrent ne peuvent pas se permettre cette distance.","texte-le-papillon","Son rêve de papillon, expliqué"],
montaigne:["Montaigne","Vous vous méfiez des certitudes, à commencer par les vôtres. Montaigne s’est observé toute sa vie avec curiosité, sans se prendre trop au sérieux, et il trouvait que chacun appelle barbare ce qui n’est pas de son usage.","descartes","Il vous dirait que le doute est un bon départ, mais qu’il faut bien finir par trouver quelque chose de solide.","À force d’hésiter, on laisse parfois les personnes les plus sûres d’elles décider pour tout le monde.","peur-de-la-mort","Ce qu’il pensait de la mort"],
pascal:["Pascal","Vous ne vous contentez pas des réponses faciles, et les grandes questions vous tiennent compagnie la nuit. Pascal trouvait que nous nous occupons beaucoup pour ne pas y penser, et que le cœur sait des choses que la raison ne prouve pas.","voltaire","Il vous dirait que vous noircissez le tableau, et que l’être humain n’est ni si méchant ni si malheureux que vous le dites.","Quand on ne voit que l’essentiel, on peut passer à côté des plaisirs simples d’un après-midi.","pascal-et-holbach","Son pari avec le baron d’Holbach"],
hume:["Hume","Vous préférez les faits aux grandes déclarations, et vous restez de bonne compagnie même quand on n’est pas d’accord. Hume pensait que l’habitude et les sentiments nous guident bien plus que la raison, et que ce n’est pas un drame.","kant","Il vous dirait que l’habitude explique ce que nous faisons, mais jamais ce que nous devrions faire.","Constater que les gens agissent par habitude ne dit pas encore quelles habitudes il faudrait changer.","la-meme-personne","Sa drôle d’idée sur le moi"],
wollstonecraft:["Mary Wollstonecraft","Vous demandez des raisons à ceux qui commandent, et vous tenez à ce que chacun puisse se débrouiller par soi-même. Wollstonecraft voulait que les femmes reçoivent la même instruction que les hommes, afin d’avoir du pouvoir sur leur propre vie.","aristote","Il vous dirait que chacun a sa place dans une maison bien tenue, et vous lui demanderiez qui a distribué les places.","À trop compter sur la raison, on peut oublier que les gens ont aussi besoin d’être consolés et entourés.","rousseau-et-wollstonecraft","Sa discussion imaginaire avec Rousseau"],
mill:["John Stuart Mill","Vous regardez ce que les choses changent pour de vrai, et vous laissez les gens vivre à leur façon tant qu’ils ne nuisent à personne. Mill voulait que l’on écoute même les opinions que l’on déteste, car elles contiennent parfois un morceau de vérité.","kant","Il vous dirait que l’on ne sacrifie pas quelqu’un, même pour en rendre beaucoup d’autres heureux.","On ne connaît jamais toutes les conséquences, et certaines ne se laissent pas compter.","dilemmes.html#tramway","Le dilemme du tramway"],
arendt:["Hannah Arendt","Vous refusez de suivre une consigne sans y penser, et vous essayez de voir les choses depuis la place des autres. Arendt croyait que chaque personne peut commencer quelque chose de nouveau, et que le pire arrive quand on cesse de réfléchir.","platon","Il vous dirait que tout le monde discute, que personne ne sait, et qu’il vaudrait mieux confier la cité à ceux qui savent.","Examiner chaque point de vue prend du temps, et il arrive qu’il faille agir avant d’avoir fini.","faut-il-tout-pardonner","Pourquoi elle tenait au pardon"],
weil:["Simone Weil","Vous voulez connaître les choses de près avant d’en parler, et vous savez écouter. Simone Weil a laissé un temps l’enseignement pour travailler en usine, et elle voyait dans l’attention l’une des formes les plus rares de la générosité.","nietzsche","Il vous dirait que la pitié vous épuise, et que vous feriez mieux de garder vos forces.","On ne peut pas porter la peine de tout le monde, et il faut parfois penser aussi à dormir et à manger.","le-travail-rend-il-heureux","Ce que l’usine lui a appris"]
};
// position de chaque trait, de -1 à 1, adoucie quand peu de réponses comptent
const traits=rep=>TRAITS.map(([a,b])=>{let x=0,y=0;rep.forEach((r,i)=>{const t=TEST[i][1][r][3];x+=t.includes(a);y+=t.includes(b)});return(y-x)/(x+y+2)});
// à égalité, un tirage qui dépend des réponses, toujours le même pour les mêmes réponses, afin de n'avantager personne
const compter=rep=>{const s={};for(const k in PHILO)s[k]=0;rep.forEach((r,i)=>{const[,a,b]=TEST[i][1][r];s[a]+=3;s[b]+=1});const g=rep.reduce((x,r)=>(x*31+r+1)>>>0,7),K=Object.keys(s),tir=k=>Math.imul(g^(K.indexOf(k)+1)*2654435761,1597334677)>>>8;return K.sort((a,b)=>s[b]-s[a]||tir(a)-tir(b)).map(k=>[k,s[k]])};
if(typeof module!=="undefined")module.exports={TEST,PHILO,TRAITS,compter,traits};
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
 const c=compter(rep),[k,s]=c[0],[n,t,adv,mot,risque,page,lien]=PHILO[k],[[k2,s2],[k3]]=c.slice(1).filter(x=>x[0]!==adv),lire=page.includes(".html")?page:page+".html";
 boite.innerHTML=`<p class="etape">Votre résultat</p><div class="gagne">${dessin(k)}<div><h2 tabindex="-1">Vous vous entendriez bien avec ${n}</h2></div></div><p>${NB(t)}</p><p><b>Le risque.</b> ${NB(risque)}</p><h3>Votre manière de penser</h3><ul class="axes">${traits(rep).map((v,i)=>{const[, ,g,d]=TRAITS[i],p=Math.round(50+v*50),dit=Math.abs(v)<.12?"Vous êtes au milieu":"Vous penchez vers « "+(v<0?g:d)+" »";return`<li><span>${g}</span><span>${d}</span><i aria-hidden="true"><b style="left:${Math.max(4,Math.min(96,p))}%"></b></i><em>${NB(dit)}</em></li>`}).join("")}</ul><h3>Autour de la table</h3><div class="voisins"><div>${dessin(k2)}<p><b>${s===s2?"À égalité, ou presque, avec":"Vous n’êtes pas loin non plus de"} ${PHILO[k2][0]}</b><a href="${k2}.html">Lire son portrait</a></p></div><div>${dessin(k3)}<p><b>Et vous auriez encore des choses à dire à ${PHILO[k3][0]}</b><a href="${k3}.html">Lire son portrait</a></p></div><div>${dessin(adv)}<p><b>La discussion serait plus animée avec ${PHILO[adv][0]}</b>${NB(mot)}</p></div></div><div class="choix"><button type="button" data-partager>Partager mon résultat</button><a class="btn" href="${k}.html">Lire le portrait ${de(n)}</a><a class="btn" href="${lire}">${lien}</a><button type="button" class="leger" data-encore>Recommencer</button></div>`;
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
