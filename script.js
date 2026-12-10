import * as three from "./build/three.module.js";

const scene = three.Scene();
scene.background = new three.color("#B8DCE8");
scene.add(grid);

const camera = new three.OrthographicCamera(
  -12, 12, 12, -12 0.1 ,100
)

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
