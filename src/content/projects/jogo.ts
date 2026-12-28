const base='core/src/com/mygdx/game/';
const eye=base+'entities/Eye.java';
export default {
  name:'Java × libGDX', image:'jogo-gameplay-poster', revision:'b2e14a76157f6c69e511da77eca93a00178a5ac2',
  lead:['O que acontece quando a nave muda de direção depois do disparo?', 'What happens when the ship turns after a shot?'],
  intro:['A cada quadro, o projétil do inimigo Eye muda de direção para perseguir a nave. Explore a diferença entre fixar a direção inicial e recalcular a trajetória enquanto o alvo se move.','Each frame, the projectile fired by Eye turns toward the ship. Compare a fixed initial heading with a trajectory that adjusts as the target moves.'],
  role:['Eu queria que desviar de um disparo exigisse mais do que sair da linha de tiro. Por isso, desenvolvi a lógica de perseguição e trabalhei nas colisões, na animação da nave, na geração de inimigos e no modo para dois jogadores.','I wanted dodging a shot to take more than a single sidestep. I built the tracking logic and worked on collisions, ship animation, enemy spawning and two-player mode.'],
  paths:[eye+'#L46',eye+'#L58',eye+'#L65'],
  decisions:[
    ['De onde vem o vetor?','Where does the vector start?','Em Eye.moveBullet, Δx e Δy são as diferenças entre a nave e o sprite do inimigo. Cada eixo do projétil recebe o incremento n × Δ × tempo do quadro. Mover a nave muda o próximo incremento.', 'In Eye.moveBullet, Δx and Δy are the differences between the ship and enemy sprite. Each projectile axis advances by n × Δ × frame time. Moving the ship changes the next increment.',eye+'#L57'],
    ['Quando ocorre uma colisão?','When is there a collision?','Collision.collide testa a sobreposição de dois retângulos nos dois eixos. Encostar somente na borda não conta. A simulação simplifica o alvo para um círculo de raio 15 e permite ver o vetor de movimento.', 'Collision.collide tests two rectangles for overlap on both axes. Touching edges alone does not count. The simulation uses a simplified target circle of radius 15 and shows the motion vector.',base+'entities/Collision.java'],
    ['Dois jogadores','Two players','A tela multiplayer reúne a atualização das duas naves e o desenho da cena. Compare a organização da partida com a lógica individual de cada entidade.', 'The multiplayer screen brings together updates for both ships and scene rendering. Compare the game loop with the logic of individual entities.',base+'screens/MultiInvadersScreen.java']
  ],
  result:['Na apresentação, o professor comentou que ninguém na turma havia pensado em fazer o disparo perseguir a nave. Ele se empolgou com a mecânica e passou um bom tempo jogando, até chegar ao fim do jogo.','During our presentation, the professor said no one else in the class had thought of making a shot follow the ship. He was so taken with the mechanic that he spent quite a while playing, all the way to the end.']
};
