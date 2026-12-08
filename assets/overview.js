(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const animations = new Set();
  const reveal = element => {
    if (reduced.matches || !element.animate || element.contains(document.activeElement)) return;
    const animation = element.animate([{opacity:.12, transform:'translateY(28px)'},{opacity:1,transform:'translateY(0)'}], {duration:700,easing:'cubic-bezier(.22,1,.36,1)'});
    animations.add(animation);
    animation.finished.then(()=>animations.delete(animation),()=>animations.delete(animation));
  };
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      reveal(entry.target);
      observer.unobserve(entry.target);
    }), {threshold:0,rootMargin:'0px 0px -24px 0px'});
    document.querySelectorAll('[data-reveal]').forEach(element=>observer.observe(element));
  }
  document.addEventListener('focusin',event=>animations.forEach(animation=>{
    if(animation.effect?.target?.contains(event.target)) animation.cancel();
  }));
  reduced.addEventListener('change',()=>{if(reduced.matches)animations.forEach(animation=>animation.cancel());updateProgress();});
  let frame=0;
  function updateProgress(){frame=0;const range=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--page-progress', reduced.matches?'0':String(range>0?Math.min(1,Math.max(0,scrollY/range)):0));}
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(updateProgress);};
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});schedule();
})();
