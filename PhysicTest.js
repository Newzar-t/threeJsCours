import * as THREE from 'three';
import * as CANNON from 'https://unpkg.com/cannon-es@0.19.0/dist/cannon-es.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { DragControls } from 'three/addons/controls/DragControls.js';

const scene = new THREE.Scene();

const viewport = {
    width : window.innerWidth,
    height : window.innerHeight,
}



const camera = new THREE.PerspectiveCamera(75, viewport.width/viewport.height,0.1, 500);
camera.position.z = 15;

const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true});

const ambLight = new THREE.AmbientLight({color:0xffffff}, 1);
ambLight.position.set(0,8,0);

scene.add(ambLight);

const world = new CANNON.World({
    gravity: new CANNON.Vec3(0, -9.82, 0),
})

const radius = 1;
const sphereBody = new CANNON.Body({
    mass:5,
    shape: new CANNON.Sphere(radius)
})

sphereBody.position.set(0,10,0);
world.addBody(sphereBody);


const groundBody = new CANNON.Body({
    type: CANNON.Body.STATIC,
    shape: new CANNON.Plane(),
})
groundBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
world.addBody(groundBody);

const geometry = new THREE.SphereGeometry(radius);
const material = new THREE.MeshBasicMaterial({color: 0x4834ad})
const sphereMesh = new THREE.Mesh(geometry, material)
scene.add(sphereMesh);

const planeGeo = new THREE.PlaneGeometry(5,5);
const planeMat = new THREE.MeshBasicMaterial({color: 0x341a5c });
const planeMesh = new THREE.Mesh(planeGeo, planeMat);
planeMesh.rotation.x = -Math.PI / 2;
scene.add(planeMesh);


window.onresize = () => {
     viewport.width = window.innerWidth;
    viewport.height = window.innerHeight;

    camera.aspect = viewport.width/viewport.height;
    camera.updateProjectionMatrix();

    renderer.render(scene,camera)
    renderer.setSize(viewport.width, viewport.height);
}

const controls = new OrbitControls(camera, renderer.domElement);

const dragControls = new DragControls(sphereBody, camera, renderer.domElement);

dragControls.addEventListener('dragstart', () => {
    controls.enabled = false;
})

function animate(time){
        world.fixedStep()
        sphereMesh.position.copy(sphereBody.position);
        sphereMesh.quaternion.copy(sphereBody.quaternion);
        planeMesh.position.copy(groundBody.position)
        controls.update()
    renderer.render(scene,camera)

}


renderer.setSize(viewport.width, viewport.height)
renderer.setAnimationLoop(animate)

document.body.appendChild(renderer.domElement)
