/** Educational local simulation. No commands, emails or signals leave the browser. */
export type CommandStage = 'queued' | 'processing' | 'mqtt' | 'esp32' | 'completed';
export type ChronoAction = 'on' | 'off' | 'temperature';

export interface ChronoCommand {
  readonly id: string;
  readonly label: string;
  readonly device: string;
  readonly action: ChronoAction;
  readonly temperature?: number;
  readonly stage: CommandStage;
  /** A simulation step, not a timestamp measured from the real project. */
  readonly submittedAtStep: number;
}

export interface ChronoLogEntry {
  readonly id: string;
  readonly stage: CommandStage;
  readonly message: string;
}

export interface IRDiagnostic {
  readonly filterEnabled: boolean;
  readonly samples: readonly number[];
  readonly status: 'noisy' | 'filtered';
  readonly description: string;
}

export interface ChronoState {
  readonly isSimulation: true;
  readonly queuedCommands: readonly ChronoCommand[];
  readonly activeCommand: ChronoCommand | null;
  readonly completedCommands: readonly ChronoCommand[];
  readonly events: readonly ChronoLogEntry[];
  readonly irDiagnostic: IRDiagnostic;
  readonly nextId: number;
  readonly step: number;
}

export type ChronoEvent =
  | { readonly type: 'enqueue-batch' }
  | { readonly type: 'advance' }
  | { readonly type: 'toggle-filter' }
  | { readonly type: 'reset' };

/** Pseudodata: illustrative amplitudes, neither captures nor electrical measurements. */
const NOISY_SAMPLES = [0.08, 0.2, 0.96, 0.7, 0.14, 0.9, 0.22, 0.06, 0.8, 0.96, 0.16, 0.7];
const FILTERED_SAMPLES = [0.05, 0.05, 0.9, 0.9, 0.05, 0.05, 0.9, 0.9, 0.05, 0.05, 0.9, 0.9];

function diagnostic(filterEnabled: boolean): IRDiagnostic {
  return {
    filterEnabled,
    samples: [...(filterEnabled ? FILTERED_SAMPLES : NOISY_SAMPLES)],
    status: filterEnabled ? 'filtered' : 'noisy',
    description: filterEnabled
      ? 'Série fictícia mais estável: ilustra a investigação de filtragem no circuito. Não é uma medição real.'
      : 'Série fictícia com ruído: ilustra a dificuldade durante a captura do infravermelho. Não é uma medição real.',
  };
}

export function createChronoState(): ChronoState {
  return {
    isSimulation: true,
    queuedCommands: [],
    activeCommand: null,
    completedCommands: [],
    events: [],
    irDiagnostic: diagnostic(false),
    nextId: 1,
    step: 0,
  };
}

function appendLog(state: ChronoState, entry: ChronoLogEntry): readonly ChronoLogEntry[] {
  return [...state.events, entry].slice(-64);
}

/**
 * One active command is an explanatory choice of this demo, not a claim about
 * RabbitMQ's global ordering, concurrency guarantees or exactly-once delivery.
 */
export function dispatchChrono(state: ChronoState, event: ChronoEvent): ChronoState {
  switch (event.type) {
    case 'reset':
      return createChronoState();
    case 'toggle-filter':
      return { ...state, irDiagnostic: diagnostic(!state.irDiagnostic.filterEnabled) };
    case 'enqueue-batch': {
      const templates = [
        { label: 'Ligar sala 01', device: 'Sala 01', action: 'on' as const },
        { label: 'Ajustar laboratório para 22 °C', device: 'Laboratório', action: 'temperature' as const, temperature: 22 },
        { label: 'Desligar sala 02', device: 'Sala 02', action: 'off' as const },
      ];
      const commands = templates.map((template, index): ChronoCommand => ({
        ...template,
        id: `sim-${String(state.nextId + index).padStart(3, '0')}`,
        stage: 'queued',
        submittedAtStep: state.step,
      }));
      return {
        ...state,
        queuedCommands: [...state.queuedCommands, ...commands],
        nextId: state.nextId + commands.length,
        events: appendLog(state, {
          id: `batch-${state.nextId}`,
          stage: 'queued',
          message: 'Três solicitações fictícias chegaram juntas e aguardam processamento na fila RabbitMQ.',
        }),
      };
    }
    case 'advance': {
      const step = state.step + 1;
      if (!state.activeCommand) {
        const [command, ...rest] = state.queuedCommands;
        if (!command) return state;
        return {
          ...state,
          step,
          queuedCommands: rest,
          activeCommand: { ...command, stage: 'processing' },
          events: appendLog(state, {
            id: `${command.id}-processing`,
            stage: 'processing',
            message: `${command.label}: tarefa retirada da fila para processamento pelo backend.`,
          }),
        };
      }
      const command = state.activeCommand;
      const next = {
        processing: 'mqtt',
        mqtt: 'esp32',
        esp32: 'completed',
      } as const;
      // Defensive guard for deserialized/invalid states; never invent a transition.
      if (!(command.stage in next)) return state;
      const stage = next[command.stage as keyof typeof next];
      const advanced: ChronoCommand = { ...command, stage };
      const messages = {
        mqtt: 'publicação MQTT representada no broker HiveMQ',
        esp32: 'recepção no ESP32 e preparação do comando infravermelho representadas',
        completed: 'emissão IR representada; não há confirmação de um aparelho real',
      };
      return {
        ...state,
        step,
        activeCommand: stage === 'completed' ? null : advanced,
        completedCommands: stage === 'completed' ? [...state.completedCommands, advanced] : state.completedCommands,
        events: appendLog(state, {
          id: `${command.id}-${stage}`,
          stage,
          message: `${command.label}: ${messages[stage]}.`,
        }),
      };
    }
    default:
      return state;
  }
}
