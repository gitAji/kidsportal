// Short sound effects (right, wrong, finished). The child's "Sound Effects"
// switch turns them off.
export function playSfx(name) {
  try {
    const child = JSON.parse(localStorage.getItem('childUser') || sessionStorage.getItem('childUser'));
    if (child?.soundEnabled === false) return;
  } catch { /* no stored child: play it */ }
  new Audio(`/sounds/${name}.mp3`).play().catch(() => {});
}
