/* Context actions reuse normal controls and the groups undo history. */
window.initGroupsContextMenus=function(api){
  const menu=document.createElement('div');menu.id='groupsContextMenu';menu.className='ttt-context-menu';menu.setAttribute('role','menu');menu.hidden=true;document.body.append(menu);
  let returnFocus=null;
  const editable=node=>node.closest('input,textarea,select,[contenteditable="true"]');
  function close(restore=false){menu.hidden=true;if(restore){const target=returnFocus?.isConnected&&returnFocus.getClientRects().length?returnFocus:document.querySelector('#teams .card button')||document.getElementById('chooseFlags');target?.focus();}}
  function settings(id,trigger){
    const tabs={musicPanel:'music',communityPanel:'community',...Object.fromEntries(TTT_DAILY_TOOLS.map(t=>[t.panel,t.key]))},tab=tabs[id];
    if(tab)return document.getElementById('flagChoices').tttOpenTab(tab,trigger);
    const panel=document.getElementById(id);if(panel.classList.contains('tool-collapsed'))panel.querySelector('[data-collapse]').click();
    const input=panel.querySelector('.tool-settings input:not([type=hidden]),.tool-settings select,.picker-controls select');input?.scrollIntoView({block:'nearest'});input?.focus();
  }
  function open(event){
    if(document.querySelector('dialog[open]')||editable(event.target))return;
    const tool=event.target.closest('.tool-card,.picker'),card=event.target.closest('#teams .card'),restore=event.target.closest('#restoreList [data-restore-group],#restoreList [data-restore-student]');
    const items=[];let title='';
    if(tool){
      const id=tool.id;if(!api.toolIds.includes(id))return;title=tool.querySelector('h2,.picker-head-copy strong')?.textContent||'Tool';
      items.push({label:'Tool settings',run:()=>settings(id,tool.querySelector('[data-collapse]')||tool.querySelector('button'))});
      for(const [selector,label]of [['[data-collapse]',tool.classList.contains('tool-collapsed')?'Expand tool':'Collapse tool'],['[data-big]',tool.classList.contains('tool-big')?'Return to normal size':'Enlarge tool'],['[data-pop]','Pop out tool']]){const button=tool.querySelector(selector);if(button&&!button.hidden)items.push({label,run:()=>button.click()});}
      items.push({label:'Hide tool',run:()=>{const prefs=tttToolPreferences.get();tttToolPreferences.set({disabledTools:[...new Set([...prefs.disabledTools,id])]});(document.querySelector('.tool-popup-tabs button[aria-label="Toolkit settings"]')||document.getElementById('chooseFlags'))?.focus();}});
    }else if(card){
      const index=Number(card.dataset.groupIndex),teams=api.teams(),team=teams[index];if(!team)return;title=api.groupLabel(index);
      const member=event.target.closest('.member');if(member){const position=[...card.querySelectorAll('.member')].indexOf(member);items.push({label:'Edit student name',run:()=>api.renameStudent(member.dataset.name)});items.push({label:'Mark '+api.displayName(member.dataset.name)+' absent',run:()=>api.removeStudent(index,position)});}
      const show=window.tttScoreBridge?.settings().scoreShow===true;
      items.push({label:'Rename group',run:()=>{const input=card.querySelector('.group-name-input');input.focus();input.select();}},
        {label:show?'Hide scores on groups':'Show scores on groups',checked:show,run:()=>window.tttScoreBridge?.configure({scoreShow:!show})},
        {label:'Shuffle members',disabled:team.length<2,run:()=>api.shuffle(index)},
        {label:'Distribute members to other groups',disabled:teams.length<2||!team.length,title:'Leaves this group empty. Grouping-rule conflicts will be flagged.',run:()=>api.distribute(index)},
        {label:'Move group earlier',disabled:index===0,run:()=>api.reorder(index,index-1)},
        {label:'Move group later',disabled:index===teams.length-1,run:()=>api.reorder(index,index+1)},
        {label:'Remove group',run:()=>api.remove(index)});
    }else if(restore){title='Removed';items.push({label:restore.hasAttribute('data-restore-group')?'Restore group':'Restore student',run:()=>restore.click()});}
    else return;
    event.preventDefault();close();returnFocus=event.target.closest('button,[tabindex]')||(card||tool)?.querySelector('button')||restore||document.activeElement;menu.replaceChildren();menu.setAttribute('aria-label',title+' actions');
    for(const item of items){const button=document.createElement('button');button.type='button';button.textContent=item.label;button.disabled=!!item.disabled;button.setAttribute('role',item.checked===undefined?'menuitem':'menuitemcheckbox');if(item.checked!==undefined)button.setAttribute('aria-checked',String(item.checked));if(item.title)button.title=item.title;button.onclick=()=>{close(true);item.run();};menu.append(button);}
    menu.hidden=false;menu.style.left='0px';menu.style.top='0px';const rect=menu.getBoundingClientRect(),anchor=event.target.getBoundingClientRect(),keyboard=event.type==='keydown';
    menu.style.left=Math.max(8,Math.min(keyboard?anchor.left:event.clientX,innerWidth-rect.width-8))+'px';menu.style.top=Math.max(8,Math.min(keyboard?anchor.bottom:event.clientY,innerHeight-rect.height-8))+'px';menu.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
  }
  document.addEventListener('contextmenu',open);
  document.addEventListener('keydown',event=>{if(event.key==='ContextMenu'||event.shiftKey&&event.key==='F10')open(event);});
  menu.addEventListener('keydown',event=>{const buttons=[...menu.querySelectorAll('button:not(:disabled)')],i=buttons.indexOf(document.activeElement);if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){event.preventDefault();buttons[event.key==='Home'?0:event.key==='End'?buttons.length-1:(i+(event.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length]?.focus();}else if(event.key==='Escape'){event.preventDefault();close(true);}else if(event.key==='Tab')close(true);});
  document.addEventListener('pointerdown',event=>{if(!menu.contains(event.target))close();});window.addEventListener('resize',()=>close());for(const type of ['wheel','touchmove'])document.addEventListener(type,event=>{if(!menu.contains(event.target))close();},{capture:true,passive:true});
};
