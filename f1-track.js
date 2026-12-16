/* =========================================
   ANIMAÇÃO DE F1 (hero)
   O carro segue #trackPath, freando nas curvas e acelerando nas retas.
   ========================================= */

(function initF1Track() {
  const track = document.getElementById("trackPath");
  const trail = document.getElementById("trackTrail");
  const car = document.getElementById("f1Car");
  if (!track || !trail || !car) return;

  // Unidades do viewBox do SVG por segundo
  const MAX_SPEED = 260;
  const MIN_SPEED = 100;
  const LOOK_AHEAD = 35; // distância em que o carro "enxerga" a curva
  const RESPONSE = 4; // rapidez com que a velocidade se ajusta
  const WHEELBASE = 18;
  const TRAIL_LENGTH = 160;
  const START = -20; // o carro larga atrás da linha

  const length = track.getTotalLength();
  const pointAt = (s) => track.getPointAtLength(((s % length) + length) % length);

  let distance = START;
  let speed = 0;
  let lastTime = null;
  let frame = null;
  let visible = true;

  // O ângulo vem dos dois eixos do carro, por isso a rotação é suave
  function poseAt(s) {
    const front = pointAt(s + WHEELBASE / 2);
    const rear = pointAt(s - WHEELBASE / 2);
    return {
      x: (front.x + rear.x) / 2,
      y: (front.y + rear.y) / 2,
      angle: Math.atan2(front.y - rear.y, front.x - rear.x),
    };
  }

  function draw({ x, y, angle }) {
    const degrees = (angle * 180) / Math.PI;
    car.setAttribute("transform", `translate(${x} ${y}) rotate(${degrees})`);

    const trailLength = Math.min(TRAIL_LENGTH, distance - START);
    trail.style.strokeDasharray = `${trailLength} ${length - trailLength}`;
    trail.style.strokeDashoffset = trailLength - distance;
  }

  function tick(time) {
    // Limita o passo para o carro não "teletransportar" após uma pausa
    const dt = lastTime === null ? 0 : Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;

    // Quanto maior a mudança de direção à frente, menor a velocidade
    const pose = poseAt(distance);
    const turn = Math.abs(Math.sin((poseAt(distance + LOOK_AHEAD).angle - pose.angle) / 2));
    const target = MAX_SPEED - (MAX_SPEED - MIN_SPEED) * Math.min(1, turn * 2);

    speed += (target - speed) * Math.min(1, RESPONSE * dt);
    distance += speed * dt;
    draw(poseAt(distance));

    frame = requestAnimationFrame(tick);
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function updatePlayback() {
    const shouldRun = visible && !reducedMotion.matches;

    if (shouldRun && frame === null) {
      lastTime = null;
      frame = requestAnimationFrame(tick);
    } else if (!shouldRun && frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
    }
  }

  reducedMotion.addEventListener("change", updatePlayback);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(track.ownerSVGElement);
})();
