
import * as three from "./build/three.module.js";

const keys = {};

window.addEventListener("keydown", (event) => {
    keys[event.key.toLowerCase()] = true;
});

window.addEventListener("keyup", (event) => {
    keys[event.key.toLowerCase()] = false;
});

// Movement
const clock = new three.Clock();

function movePlayer(delta) {
    const speed = 4;

    let moveX = 0;
    let moveZ = 0;

    if (keys["w"] || keys["arrowup"]) moveZ -= 1;
    if (keys["s"] || keys["arrowdown"]) moveZ += 1;
    if (keys["a"] || keys["arrowleft"]) moveX -= 1;
    if (keys["d"] || keys["arrowright"]) moveX += 1;

    const length = Math.sqrt(moveX * moveX + moveZ * moveZ);

    if (length > 0) {
        moveX /= length;
        moveZ /= length;

        player.position.x += moveX * speed * delta;
        player.position.z += moveZ * speed * delta;

        player.rotation.y = Math.atan2(moveX, moveZ);
    }
}

function updateCamera() {
    const targetPosition = new three.Vector3(
        player.position.x,
        player.position.y + 8;
        player.position.z + 10
    );

    camera.positon.lerp(targetPosition, 0.08);

    camera.lookAt(
        player.position.x,
        player.position.y + 0.5,
        player.position.z
    );
};

// Scene
const scene = new three.Scene();
scene.background = new three.Color("#b8dce8");

const camera = new three.PerspectiveCamera(//PerspectiveCameraは遠近有り、OrthographicCameraは無し
    50,                              // 視野角
    window.innerWidth / window.innerHeight, // 縦横比
    0.1,                             // 描画開始距離
    100                              // 描画終了距離
);

camera.position.set(0, 8, 18);
camera.lookAt(0, 0, 0);

// Renderer
const renderer = new three.WebGLRenderer({
    antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
document.querySelector("#game").appendChild(renderer.domElement);

// Lights
const ambient = new three.HemisphereLight(
    0xffffff, 0x71865b, 2
);
scene.add(ambient);

const sunlight = new three.DirectionalLight(0xffffff, 2);
sunlight.position.set(10, 20, 10);
scene.add(sunlight);

const mapSize = 16;
const world = [];

for(let z = 0;z < mapSize; z++) {
    const row = [];

    for(let x = 0;x < mapSize; x++) {
        row.push({
            type: "grass",
            height: 0
        })
    }
    world.push(row);
}

// Generate Beach
for (let z = 0; z < mapSize; z++) {
    for (let x = 0; x < mapSize; x++) {

        if (
            x === 0 ||
            z === 0 ||
            x === mapSize - 1 ||
            z === mapSize - 1
        ) {
            world[z][x].type = "sand";
        }
    }
}

const tileGeometry = new three.BoxGeometry(1, 1, 1);

const materials = {
    grass: new three.MeshStandardMaterial({
        color: "#83bd70"
    }),
    sand: new three.MeshStandardMaterial({
        color: "#e8d49a"
    })
}

for (let z = 0; z < mapSize; z++) {
    for (let x = 0; x < mapSize; x++) {
        const tileData = world[z][x];

        const tile = new three.Mesh(
            tileGeometry,
            materials[tileData.type]
        );

        tile.position.set(
            x - mapSize / 2 + 0.5,
            tileData.height - 0.5,
            z - mapSize / 2 + 0.5
        )
        scene.add(tile);
    }
}

const ocean = new three.Mesh(
    new three.PlaneGeometry(200,200),
    new three.MeshStandardMaterial({
        color: "#45b9d0",
        roughness:0.8
    })
);
ocean.rotation.x = -Math.PI / 2;
ocean.position.y = -0.9;

scene.add(ocean);

//player
const player = new three.Group();

const body = new three.Mesh(
    new three.BoxGeometry(0.6, 1.2, 0.6),
    new three.MeshStandardMaterial({color: "#e9a66b"})
);

body.position.y = 0.6;

player.add(body);
player.position.set(0, 0, 0);

scene.add(player);

// Render
function animate() {
    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);

    movePlayer(delta);
    updateCamera();

    renderer.render(scene, camera);
}

animate();

// Resize
window.addEventListener("resize", () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    const aspect = window.innerWidth / window.innerHeight;

    camera.left = -12 * aspect;
    camera.right = 12 * aspect;
    camera.top = 12;
    camera.bottom = -12;
    camera.updateProjectionMatrix();
});
