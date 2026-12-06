import {element} from './project-tracker.js';

export function confirmProjectAction(title,message,action,destructive=false){
 return showPortalDialog(title,message,action,destructive,true);
}
export function showPortalNotice(title,message){
 return showPortalDialog(title,message,'Close',false,false);
}
function showPortalDialog(title,message,action,destructive,cancellable){
 return new Promise(resolve=>{
   const dialog=element('dialog',null,'project-confirm');
   const id='portal-dialog-'+crypto.randomUUID();
   dialog.setAttribute('aria-labelledby',id);dialog.setAttribute('aria-describedby',id+'-body');
   const heading=element('h2',title);heading.id=id;
   const description=element('p',message);description.id=id+'-body';
   const buttons=element('div',null,'maintenance-actions'),cancel=element('button','Cancel','btn btn-light');
   const confirm=element('button',action,destructive?'btn project-delete':'btn btn-primary');
   cancel.onclick=()=>dialog.close();confirm.onclick=()=>dialog.close('confirmed');
   if(cancellable)buttons.append(cancel);
   buttons.append(confirm);dialog.append(heading,description,buttons);
   dialog.addEventListener('close',()=>{dialog.remove();resolve(dialog.returnValue==='confirmed');},{once:true});
   document.body.append(dialog);dialog.showModal();(cancellable?cancel:confirm).focus();
 });
}
