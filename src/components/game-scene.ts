import {unlock} from '../lib/achievements';
type Point = { x: number; y: number };
type HeadingMode = 'fixed' | 'guided';
type FlightPhase = 'ready' | 'running' | 'paused' | 'reached';
type Pulse = { position: Point; heading: Point; trail: Point[]; retarget: number; remaining: number };
type Direction = 'left' | 'up' | 'down' | 'right';

const width = 620;
const height = 280;
const launchInterval = 2;
const pulseSpeed = 94;
const pulseLifetime = 10;
const launchPoint = { x: 70, y: 160 };
const startShip = { x: 490, y: 82 };
const points: Record<Direction, Point> = {
  left: { x: -1, y: 0 },
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  right: { x: 1, y: 0 },
};

const words = {
  pt: {
    ready: 'Posicione a nave e inicie os disparos.',
    running: 'Um pulso a cada dois segundos. Experimente deslocar a nave.',
    paused: 'Disparos pausados. Retome ou avance um passo.',
    reached: 'A nave foi atingida. Reinicie para testar outra rota.',
    start: 'Iniciar disparos',
    pause: 'Pausar',
    resume: 'Retomar',
  },
  en: {
    ready: 'Move the ship into position and start firing.',
    running: 'A pulse fires every two seconds. Try moving the ship.',
    paused: 'Firing paused. Resume or advance one step.',
    reached: 'The ship was hit. Reset to test another path.',
    start: 'Start firing',
    pause: 'Pause',
    resume: 'Resume',
  },
};

function unitVector(source: Point, target: Point): Point {
  const dx = target.x - source.x;
  const dy = target.y - source.y;
  const distance = Math.hypot(dx, dy) || 1;
  return { x: dx / distance, y: dy / distance };
}

function movePoint(position: Point, delta: Point, amount: number): Point {
  return { x: position.x + delta.x * amount, y: position.y + delta.y * amount };
}

function intersectsShip(from: Point, to: Point, ship: Point): boolean {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const lengthSquared = dx * dx + dy * dy;
  const projection = lengthSquared
    ? ((ship.x - from.x) * dx + (ship.y - from.y) * dy) / lengthSquared
    : 0;
  const closest = movePoint(from, { x: dx, y: dy }, Math.max(0, Math.min(1, projection)));
  return Math.hypot(closest.x - ship.x, closest.y - ship.y) <= 15;
}

export class TrajectoryLab extends HTMLElement {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private mode: HeadingMode = 'guided';
  private phase: FlightPhase = 'ready';
  private ship = { ...startShip };
  private pulses: Pulse[] = [];
  private untilNextShot = launchInterval;
  private frame = 0;
  private time = 0;
  private pointer: number | null = null;
  private motion = matchMedia('(prefers-reduced-motion: reduce)');
  private cleanup: AbortController | null = null;
  private resizeObserver: ResizeObserver | null = null;

  connectedCallback() {
    this.canvas = this.querySelector('canvas');
    this.ctx = this.canvas?.getContext('2d') ?? null;
    if (!this.canvas || !this.ctx || this.cleanup) return;
    this.cleanup = new AbortController();
    const { signal } = this.cleanup;

    this.addEventListener('click', this.onClick, { signal });
    this.addEventListener('change', this.onMode, { signal });
    this.canvas.addEventListener('keydown', this.onKeyDown, { signal });
    this.canvas.addEventListener('pointerdown', this.onPointerDown, { signal });
    this.canvas.addEventListener('pointermove', this.onPointerMove, { signal });
    this.canvas.addEventListener('lostpointercapture', this.onPointerEnd, { signal });
    document.addEventListener('visibilitychange', this.onVisibility, { signal });
    window.addEventListener('resize', this.resizeCanvas, { signal });
    this.resizeObserver = new ResizeObserver(this.resizeCanvas);
    this.resizeObserver.observe(this.canvas);
    this.motion.addEventListener('change', this.onMotion, { signal });
    const modes = this.querySelector<HTMLFieldSetElement>('[data-mode-group]');
    if (modes) modes.disabled = false;
    for (const button of this.querySelectorAll<HTMLButtonElement>('button')) button.disabled = false;
    this.updateControls();
    this.resizeCanvas();
  }

  disconnectedCallback() {
    this.cleanup?.abort();
    this.cleanup = null;
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.pointer = null;
    cancelAnimationFrame(this.frame);
    if (this.phase === 'running') this.phase = 'paused';
  }

  private resizeCanvas = () => {
    const { canvas, ctx } = this;
    if (!canvas || !ctx) return;
    const { width: cssWidth, height: cssHeight } = canvas.getBoundingClientRect();
    if (cssWidth <= 0 || cssHeight <= 0) return;

    const scale = window.devicePixelRatio || 1;
    const pixelWidth = Math.round(cssWidth * scale);
    const pixelHeight = Math.round(cssHeight * scale);
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;

    // Keep drawing and input in the same 620 × 280 world at every viewport size.
    ctx.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
    this.draw();
  };

  private updateControls() {
    const language = this.dataset.lang === 'en' ? 'en' : 'pt';
    const strings = words[language];
    const button = this.querySelector<HTMLButtonElement>('[data-game-action="play"]');
    const step = this.querySelector<HTMLButtonElement>('[data-game-action="step"]');
    const status = this.querySelector<HTMLElement>('[data-game-status]');
    const ended = this.phase === 'reached';
    const focused = document.activeElement;
    if (button) {
      button.disabled = ended || this.motion.matches;
      button.textContent = this.phase === 'running' ? strings.pause : this.phase === 'paused' ? strings.resume : strings.start;
    }
    if (step) step.disabled = ended || this.phase === 'running';
    const movement = [...this.querySelectorAll<HTMLButtonElement>('button[data-direction]')];
    for (const control of movement) control.disabled = ended;
    if (ended && (focused === button || focused === step || movement.some((control) => control === focused))) {
      this.querySelector<HTMLButtonElement>('[data-game-action="reset"]')?.focus({ preventScroll: true });
    }
    if (status) {
      const message = this.motion.matches && this.phase === 'ready'
        ? (language === 'pt' ? 'Movimento reduzido: avance um passo por vez.' : 'Reduced motion: advance one step at a time.')
        : strings[this.phase];
      if (status.textContent !== message) status.textContent = message;
    }
  }

  private reset() {
    cancelAnimationFrame(this.frame);
    this.ship = { ...startShip };
    this.pulses = [];
    this.untilNextShot = launchInterval;
    this.phase = 'ready';
    this.updateControls();
    this.draw();
  }

  private begin() {
    unlock('game');
    if (this.phase === 'ready') this.firePulse();
  }

  private pause() {
    cancelAnimationFrame(this.frame);
    this.phase = 'paused';
    this.updateControls();
  }

  private onMotion = () => {
    if (this.phase === 'running' && this.motion.matches) this.pause();
    else this.updateControls();
  };

  private onVisibility = () => {
    if (document.hidden && this.phase === 'running') this.pause();
  };

  private onClick = (event: MouseEvent) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLButtonElement>('button');
    if (!button || button.disabled) return;
    const direction = button.dataset.direction as Direction | undefined;
    if (direction && points[direction]) {
      this.setShip(movePoint(this.ship, points[direction], 22));
      return;
    }
    if (button.dataset.gameAction === 'reset') this.reset();
    if (button.dataset.gameAction === 'step') {
      this.begin();
      this.phase = 'paused';
      this.advance(.17);
      this.updateControls();
      this.draw();
    }
    if (button.dataset.gameAction === 'play') this.togglePlayback();
  };

  private togglePlayback() {
    if (this.motion.matches || this.phase === 'reached') return;
    this.canvas?.focus({ preventScroll: true });
    if (this.phase === 'running') {
      this.pause();
      return;
    }

    this.begin();
    this.phase = 'running';
    this.time = 0;
    this.updateControls();
    this.frame = requestAnimationFrame(this.tick);
  }

  private onMode = (event: Event) => {
    if (!(event.target instanceof HTMLInputElement)) return;
    if (event.target.matches('[data-debug]')) { this.draw(); return; }
    if (event.target.value !== 'fixed' && event.target.value !== 'guided') return;
    this.mode = event.target.value;
    this.reset();
  };

  private onKeyDown = (event: KeyboardEvent) => {
    if (this.phase === 'reached') return;
    if (event.key === ' ' && !this.motion.matches) {
      event.preventDefault();
      if (!event.repeat) this.togglePlayback();
      return;
    }
    const direction = event.key.startsWith('Arrow') ? event.key.slice(5).toLowerCase() as Direction : undefined;
    if (!direction || !points[direction]) return;
    event.preventDefault();
    this.setShip(movePoint(this.ship, points[direction], 18));
  };

  private onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0 || !this.canvas || this.phase === 'reached') return;
    this.pointer = event.pointerId;
    this.canvas.setPointerCapture(event.pointerId);
    this.moveFromPointer(event);
  };

  private onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === 'mouse' || event.pointerId === this.pointer) this.moveFromPointer(event);
  };

  private onPointerEnd = (event: PointerEvent) => {
    if (this.pointer === event.pointerId) this.pointer = null;
  };

  private moveFromPointer(event: PointerEvent) {
    if (!this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    this.setShip({
      x: (event.clientX - rect.left) * width / rect.width,
      y: (event.clientY - rect.top) * height / rect.height,
    });
  }

  private setShip(point: Point) {
    if (this.phase === 'reached') return;
    this.ship = { x: Math.max(20, Math.min(width - 20, point.x)), y: Math.max(20, Math.min(height - 20, point.y)) };
    this.draw();
  }

  private tick = (now: number) => {
    if (this.phase !== 'running') return;
    if (this.time) this.advance(Math.min((now - this.time) / 1000, .06));
    this.time = now;
    this.draw();
    if (this.phase === 'running') this.frame = requestAnimationFrame(this.tick);
    else this.updateControls();
  };

  private firePulse() {
    this.pulses.push({
      position: launchPoint,
      heading: unitVector(launchPoint, this.ship),
      trail: [],
      retarget: 0,
      remaining: pulseLifetime,
    });
  }

  private advance(seconds: number) {
    // Split at a launch boundary so stepping and live playback use the same clock.
    const timeBeforeNextShot = Math.min(seconds, this.untilNextShot);
    if (this.advancePulses(timeBeforeNextShot)) return;
    this.untilNextShot -= timeBeforeNextShot;
    if (this.untilNextShot > 0) return;

    this.firePulse();
    const remainingStep = seconds - timeBeforeNextShot;
    this.untilNextShot = launchInterval - remainingStep;
    if (remainingStep > 0) this.advancePulses(remainingStep);
  }

  private advancePulses(seconds: number): boolean {
    for (const pulse of this.pulses) {
      pulse.retarget += seconds;
      if (this.mode === 'guided' && pulse.retarget >= .15) {
        pulse.heading = unitVector(pulse.position, this.ship);
        pulse.retarget %= .15;
      }

      const previousTrailPoint = pulse.trail.at(-1);
      if (!previousTrailPoint || Math.hypot(previousTrailPoint.x - pulse.position.x, previousTrailPoint.y - pulse.position.y) >= 7) {
        pulse.trail.push(pulse.position);
        if (pulse.trail.length > 85) pulse.trail.shift();
      }

      const destination = movePoint(pulse.position, pulse.heading, pulseSpeed * seconds);
      const hit = intersectsShip(pulse.position, destination, this.ship);
      pulse.position = destination;
      pulse.remaining -= seconds;
      if (hit) {
        this.phase = 'reached';
        document.dispatchEvent(new Event('round-ended'));
        return true;
      }
    }

    this.pulses = this.pulses.filter(({ position, remaining }) =>
      remaining > 0 && position.x >= 0 && position.x <= width && position.y >= 0 && position.y <= height
    );
    return false;
  }

  private drawHeading(ctx: CanvasRenderingContext2D, from: Point, heading: Point, length: number) {
    const projected = movePoint(from, heading, length);
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 6]);
    ctx.strokeStyle = '#c5a378';
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(projected.x, projected.y);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  private drawPulse(ctx: CanvasRenderingContext2D, pulse: Pulse) {
    this.drawHeading(ctx, pulse.position, pulse.heading, 62);
    if (pulse.trail.length) {
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#b7956d';
      ctx.beginPath();
      ctx.moveTo(pulse.trail[0].x, pulse.trail[0].y);
      for (const point of pulse.trail) ctx.lineTo(point.x, point.y);
      ctx.lineTo(pulse.position.x, pulse.position.y);
      ctx.stroke();
    }

    ctx.fillStyle = '#f5c982';
    ctx.beginPath();
    ctx.arc(pulse.position.x, pulse.position.y, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  private draw() {
    const ctx = this.ctx;
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#334d53';
    for (let x = 30; x < width; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke(); }
    for (let y = 20; y < height; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke(); }

    ctx.strokeStyle = '#e9bf82';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(launchPoint.x, launchPoint.y, 13, 0, Math.PI * 2); ctx.stroke();
    if (this.phase === 'ready') this.drawHeading(ctx, launchPoint, unitVector(launchPoint, this.ship), 120);
    for (const pulse of this.pulses) this.drawPulse(ctx, pulse);
    if (this.phase === 'reached') return;

    ctx.save();
    if(this.querySelector('[data-debug]:checked')){
      ctx.strokeStyle='#ffcf83';
      ctx.setLineDash([4,4]);
      ctx.beginPath();
      ctx.arc(this.ship.x,this.ship.y,15,0,2*Math.PI);
      ctx.stroke();
      const point=this.pulses[0]?.position ?? launchPoint;
      ctx.beginPath();ctx.moveTo(point.x,point.y);ctx.lineTo(this.ship.x,this.ship.y);ctx.stroke();
      ctx.fillStyle='#ffcf83';
      ctx.font='14px monospace';
      ctx.fillText(`Δx ${Math.round(this.ship.x-point.x)}   Δy ${Math.round(this.ship.y-point.y)}`,16,22);
      ctx.setLineDash([]);
    }
    ctx.translate(this.ship.x, this.ship.y);
    ctx.fillStyle = '#9cd2c1';
    ctx.strokeStyle = '#e1f0df';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-17, 0); ctx.lineTo(11, -11); ctx.lineTo(7, 0); ctx.lineTo(11, 11); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }
}

if (!customElements.get('trajectory-lab')) customElements.define('trajectory-lab', TrajectoryLab);
