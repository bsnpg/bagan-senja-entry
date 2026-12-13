// Keyboard + mouse: bidik dengan mouse, tahan untuk tenaga lempar, tahan untuk menggulung.
export function attachInput(canvas, handlers) {
  const toGame = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * 1280, y: (e.clientY - r.top) / r.height * 720 };
  };
  canvas.addEventListener('mousemove', (e) => handlers.move(toGame(e)));
  canvas.addEventListener('mousedown', (e) => handlers.press(toGame(e)));
  window.addEventListener('mouseup', () => handlers.release());
  window.addEventListener('keydown', (e) => { if (!e.repeat) handlers.key(e.code, true); if (e.code === 'Space') e.preventDefault(); });
  window.addEventListener('keyup', (e) => handlers.key(e.code, false));
}
