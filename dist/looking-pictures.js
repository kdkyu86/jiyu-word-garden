'use strict';
const LookingPictures={
 render(w,extra=''){
  const key=String(w.animation).replace(/[^a-z-]/g,'');
  const reduced=typeof window.matchMedia==='function'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return '<button type="button" class="looking-picture '+(reduced?'is-finished':'is-playing')+' '+esc(extra)+'" data-a="replaypicture" data-motion="'+(reduced?'finished':'playing')+'" data-word="'+esc(w.word)+'" aria-label="'+esc((reduced?'Play':'Pause')+' moving picture: '+w.word)+'">'+
   '<span class="looking-frames look-'+key+'" role="img" aria-label="'+esc(w.imageAlt||w.meaning)+'" style="background-image:url(looking/'+key+'.webp)"></span>'+
   '<span class="picture-control">'+(reduced?'Tap to play':'Tap to pause')+'</span></button>';
 },
 toggle(button){
  const frames=button.querySelector('.looking-frames');
  if(button.dataset.motion==='playing'){
   button.classList.add('is-paused');button.dataset.motion='paused';
   button.querySelector('.picture-control').textContent='Tap to continue';
   button.setAttribute('aria-label','Continue moving picture: '+button.dataset.word);
  }else{
   if(button.dataset.motion==='finished'){
    button.classList.remove('is-playing','is-finished');void frames.offsetWidth;
    button.classList.add('is-playing','user-playing');
   }
   button.classList.remove('is-paused');button.dataset.motion='playing';
   button.querySelector('.picture-control').textContent='Tap to pause';
   button.setAttribute('aria-label','Pause moving picture: '+button.dataset.word);
  }
 }
};
document.addEventListener('animationend',e=>{
 if(!e.target.classList.contains('looking-frames'))return;
 const button=e.target.closest('.looking-picture');if(!button)return;
 button.dataset.motion='finished';button.classList.add('is-finished');
 button.querySelector('.picture-control').textContent='Tap to replay';
 button.setAttribute('aria-label','Replay moving picture: '+button.dataset.word);
});
function lookingSetsHTML(sets,current){
 const cards=sets.map((set,i)=>({set,i})).filter(({set})=>set.topic);
 return '<section class="looking-collection"><div class="sectionhead"><div><span class="eyebrow">A NEW PICTURE ADVENTURE</span><h2>So many ways to look!</h2></div><span class="tag">3 little sets · 30 cards</span></div><p class="muted">Watch the main picture move. Discover each meaning in English.</p><div class="setgrid">'+cards.map(({set,i})=>'<section class="setcard looking-set"><span class="eyebrow">'+esc(set.section)+'</span><h3>'+esc(set.title)+'</h3><p>'+esc(set.subtitle)+'</p><p class="muted">'+set.ids.length+' cards · moving pictures</p>'+btn((current?.key===set.key||state.pausedSessions[set.key]?'Continue ':'Play ')+set.label,'playset','primary','data-set="'+i+'"')+'</section>').join('')+'</div></section>';
}
