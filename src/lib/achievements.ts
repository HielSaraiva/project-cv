export const awards = {
  capacitor:['Engenheiro curioso','Curious engineer'],
  filter:['Sinal perfeito','Perfect signal'],
  terminal:['Desenvolvedor','Developer'],
  flux:['Amigo do Flux','Flux’s friend'],
  game:['Player One','Player One'],
  coffee:['Pausa para o café','Coffee break'],
  nap:['Modo de espera','Standby mode'],
  star:['Chuva de estrelas','Star shower'],
  receiver:['Olhar de bancada','Bench detective'],
  explore:['Explorador','Explorer'],
} as const;

type Award = keyof typeof awards;
const clues:Record<Award,[string,string]>={
  capacitor:['Encontre o capacitor azul na abertura.','Find the blue capacitor in the opening scene.'],
  filter:['Ative o filtro IR na bancada do ChronoAir.','Turn on the IR filter in the ChronoAir lab.'],
  terminal:['Abra o terminal do portfólio.','Open the portfolio terminal.'],
  flux:['Cumprimente o Flux no rodapé.','Say hello to Flux in the footer.'],
  game:['Experimente os disparos no estudo do jogo.','Try firing in the game lab.'],
  coffee:['Ofereça um café ao Flux pelo terminal.','Offer Flux a coffee in the terminal.'],
  nap:['Até robôs precisam de uma soneca. Tente “flux nap”.','Even robots need a rest. Try “flux nap”.'],
  star:['Toque três vezes no Flux da bancada.','Tap the workbench robot three times.'],
  receiver:['Encontre o receptor IR na placa do ChronoAir.','Find the IR receiver on the ChronoAir board.'],
  explore:['Visite os seis capítulos da história.','Visit all six chapters of the story.'],
};
const prefix='project-cv:awards:';
const memory=new Set<string>();

function marked(key:string){
  try {return memory.has(key)||localStorage.getItem(prefix+key)==='1'}
  catch {return memory.has(key)}
}
function mark(key:string){
  memory.add(key);
  try {localStorage.setItem(prefix+key,'1')} catch { /* Private browsing may block storage. */ }
}
export function collection(pt:boolean){
  return (Object.keys(awards) as Award[]).map(id=>({
    id, title:awards[id][pt?0:1], description:clues[id][pt?0:1], unlocked:marked(id),
  }));
}
export function unlock(id:Award){
  if(marked(id))return;
  mark(id);
  document.dispatchEvent(new CustomEvent('award-earned',{detail:id}));
}
export function visit(id:string,chapters:string[]){
  if(!chapters.includes(id)||marked('explore'))return;
  const key='chapter-'+id;
  if(!marked(key))mark(key);
  if(chapters.every(name=>marked('chapter-'+name)))unlock('explore');
}

// A tour is separate from the ten collectible achievements.
export function visitProject(path:string){
  const projects=['chronoair','resource','jogo'];
  const id=path.match(/^\/(?:pt|en)\/projetos\/([^/]+)\/?$/)?.[1];
  if(!id||!projects.includes(id)||marked('tour'))return false;
  mark('study-'+id);
  if(!projects.every(name=>marked('study-'+name)))return false;
  mark('tour');
  return true;
}
