import * as THREE from "./build/three.module.js";

scene.add(grid);

function animate() {
  requestAnimationFrame(animate);
  rerender.render(scene, camera);
}

animate()

window.addEventListener("resize", () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    const aspect = window.innerWidth / window.innerHeight;

    camera.left = -12 * aspect;
    camera.right = 12 * aspect;
    camera.top = 12;
    camera.bottom = -12;
    camera.updateProjectionMatrix();
});
