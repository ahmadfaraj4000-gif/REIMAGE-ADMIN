export function pageNavigation(label,page,hasNext,change){
  const nav=document.createElement('nav');
  nav.className='project-pager';
  nav.setAttribute('aria-label',label);
  nav.hidden=page===0 && !hasNext;
  const button=(caption,destination,disabled)=>{
    const control=document.createElement('button');
    control.type='button';control.className='btn btn-light';control.textContent=caption;control.disabled=disabled;
    control.onclick=()=>change(destination);return control;
  };
  const position=document.createElement('span');
  position.textContent='Page '+(page+1);
  nav.append(button('Previous',page-1,page===0),position,button('Next',page+1,!hasNext));
  return nav;
}
