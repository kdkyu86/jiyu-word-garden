'use strict';
// Three topic decks. Examples are original practice sentences, not book quotations.
const LOOK_COLLECTIONS = {
 look1:{title:'Ways to look',subtitle:'Basics, quick looks & feelings',section:'Sections 1–3'},
 look2:{title:'Look closely',subtitle:'Search, study & discover',section:'Section 4'},
 look3:{title:'From our reading',subtitle:'Picture phrases & familiar words',section:'Section 5'}
};
const LOOK_ENTRIES = [
 // word, easy English meaning, practice sentence, picture key, sentence check, answer form
 ['see','to have something come into your view','I can see a rabbit beside the flowers.','see','My eyes are open, so I can ___ the rabbit.','see'],
 ['look at','to turn your eyes toward someone or something','Look at the red flower beside you.','look-at','Turn your eyes toward the flower. ___ it.','Look at'],
 ['watch','to look at something for a while as it moves or changes','We watch the rabbit hop across the grass.','watch','We ___ the rabbit for a whole minute as it hops.','watch'],
 ['glance','to take a very quick look at something','I glance at the clock, then go back to my book.','glance','I take one very quick look at the clock. I ___ at it.','glance'],
 ['peek','to take a small, quick look, often while hiding','I peek around the door so no one sees me.','peek','I hide behind the door and take a little look. I ___ around it.','peek'],
 ['peep','to take a small, quick look through a hole or from a hiding place','I peep through a little hole in the fence.','peep','I take a little secret look through a hole. I ___ through it.','peep'],
 ['peer','to look carefully because something is hard to see','I peer into the dark box to see what is inside.','peer','It is too dark to see easily. I lean closer and ___ into the box.','peer'],
 ['squint','to partly close your eyes because light is bright or something is hard to see','I squint in the bright sunlight.','squint','The sunlight is very bright, so I ___ to see.','squint'],
 ['stare','to keep looking at something for a long time without looking away','I stare at the strange toy for a long time.','stare','I keep my eyes fixed on the toy and do not look away. I ___ at it.','stare'],
 ['gaze','to look at something for a long time in a calm or dreamy way','I gaze at the stars and dream about space.','gaze','I look up calmly and dreamily at the stars. I ___ at them.','gaze'],
 ['glare','to look at someone with angry eyes','I glare at the person who broke my toy.','glare','I am angry, and my eyes show it. I ___ at him.','glare'],
 ['gawk','to look at something with wide eyes, often with your mouth open in surprise','I gawk at the enormous toy robot.','gawk','The amazing robot makes my eyes wide and my jaw drop. I ___ at it.','gawk'],
 ['eye','to look at something with interest or doubt','I eye the sandwich because it looks delicious.','eye','I look at the sandwich with interest. I ___ it.','eye'],
 ['scan','to move your eyes over an area to find something','I scan the crowd to find Mom.','scan','I move my eyes across the crowd to find Mom. I ___ the crowd.','scan'],
 ['examine','to look at something closely to learn more about it','I examine the broken wheel on my toy car.','examine','I turn the toy in my hands to learn more about its broken wheel. I ___ it.','examine'],
 ['inspect','to check something carefully for problems','I inspect my bike to make sure it is safe to ride.','inspect','I carefully check the bike for problems before riding. I ___ it.','inspect'],
 ['observe','to watch carefully to learn what happens','I observe the ants as they carry food.','observe','I quietly watch the ants to learn what they do. I ___ them.','observe'],
 ['spot','to find someone or something with your eyes','I spot my red hat among the blue hats.','spot','I find the red hat among all the blue ones. I ___ it.','spot'],
 ['notice','to become aware of something you had not seen or thought about before','I notice a small hole in my sleeve.','notice','I suddenly become aware of a hole in my sleeve. I ___ it.','notice'],
 ['glimpse','to see something for only a moment, often only part of it','I glimpse a fox between the trees before it disappears.','glimpse','The fox is visible for only a moment. I ___ it between the trees.','glimpse'],
 ['peek up','to take a small, quick look upward','I take a tiny peek up from behind the curtain.','peek-up','I take a tiny ___ at the tall person above me.','peek up'],
 ['squint','to partly close your eyes to see better','Bean squinted at her.','squint','The tiny letters are hard to see, so I ___ at them.','squint'],
 ['stare','to keep looking for a long time without looking away','Bean stared for a long time.','stare','She looks for a long time without looking away. She begins to ___.','stare'],
 ['glare','to look at someone with angry eyes','She glared at them.','glare','She was angry and gave them an angry look. She began to ___.','glare'],
 ['look through','to look at something on the other side of glass or an opening','I look through the window at a bird outside.','look-through','I can see the bird on the other side of the glass. I ___ the window.','look through'],
 ['flip through','to turn pages quickly while looking at a book','I flip through the book to see its pictures.','flip-through','I turn the pages quickly to see the pictures. I ___ the book.','flip through'],
 ['slit your eyes','to make your eyes into narrow openings','You can slit your eyes and smile playfully.','slit-your-eyes','Make your eyes into narrow openings. ___ and smile.','Slit your eyes'],
 ['spies','people who secretly watch others to find out things','The spies hide behind a bush with their binoculars.','spies','People who secretly watch to find things out are ___.','spies'],
 ['spy on','to secretly watch someone to find out what they are doing','In our pretend game, I spy on the other team.','spy-on','In the game, I secretly watch the other team. I ___ them.','spy on'],
 ['look + adjective','to seem a certain way, shown by your face or appearance','Ivy looked disappointed when her ice cream fell.','look-adjective','In “Ivy looked disappointed,” looked means ___.','seemed']
];
const WORDS_LOOKING=LOOK_ENTRIES.map((a,i)=>{
 const group=i<13?'look1':i<20?'look2':'look3',offset=group==='look1'?0:group==='look2'?13:20;
 return {id:group+'-'+(i-offset),collection:group,book:'Ways of seeing · '+LOOK_COLLECTIONS[group].title,
 word:a[0],meaning:a[1],example:a[2],animation:a[3],imageAlt:a[1],
 check:{prompt:a[4],form:a[5]},source:'Practice sentence',
 note:'Topic practice from our looking-word guide. Pictures show the main meaning; context can change the feeling.',addedAt:'2026-11-26T00:00:00.000Z'};
});
// Reuse the same moving main illustration for familiar cards in the original reading lists.
const LOOK_ANIMATIONS=new Map(WORDS_LOOKING.map(w=>[w.word,w.animation]));
WORDS.forEach(w=>{if(LOOK_ANIMATIONS.has(w.word))w.animation=LOOK_ANIMATIONS.get(w.word);});
WORDS.push(...WORDS_LOOKING);
