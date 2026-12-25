type Point = { x: number; y: number };
type HeadingMode = 'fixed' | 'guided';
type FlightPhase = 'ready' | 'running' | 'paused' | 'reached' | 'exit';
type Direction = 'left' | 'up' | 'down' | 'right';

const width = 620;
const height = 280;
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
    ready: 'Posicione a nave e inicie o pulso.',
    running: 'Pulso em movimento. Experimente deslocar a nave.',
    paused: 'Pulso pausado. Retome ou avance um passo.',
    reached: 'O pulso alcançou a nave. Reinicie para testar outra rota.',
    exit: 'O pulso saiu da cena. Reinicie para testar outro rumo.',
    start: 'Iniciar pulso',
    pause: 'Pausar',
    resume: 'Retomar',
  },
  en: {
    ready: 'Move the ship into position and start the pulse.',
    running: 'The pulse is moving. Try moving the ship.',
    paused: 'Pulse paused. Resume or advance one step.',
    reached: 'The pulse reached the ship. Reset to test another path.',
    exit: 'The pulse left the scene. Reset to test another heading.',
    start: 'Start pulse',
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

class TrajectoryLab extends HTMLElement {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private mode: HeadingMode = 'guided';
  private phase: FlightPhase = 'ready';
  private ship = { ...startShip };
  private pulse = { ...launchPoint };
  private heading = unitVector(launchPoint, startShip);
  private trail: Point[] = [];
  private frame = 0;
  private time = 0;
  private retarget = 0;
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
    const ended = this.phase === 'exit' || this.phase === 'reached';
    const focused = document.activeElement;
    if (button) {
      button.disabled = ended || this.motion.matches;
      button.textContent = this.phase === 'running' ? strings.pause : this.phase === 'paused' ? strings.resume : strings.start;
    }
    if (step) step.disabled = ended || this.phase === 'running';
    if (ended && (focused === button || focused === step)) {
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
    this.pulse = { ...launchPoint };
    this.heading = unitVector(this.pulse, this.ship);
    this.trail = [];
    this.retarget = 0;
    this.phase = 'ready';
    this.updateControls();
    this.draw();
  }

  private begin() {
    if (this.phase === 'ready') this.heading = unitVector(this.pulse, this.ship);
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
    if (this.motion.matches || this.phase === 'reached' || this.phase === 'exit') return;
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
    if (event.target.value !== 'fixed' && event.target.value !== 'guided') return;
    this.mode = event.target.value;
    this.reset();
  };

  private onKeyDown = (event: KeyboardEvent) => {
    if (event.key === ' ' && !this.motion.matches && this.phase !== 'reached' && this.phase !== 'exit') {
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
    if (event.button !== 0 || !this.canvas) return;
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
    this.ship = { x: Math.max(20, Math.min(width - 20, point.x)), y: Math.max(20, Math.min(height - 20, point.y)) };
    if (this.phase === 'ready') this.heading = unitVector(this.pulse, this.ship);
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

  private advance(seconds: number) {
    this.retarget += seconds;
    if (this.mode === 'guided' && this.retarget >= .15) {
      this.heading = unitVector(this.pulse, this.ship);
      this.retarget %= .15;
    }
    const speed = 94;
    const previous = this.trail.at(-1);
    if (!previous || Math.hypot(previous.x - this.pulse.x, previous.y - this.pulse.y) >= 7) {
      this.trail.push(this.pulse);
      if (this.trail.length > 85) this.trail.shift();
    }
    this.pulse = movePoint(this.pulse, this.heading, seconds * speed);
    if (Math.hypot(this.pulse.x - this.ship.x, this.pulse.y - this.ship.y) <= 15) this.phase = 'reached';
    else if (this.pulse.x < 0 || this.pulse.x > width || this.pulse.y < 0 || this.pulse.y > height) this.phase = 'exit';
  }

  private draw() {
    const ctx = this.ctx;
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#334d53';
    for (let x = 30; x < width; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke(); }
    for (let y = 20; y < height; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke(); }

    ctx.setLineDash([3, 6]);
    const projected = movePoint(this.pulse, this.heading, this.phase === 'ready' ? 120 : 62);
    ctx.strokeStyle = '#c5a378';
    ctx.beginPath();
    ctx.moveTo(this.pulse.x, this.pulse.y);
    ctx.lineTo(projected.x, projected.y);
    ctx.stroke();
    ctx.setLineDash([]);

    if (this.trail.length) {
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#b7956d';
      ctx.beginPath();
      ctx.moveTo(this.trail[0].x, this.trail[0].y);
      for (const point of this.trail) ctx.lineTo(point.x, point.y);
      ctx.lineTo(this.pulse.x, this.pulse.y);
      ctx.stroke();
    }

    ctx.strokeStyle = '#e9bf82';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(launchPoint.x, launchPoint.y, 13, 0, Math.PI * 2); ctx.stroke();
    if (this.phase !== 'exit') {
      ctx.fillStyle = '#f5c982';
      ctx.beginPath(); ctx.arc(this.pulse.x, this.pulse.y, 5, 0, Math.PI * 2); ctx.fill();
    }

    ctx.save();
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
