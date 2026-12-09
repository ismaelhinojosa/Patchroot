export function activateRadar(field: HTMLElement) {
  const sweep = field.querySelector<HTMLElement>('.radar-sweep')!;
  const bug = field.querySelector<HTMLElement>('.radar-bug')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let pending = 0;
  let nextContact = 0;
  function phase() {
    return Number(sweep.getAnimations()[0]?.currentTime || 0) % 4000 / 4000;
  }
  function contact() {
    if (!document.hidden && !reduced.matches && field.querySelectorAll('.patchroot-echo').length < 3) {
      const angle = phase() * 2 * Math.PI;
      const r = 17 + Math.random() * 28;
      const dot = document.createElement('i');
      dot.className = 'patchroot-echo';
      dot.style.left = (50 + r * Math.sin(angle)) + '%';
      dot.style.top = (50 - r * Math.cos(angle)) + '%';
      dot.style.width = dot.style.height = (3 + Math.random() * 3) + 'px';
      field.append(dot);
      const fade = dot.animate([{opacity: 0}, {opacity: .6 + Math.random() * .4, offset: .06}, {opacity: 0}], 1400 + Math.random() * 2200);
      fade.onfinish = () => dot.remove();
    }
    nextContact = window.setTimeout(contact, 420 + Math.random() ** 2 * 2800);
  }
  nextContact = window.setTimeout(contact, 300);
  function enter(event: PointerEvent) {
    const box = field.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - .5;
    const y = (event.clientY - box.top) / box.height - .5;
    const scale = Math.min(1, .445 / (Math.hypot(x,y) || 1));
    bug.style.left = (50 + 100*x*scale) + '%';
    bug.style.top = (50 + 100*y*scale) + '%';
    clearTimeout(pending);
    bug.getAnimations().forEach(a => a.cancel());
    bug.dataset.stage = 'waiting';
    const bearing = Math.atan2(x,-y) / (Math.PI*2);
    pending = window.setTimeout(() => {
      bug.dataset.stage = 'identified';
      const flash = bug.animate([{opacity:1},{opacity:1,offset:.55},{opacity:0}],1600);
      flash.onfinish = () => { delete bug.dataset.stage; };
    }, reduced.matches ? 100 : ((bearing-phase()+2)%1)*4000);
  }
  field.addEventListener('pointerenter', enter);

  return () => {
    field.removeEventListener('pointerenter', enter);
    window.clearTimeout(nextContact);
    window.clearTimeout(pending);
    field.querySelectorAll('.patchroot-echo').forEach(dot => dot.remove());
    bug.getAnimations().forEach(animation => animation.cancel());
    delete bug.dataset.stage;
  };
}
