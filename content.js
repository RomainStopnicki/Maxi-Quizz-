/* Tout le conducteur est ici. Modifier sans toucher au moteur. Les champs null sont à décider. */
window.MAXI = {
  title: 'Le Maxi Quizz',
  teams: [
    {id:'blue',name:'Les Bleus',color:'#397fff',members:[]},
    {id:'white',name:'Les Blancs',color:'#f9f4e7',members:[]},
    {id:'red',name:'Les Rouges',color:'#ff385a',members:[]},
    {id:'green',name:'Les Verts',color:'#36d78b',members:[]}
  ],
  modules: [
    {id:'geo',name:'Géographie',title:'On part où ?',color:'#ffcf52',icon:'globe',count:3,notes:'Certains ont fait le tour du monde. D’autres ont un abonnement Google Maps. Voyons ce que ça donne.'},
    {id:'pop',name:'Pop Culture',title:'Vous avez la réf ?',color:'#ff80c6',icon:'pop',media:{src:'https://media1.tenor.com/m/b_UWxaejm5kAAAAd/captain-america-i-understood-that-reference.gif',localSrc:'private/captain-america-reference.gif',alt:'Captain America — I understood that reference',source:'https://tenor.com/view/captain-america-i-understood-that-reference-chris-evans-the-avengers-gif-9964680'},count:null,notes:'À l’oral : introduire la manche sans dévoiler les questions.'},
    {id:'science',name:'Science',title:'C’est pas sorcier.',color:'#86e9ea',icon:'science',count:null,notes:'Introduire le module.'},
    {id:'business',name:'Business Plan',title:'On a un deal ?',color:'#ffb571',icon:'business',count:null,notes:'Présenter le business plan. Mécanique à définir.'},
    {id:'secret',name:'Surprises',title:'La production a ses secrets.',color:'#d6a4ff',icon:'secret',count:null,notes:'Modules surprises à construire.'}
  ],
  rules: [
    {title:'Quatre équipes.',text:'Un seul titre à décrocher.'},
    {title:'On joue ensemble.',text:'Une réponse par équipe, sauf annonce contraire.'},
    {title:'Chaque point compte.',text:'Le barème sera annoncé au fil du jeu.'}
  ],
  sms: {question:null,choices:[null,null,null],number:null,prize:null},
  slides: [
    {id:'intro',type:'intro',label:'Générique',notes:'Bonsoir à tous, bonsoir à toutes ! Quel plaisir de vous retrouver ce soir pour ce grand, ce très grand rendez-vous… Bienvenue au Maxi Quizz ! Laisser la musique et les applaudissements retomber.'},
    {id:'onepager',type:'onepager',label:'Le one-pager',notes:'Vous pensiez venir passer une petite soirée de Noël entre amis ? Il y a eu visiblement un malentendu. Ce soir, quatre équipes vont s’affronter. Et je peux déjà vous dire que nous n’avons pas fait les choses à moitié.'},
    {id:'agenda',type:'agenda',label:'Au programme',notes:'Il y aura des destinations lointaines, de la culture, de la science, des opportunités d’investissement plus ou moins douteuses… Et puis quelques surprises. Charlotte m’a formellement interdit de vous en dire davantage.'},
    {id:'context',type:'context',label:'Contexte & objectif',notes:'Avec Charlotte, on s’est posé une question assez simple : qu’est-ce qui nous ferait vraiment plaisir pour Noël ? La réponse, c’était de vous avoir tous ici. Et comme on est incapables de faire les choses simplement, on a créé une émission de télévision. Notre spécialité, vous la connaissez… le Maxi Kiff.'},
    {id:'teams',type:'teams',label:'Les quatre équipes',notes:'Je vais maintenant vous présenter celles et ceux à qui nous avons confié le destin de cette soirée. Espace révèle chaque équipe.'},
    {id:'rules',type:'rules',label:'Les règles du jeu',notes:'Présenter les règles et le barème réel. Les règles affichées sont des propositions éditables.'},
    {id:'geo-intro',type:'module',module:'geo',label:'Manche 1 · Géographie'},
    {id:'geo-q1',type:'question',module:'geo',n:1,format:'qcm',label:'Géographie · Question 1',prompt:null,choices:[null,null,null,null],answer:null,notes:'Question à écrire ensemble. Le modèle permet un QCM et une révélation de réponse.'},
    {id:'geo-q2',type:'question',module:'geo',n:2,format:'visual',label:'Géographie · Question 2',prompt:null,image:null,answer:null,notes:'Question visuelle à écrire ensemble. Ajouter une image locale dans assets/.'},
    {id:'ad-1',type:'ad',ad:1,label:'PUB 1 · Le lancement',notes:'Romain : On se retrouve dans quelques instants. Mais tout de suite, Charlotte, je crois que vous avez quelque chose à nous annoncer… Charlotte : Et si vous, vous changiez de vie ? Ce soir, tentez vous aussi de remporter notre incroyable cadeau. Pour participer, rien de plus simple…'},
    {id:'geo-q3',type:'question',module:'geo',n:3,format:'estimate',label:'Géographie · Question 3',prompt:null,unit:null,answer:null,notes:'Estimation au plus proche. Sujet et unité à définir.'},
    {id:'pop-intro',type:'module',module:'pop',label:'Manche 2 · Pop Culture'},
    {id:'pop-q1',type:'question',module:'pop',n:1,format:'open',label:'Pop Culture · À construire',prompt:null,answer:null},
    {id:'science-intro',type:'module',module:'science',label:'Manche 3 · Science'},
    {id:'science-q1',type:'question',module:'science',n:1,format:'open',label:'Science · À construire',prompt:null,answer:null},
    {id:'business-intro',type:'module',module:'business',label:'Manche 4 · Business Plan'},
    {id:'business-q1',type:'question',module:'business',n:1,format:'open',label:'Business Plan · À construire',prompt:null,answer:null},
    {id:'ad-2',type:'ad',ad:2,label:'PUB 2 · Le rappel',notes:'Charlotte : Vous n’avez toujours pas joué ? Il est encore temps de prendre votre destin en main. Rappeler les trois choix avec un sérieux publicitaire absolu.'},
    {id:'business-retour',type:'question',module:'business',n:2,format:'open',label:'Business Plan · Reprise',prompt:null,answer:null},
    {id:'secret-intro',type:'module',module:'secret',label:'Les surprises'},
    {id:'secret-q1',type:'question',module:'secret',n:1,format:'open',label:'Surprise · À construire',prompt:null,answer:null},
    {id:'ad-3',type:'ad',ad:3,label:'PUB 3 · Dernière chance',notes:'Charlotte : Il ne vous reste que quelques instants pour changer de vie. Après, il faudra attendre la prochaine édition. Clôturer les participations.'},
    {id:'sms-winner',type:'smsWinner',label:'Le gagnant du jeu SMS',notes:'Annoncer le gagnant du SMS et remettre le lot. Ce n’est pas le final du Maxi Quizz.'},
    {id:'final',type:'final',label:'La grande finale · Les scores',notes:'Mesdames et messieurs, nous y sommes. Tout au long de la soirée, vous avez donné le meilleur de vous-mêmes. Enfin, pour certains d’entre vous. Charlotte, est-ce que nous avons les résultats ? Espace révèle les scores du dernier au premier. En cas d’égalité, les équipes partagent leur rang.'}
  ]
};
