export const commands = [
  'help','whoami','neofetch','skills','experience','education','certifications',
  'projects','ls','cd chronoair','cd resource','cd jogo','resume','github',
  'linkedin','email','contact','theme','lang pt','lang en','flux','flux wave','flux nap','flux coffee','achievements','coffee','history','clear','exit','sudo deploy',
];

export function complete(value:string) {
  const prefix=value.trimStart().toLowerCase();
  return prefix ? commands.filter(c=>c.startsWith(prefix)) : [];
}

// Never persist input or send command history to analytics.
export class CommandHistory {
  private entries:string[]=[];
  private cursor=0;
  private draft='';
  add(command:string) {
    if(command!==this.entries.at(-1)) this.entries.push(command);
    if(this.entries.length>50)this.entries.shift();
    this.cursor=this.entries.length;
    this.draft='';
  }
  move(direction:-1|1,current:string) {
    if(this.cursor===this.entries.length)this.draft=current;
    this.cursor=Math.max(0,Math.min(this.entries.length,this.cursor+direction));
    return this.entries[this.cursor]??this.draft;
  }
  list(){return this.entries.map((s,i)=>`${i+1}  ${s}`).join('\n')}
}
