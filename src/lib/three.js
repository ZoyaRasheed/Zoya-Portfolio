export function disposeScene(renderer, scene) {
  scene.traverse((o) => {
    o.geometry?.dispose();
    for (const m of [o.material].flat()) {
      m?.map?.dispose();
      m?.dispose();
    }
  });
  scene.environment?.dispose();
  renderer.dispose();
}
