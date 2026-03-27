import * as THREE from 'three';
import { color } from 'three/src/nodes/tsl/TSLCore.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { DragControls } from 'three/addons/controls/DragControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

const scene = new THREE.Scene();

    const viewport = {
        width: window.innerWidth,
        height: window.innerHeight,
    };

const camera = new THREE.PerspectiveCamera(75,viewport.width/viewport.height,0.1,500)
camera.position.set(1,2,6)

const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true});

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.update();

const light = new THREE.AmbientLight( {color:0xebb75b}, 5)
light.position.set(5,10,1);

const dirLight = new THREE.DirectionalLight(0xebb75b, 1);
dirLight.position.set(0,10,0);
dirLight.castShadow = true;
dirLight.target.position.set(-5,0,2);


const planeGeo = new THREE.PlaneGeometry(10,10);
const planeMat = new THREE.MeshPhysicalMaterial({color:0x825e1f});
const planeMesh = new THREE.Mesh(planeGeo, planeMat);

planeMesh.rotation.x = -Math.PI / 2;
planeMesh.position.y = -0.5;
planeMesh.receiveShadow = true;


const cube = new THREE.BoxGeometry(1,1,1);
const material = new THREE.MeshPhysicalMaterial({color:0x00ff00 });
const mesh = new THREE.Mesh(cube,material);
mesh.position.set(3,0,1)

const mesh2 = new THREE.Mesh(cube,material);
mesh2.position.set(2,0,3)

const mesh3 = new THREE.Mesh(cube,material);
mesh3.position.set(-3,0,-2)

let objects = [mesh, mesh2, mesh3,];

objects.forEach((obj) => {
    obj.castShadow = true;
})

const dragControls = new DragControls(objects, camera, renderer.domElement);

dragControls.addEventListener('dragstart', (e) => {
    controls.enabled = false;
})

dragControls.addEventListener('dragend', (e) => {
    controls.enabled = true;
    controls.update()
})
 

const mouse = new THREE.Vector2();
const raycaster = new THREE.Raycaster();


function MouseMove(event){
mouse.x = (event.clientX / viewport.width) * 2 - 1;
mouse.y = (event.clientY / viewport.height) * 2 - 1;

const intersects = raycaster.intersectObjects(objects);

raycaster.setFromCamera(mouse,camera);

for(var i = 0; i < intersects.length; i++){
    const intersection = intersects[i],
    obj = intersection.object;

    obj.material.color.setRGB(1.0 - i / intersects.length, 0, 0);
}

}



const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath(
    "https://www.gstatic.com/draco/versioned/decoders/1.5.7/"
);

const newMat = new THREE.MeshNormalMaterial()

const loader = new GLTFLoader();
loader.setDRACOLoader(dracoLoader);
loader.load("./borne.glb", (gltf) => {

    gltf.scene.traverse((child) => {
        if(child.isMesh){
          child.material = newMat;
        }
    })
    scene.add(gltf.scene);
    renderer.render(scene,camera);
})


window.addEventListener('mousemove', MouseMove);


scene.add(planeMesh)
scene.add(mesh, mesh2, mesh3);
scene.add(light, dirLight, dirLight.target)

camera.lookAt(mesh.position);


window.onresize = () => {
    viewport.width = window.innerWidth;
    viewport.height = window.innerHeight;

    camera.aspect = viewport.width/viewport.height;
    camera.updateProjectionMatrix();

    renderer.render(scene,camera)
    renderer.setSize(viewport.width, viewport.height);
}

function animate(time){

/* mesh.scale.y = Math.sin(time/2000) + 2; */

controls.update();
renderer.render(scene,camera)
}

renderer.setSize(viewport.width, viewport.height);
renderer.shadowMap.enabled = true;
renderer.setAnimationLoop(animate)


document.body.appendChild(renderer.domElement)


