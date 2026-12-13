const statusText=document.querySelector('#result')
const saving=document.querySelector('#saving')
try{
 saving.checked=localStorage.getItem('stack-disabled')!=='1'
 saving.onchange=()=>{
  try{
   if(saving.checked)localStorage.removeItem('stack-disabled')
   else localStorage.setItem('stack-disabled','1')
   statusText.textContent='Preference saved. Reload other open course tabs.'
  }catch{saving.checked=!saving.checked;statusText.textContent='Your browser blocked this change.'}
 }
 document.querySelector('#clear').onclick=()=>{
  if(!confirm('Remove the current learner’s progress, notes, bookmarks, projects and theme on this device? Other profiles and backups stay intact.'))return
  try{forgetCourse(localStorage);statusText.textContent='Cleared. Reload other open course tabs before continuing.'}
  catch{statusText.textContent='The browser blocked removal. Check browser site settings.'}
 }
}catch{saving.disabled=true;document.querySelector('#clear').disabled=true;statusText.textContent='This browser blocks local storage.'}
