const canvas = document.getElementById('pad');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('color');
const brushSlider = document.getElementById('brush');
const eraserBtn = document.getElementById('eraser');
const clearBtn = document.getElementById('clear');
const saveBtn = document.getElementById('save');

let drawing = false;
let erasing = false;
let lastX = 0, lastY = 0;

function setBrush() {
  ctx.strokeStyle = colorPicker.value;
  ctx.lineWidth = brushSlider.value;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
}

function startDraw(e) {
  drawing = true;
  [lastX, lastY] = getXY(e);
}

function draw(e) {
  if (!drawing) return;
  ctx.beginPath();
  ctx.moveTo(lastX, lastY);
  const [x, y] = getXY(e);
  ctx.lineTo(x, y);
  ctx.strokeStyle = erasing ? "#f0f3fa" : colorPicker.value;
  ctx.lineWidth = brushSlider.value;
  ctx.stroke();
  [lastX, lastY] = [x, y];
}

function stopDraw() {
  drawing = false;
}

function getXY(e) {
  const rect = canvas.getBoundingClientRect();
  if (e.touches) {
    return [
      e.touches[0].clientX - rect.left,
      e.touches[0].clientY - rect.top
    ];
  } else {
    return [
      e.offsetX,
      e.offsetY
    ];
  }
}

// Mouse events
canvas.addEventListener('mousedown', (e) => { setBrush(); startDraw(e); });
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDraw);
canvas.addEventListener('mouseleave', stopDraw);

// Touch events
canvas.addEventListener('touchstart', (e) => { setBrush(); startDraw(e); });
canvas.addEventListener('touchmove', (e) => { draw(e); e.preventDefault(); });
canvas.addEventListener('touchend', stopDraw);

// Brush and color
colorPicker.addEventListener('input', () => {
  erasing = false;
  eraserBtn.classList.remove('active');
});
brushSlider.addEventListener('input', () => {
  ctx.lineWidth = brushSlider.value;
});

// Eraser
eraserBtn.addEventListener('click', () => {
  erasing = !erasing;
  eraserBtn.classList.toggle('active', erasing);
});

// Clear
clearBtn.addEventListener('click', () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

// Download
saveBtn.addEventListener('click', () => {
  const url = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  a.download = 'drawing.png';
  a.click();
});