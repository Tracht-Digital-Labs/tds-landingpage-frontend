/**
 * The New Year game's sky: the year as dots at the top, sparks that burst
 * from a rocket and settle into their digit. A canvas, drawn only while
 * something moves. No flash ever covers the sky, only single sparks.
 */
import { DIGIT_COLS, DIGIT_ROWS, digitDots } from "./flight";

export const SPARK_COLOURS = ["#f2c230", "#ff9ec4", "#8fd0f5", "#ffffff"] as const;
const UNLIT = "rgb(255 255 255 / 0.2)";
const TAU = Math.PI * 2;
/** Sparks bound for the digit fly out this long before they turn home. */
const OUT_MS = 420;
const HOME_MS = 720;
/** The longest step a frame may take, so a tab that slept does not jump. */
const MAX_STEP = 50;

interface Dot {
  x: number;
  y: number;
}
interface Spark extends Dot {
  vx: number;
  vy: number;
  age: number;
  life: number;
  colour: string;
  /** Where it settles, as (digit, index into its dots); none: it burns out. */
  home?: { digit: number; dot: number };
}

export interface Sky {
  /** Middle of a digit's column, in px from the left. */
  columnOf(digit: number): number;
  /** Lights a digit without motion. */
  light(digit: number): void;
  /** A burst at a point; with `digit` its sparks settle into that digit. */
  burst(x: number, y: number, options?: { digit?: number; size?: number }): void;
  destroy(): void;
}

export function createSky(canvas: HTMLCanvasElement, year: number): Sky {
  const pen = canvas.getContext("2d");
  const digits = [...String(year)].map(digitDots);
  const colours = digits.map((_, i) => SPARK_COLOURS[i % SPARK_COLOURS.length]);
  const lit = digits.map((dots) => dots.map(() => false));
  let sparks: Spark[] = [];
  let width = 0;
  let height = 0;
  let cell = 0;
  let frame = 0;
  let last = 0;

  const columns = digits.length * (DIGIT_COLS + 1) - 1;
  const left = () => (width - columns * cell) / 2;
  const place = (digit: number, dot: number): Dot => {
    const { col, row } = digits[digit][dot];
    return { x: left() + (digit * (DIGIT_COLS + 1) + col + 0.5) * cell, y: height * 0.07 + (row + 0.5) * cell };
  };
  const disc = (x: number, y: number, r: number, colour: string) => {
    if (!pen) return;
    pen.fillStyle = colour;
    pen.beginPath();
    pen.arc(x, y, r, 0, TAU);
    pen.fill();
  };

  const draw = () => {
    if (!pen) return;
    pen.clearRect(0, 0, width, height);
    digits.forEach((dots, digit) =>
      dots.forEach((_, dot) => {
        const { x, y } = place(digit, dot);
        const on = lit[digit][dot];
        disc(x, y, cell * (on ? 0.4 : 0.2), on ? colours[digit] : UNLIT);
      }),
    );
    for (const spark of sparks) {
      pen.globalAlpha = spark.home ? 1 : Math.max(0, 1 - spark.age / spark.life);
      disc(spark.x, spark.y, spark.home ? cell * 0.32 : cell * 0.24, spark.colour);
    }
    pen.globalAlpha = 1;
  };

  /** Moves a spark on by `ms`; false once it is gone. */
  const move = (spark: Spark, ms: number): boolean => {
    spark.age += ms;
    if (spark.home && spark.age > OUT_MS) {
      const goal = place(spark.home.digit, spark.home.dot);
      const pull = Math.min(1, ((spark.age - OUT_MS) / HOME_MS) ** 2);
      spark.x += (goal.x - spark.x) * pull;
      spark.y += (goal.y - spark.y) * pull;
      if (pull < 1) return true;
      lit[spark.home.digit][spark.home.dot] = true;
      return false;
    }
    const drag = 0.997 ** ms;
    spark.vx *= drag;
    spark.vy = spark.vy * drag + 0.00012 * ms;
    spark.x += spark.vx * ms;
    spark.y += spark.vy * ms;
    return spark.home !== undefined || spark.age < spark.life;
  };

  const tick = (now: number) => {
    const ms = Math.min(now - last, MAX_STEP);
    last = now;
    sparks = sparks.filter((spark) => move(spark, ms));
    draw();
    frame = sparks.length ? requestAnimationFrame(tick) : 0;
  };
  const run = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    cell = Math.min((width * 0.82) / columns, (height * 0.27) / DIGIT_ROWS);
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    pen?.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  };
  const watcher = typeof ResizeObserver === "function" ? new ResizeObserver(resize) : null;
  watcher?.observe(canvas);
  resize();

  return {
    columnOf: (digit) => left() + (digit * (DIGIT_COLS + 1) + DIGIT_COLS / 2) * cell,
    light(digit) {
      lit[digit]?.fill(true);
      draw();
    },
    burst(x, y, { digit, size = 1 } = {}) {
      const colour = digit === undefined ? SPARK_COLOURS[Math.floor(Math.random() * SPARK_COLOURS.length)] : colours[digit];
      // Two rings, the inner one slower, so a burst reads as a ball and not as a circle.
      for (const [count, speed] of [[30, 0.26], [16, 0.14]] as const) {
        for (let i = 0; i < count; i += 1) {
          const turn = (i / count) * TAU + Math.random() * 0.12;
          const pace = speed * size * (0.85 + Math.random() * 0.3);
          sparks.push({
            x,
            y,
            vx: Math.cos(turn) * pace,
            vy: Math.sin(turn) * pace,
            age: 0,
            life: 900 + Math.random() * 500,
            colour: speed > 0.2 ? colour : "#ffffff",
          });
        }
      }
      if (digit !== undefined) {
        digits[digit]?.forEach((_, dot) => {
          const turn = Math.random() * TAU;
          const pace = 0.1 + Math.random() * 0.12;
          sparks.push({
            x,
            y,
            vx: Math.cos(turn) * pace,
            vy: Math.sin(turn) * pace,
            // Not all at once: the digit fills dot by dot.
            age: -Math.random() * 260,
            life: Infinity,
            colour,
            home: { digit, dot },
          });
        });
      }
      run();
    },
    destroy() {
      cancelAnimationFrame(frame);
      watcher?.disconnect();
    },
  };
}
