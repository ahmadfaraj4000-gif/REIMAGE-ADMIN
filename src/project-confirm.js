import {element} from './project-tracker.js';

export function confirmProjectAction(title,message,action,destructive=false){
 return new Promise(resolve=>{
   const dialog=element('dialog',null,'project-confirm');
   dialog.setAttribute('aria-labelledby','project-confirm-heading');
   const heading=element('h2',title);heading.id='project-confirm-heading';
   const buttons=element('div',null,'maintenance-actions'),cancel=element('button','Cancel','btn btn-light');
   const confirm=element('button',action,destructive?'btn project-delete':'btn btn-primary');
   cancel.onclick=()=>dialog.close();confirm.onclick=()=>dialog.close('confirmed');
   buttons.append(cancel,confirm);dialog.append(heading,element('p',message),buttons);
   dialog.addEventListener('close',()=>{dialog.remove();resolve(dialog.returnValue==='confirmed');},{once:true});
   document.body.append(dialog);dialog.showModal();cancel.focus();
 });
}
