import * as THREE from 'three';
import { color } from 'three/src/nodes/tsl/TSLCore.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();

    const viewport = {
        width: window.innerWidth,
        height: window.innerHeight,
    };

const camera = new THREE.PerspectiveCamera(75,viewport.width/viewport.height,0.1,500)
camera.position.z = 5;
const renderer = new THREE.WebGLRenderer();

const controls = new OrbitControls(camera, renderer.domElement);
controls.update();

const light = new THREE.AmbientLight( {color:0xffffff}, 500)
light.position.set(0,10,0)


const cube = new THREE.BoxGeometry(1,1,1);
const material = new THREE.MeshBasicMaterial({color:0x00ff00 });
const mesh = new THREE.Mesh(cube,material);

/* 
const planeGeo = new THREE.BoxGeometry(4,5,0.1);
const planeMat = new THREE.MeshPhysicalMaterial({color: 0x784c00});
const plane = new THREE.Mesh(planeGeo, planeMat);

plane.rotation.x = Math.PI / 2; */


const mouse = new THREE.Vector2();
const raycaster = new THREE.Raycaster();


function MouseMove(event){
mouse.x = (event.clientX / viewport.width) * 2 - 1;
mouse.y = (event.clientY / viewport.height) * 2 - 1;

const intersects = raycaster.intersectObject(mesh);

raycaster.setFromCamera(mouse,camera);

if(intersects.length > 0){
  material.color.set(0xdb009a);
}

}

window.addEventListener('mousemove', MouseMove);

scene.add(light)
scene.add(mesh);
/* scene.add(plane); */

window.onresize = () => {
    viewport.width = window.innerWidth;
    viewport.height = window.innerHeight;

    camera.aspect = viewport.width/viewport.height;
    camera.updateProjectionMatrix();

    renderer.render(scene,camera)
    renderer.setSize(viewport.width, viewport.height);
}

function animate(time){

    mesh.rotation.x = time/1000;
/* mesh.scale.y = Math.sin(time/2000) + 2; */

controls.update();
renderer.render(scene,camera)
}

renderer.setAnimationLoop(animate)

renderer.setSize(viewport.width, viewport.height);

document.body.appendChild(renderer.domElement)


