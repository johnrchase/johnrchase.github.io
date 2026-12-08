/* Rename name-keyed identities without touching group names or furniture labels. */
window.TTTStudentNames={
  rename(record,oldName,newName){
    if(!record)return record;const name=n=>n===oldName?newName:n;
    for(const key of ['items','roster','lockedStudents','priorityStudents'])if(Array.isArray(record[key]))record[key]=record[key].map(name);
    if(record.teams)record.teams=record.teams.map(team=>team.map(name));
    if(record.assignments)record.assignments=Object.fromEntries(Object.entries(record.assignments).map(([seat,n])=>[seat,name(n)]));
    if(record.absent)record.absent=record.absent.map(x=>({...x,name:name(x.name)}));
    if(record.removedGroups)record.removedGroups=record.removedGroups.map(x=>({...x,members:x.members.map(name)}));
    for(const key of ['togetherText','apartText'])if(typeof record[key]==='string')record[key]=record[key].split(/\r?\n/).map(line=>line.split(/(\s*(?:\||;|\s\+\s)\s*)/).map((token,i)=>i%2===0&&token.trim().toLocaleLowerCase()===oldName.toLocaleLowerCase()?newName:token).join('')).join('\n');
    if(record.jigsaw)this.rename(record.jigsaw,oldName,newName);
    for(const bank of Object.values(record.groupScoreSets||{}))this.rename(bank,oldName,newName);
    return record;
  }
};
