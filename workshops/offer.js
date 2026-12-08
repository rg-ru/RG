// Progressive enhancement: the example stays readable without JavaScript.
(() => {
  const group=document.querySelector('[data-flow-tabs]');
  if(group){
    const buttons=[...group.querySelectorAll('[data-flow]')];
    const panels=buttons.map(b=>document.getElementById(b.getAttribute('aria-controls')));
    group.setAttribute('role','tablist');
    buttons.forEach(b=>b.setAttribute('role','tab'));
    panels.forEach(p=>p.setAttribute('role','tabpanel'));
    function select(index,animate=true){
      buttons.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===index));b.tabIndex=i===index?0:-1;panels[i].hidden=i!==index;panels[i].tabIndex=0;});
      if(animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)panels[index].animate([{opacity:.25,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,easing:'ease-out'});
    }
    buttons.forEach((b,i)=>{
      b.addEventListener('click',()=>select(i));
      b.addEventListener('keydown',e=>{
        const keys=['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home','End'];if(!keys.includes(e.key))return;e.preventDefault();
        const index=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1)+buttons.length)%buttons.length;
        select(index);buttons[index].focus();
      });
    });
    select(0,false);
  }
  const copy=document.querySelector('[data-copy-routine]');
  copy?.addEventListener('click',async()=>{
    const template=document.getElementById('routine-template'),status=document.querySelector('[data-routine-status]');
    try{await navigator.clipboard.writeText(template.value);status.textContent='Vorlage kopiert. Für euren Betrieb ausfüllen.';}
    catch{template.focus({preventScroll:true});template.select();status.textContent='Vorlage markiert. Nutzt Kopieren oder ⌘C / Strg+C.';}
  });
})();
