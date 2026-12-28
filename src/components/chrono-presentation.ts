import type { ChronoCommand, ChronoState } from '../lib/chrono';

type Language = 'pt' | 'en';

export function waveformPoints(samples: readonly number[]): string {
  if (!samples.length) return '';
  const width = 240;
  const step = width / Math.max(samples.length, 1);
  return [...samples, samples[0]].map((sample, index) => {
    const y = 82 - sample * 72;
    return index === 0 ? `0,${y}` : `${index * step},${82 - samples[index - 1] * 72} ${index * step},${y}`;
  }).join(' ');
}

function commandName(command: ChronoCommand, lang: Language): string {
  if (lang === 'pt') return command.label;
  const device = command.device.startsWith('Sala') ? command.device.replace('Sala', 'Room') : 'Lab';
  if (command.action === 'temperature') return `Set ${device} to ${command.temperature} °C`;
  return `Turn ${device} ${command.action}`;
}

export function describeChrono(state: ChronoState, lang: Language): string {
  const pt = lang === 'pt';
  const active = state.activeCommand;
  if (active) {
    const messages = pt
      ? { queued: 'aguarda na fila.', processing: 'em processamento no backend.', mqtt: 'publicado no HiveMQ via MQTT.', esp32: 'recebido no ESP32. O comando IR está pronto.', completed: 'emissão IR simulada.' }
      : { queued: 'is waiting in the queue.', processing: 'is being processed by the backend.', mqtt: 'was published to HiveMQ over MQTT.', esp32: 'reached the ESP32. The IR command is ready.', completed: 'simulated IR transmission completed.' };
    return `${commandName(active, lang)}: ${messages[active.stage]}`;
  }
  if (state.queuedCommands.length) {
    const next = commandName(state.queuedCommands[0], lang);
    return pt ? `Próximo comando: ${next}.` : `Next command: ${next}.`;
  }
  if (state.completedCommands.length) {
    return pt ? 'A fila foi esvaziada. Todas as emissões IR foram simuladas.' : 'The queue is empty. All IR transmissions were simulated.';
  }
  return pt ? 'Envie três comandos para iniciar o experimento.' : 'Send three commands to start the experiment.';
}
