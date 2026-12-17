const cube = document.getElementById('rubiks-cube');
const cubies = [];

// Create 3x3x3 grid of cubies
for (let x = 0; x < 3; x++) {
  for (let y = 0; y < 3; y++) {
    for (let z = 0; z < 3; z++) {
      const cubie = document.createElement('div');
      cubie.classList.add('cubie');

      const posX = (x - 1) * 60;
      const posY = (y - 1) * 60;
      const posZ = (z - 1) * 60;
      cubie.style.transform = `translate3d(${posX}px, ${posY}px, ${posZ}px)`;

      cubie.dataset.pos = JSON.stringify({ x, y, z });
      cubie.dataset.rotX = 0;
      cubie.dataset.rotY = 0;
      cubie.dataset.rotZ = 0;

      ['front','back','left','right','top','bottom'].forEach(face => {
        const f = document.createElement('div');
        f.classList.add('face', face);
        cubie.appendChild(f);
      });

      cube.appendChild(cubie);
      cubies.push(cubie);
    }
  }
}

function rotateLayer(axis, index, angle = 90) {
  const selected = cubies.filter(c => {
    const pos = JSON.parse(c.dataset.pos);
    return pos[axis] === index;
  });

  selected.forEach(cubie => {
    let rotX = parseInt(cubie.dataset.rotX);
    let rotY = parseInt(cubie.dataset.rotY);
    let rotZ = parseInt(cubie.dataset.rotZ);

    if (axis === 'x') rotX += angle;
    if (axis === 'y') rotY += angle;
    if (axis === 'z') rotZ += angle;

    cubie.dataset.rotX = rotX;
    cubie.dataset.rotY = rotY;
    cubie.dataset.rotZ = rotZ;

    const pos = JSON.parse(cubie.dataset.pos);
    const translate = `translate3d(${(pos.x - 1) * 60}px, ${(pos.y - 1) * 60}px, ${(pos.z - 1) * 60}px)`;
    const rotate = `rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`;

    cubie.style.transform = `${translate} ${rotate}`;
  });
}

// Auto Solve Animation Sequence
const solveSteps = [
  () => rotateLayer('x', 0),
  () => rotateLayer('y', 2),
  () => rotateLayer('z', 1),
  () => rotateLayer('x', 2),
  () => rotateLayer('y', 0),
  () => rotateLayer('z', 2)
];

let stepIndex = 0;
function autoSolve() {
  if (stepIndex >= solveSteps.length) {
    stepIndex = 0;
    return;
  }
  solveSteps[stepIndex++]();
  setTimeout(autoSolve, 800);
}

document.getElementById('solve-btn').addEventListener('click', () => {
  stepIndex = 0;
  autoSolve();
});
