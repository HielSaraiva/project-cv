import chronoair from './chronoair';
import resource from './resource';
import jogo from './jogo';
export const projects = {chronoair, resource, jogo};
export type Project = keyof typeof projects;
export const order = Object.keys(projects) as Project[];
