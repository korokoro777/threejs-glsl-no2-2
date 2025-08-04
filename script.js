import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import vertexShader from './vertex.glsl'
import fragmentShader from './fragment.glsl'


const canvas = document.querySelector('canvas.webgl')

const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

//materialより先に定義
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

const scene = new THREE.Scene()
const particlesGeometry = new THREE.BufferGeometry();
const count = 2000;

const positions = new Float32Array(count * 3);//位置データ vec3
const colors = new Float32Array(count * 3); // 色データ  vec3
const scales = new Float32Array(count * 1);// ランダムなサイズ float

for(let i = 0; i < count; i++){
        const i3 = i * 3
        positions[i3    ] = Math.random()-0.5
        positions[i3 + 1] = Math.random()-0.5
        positions[i3 + 2] = Math.random()-0.5
        colors[i3    ] = Math.random()
        colors[i3 + 1] = Math.random()
        colors[i3 + 2] = Math.random()
  }

for(let i = 0; i < count; i++) {
    scales[i] = Math.random(); // スケール
}

 particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));//位置データをgeometryに設定
 particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3)); // 色データをgeometryに設定
//カスタム属性
 particlesGeometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))

// マテリアルを作成
 // const material = new THREE.PointsMaterial({
 //   size: 0.1, //パーティクルのサイズ
 //   sizeAttenuation: true,
 // //  depthWrite: false,
 //      //  blending: THREE.AdditiveBlending,
 //   vertexColors: true
 //  });

 const material = new THREE.ShaderMaterial({
     uniforms:{
        uSize: { value: 30 * renderer.getPixelRatio()},
        uTime: { value: 0 }
    },  
     depthWrite: false,
     blending: THREE.AdditiveBlending,
     vertexColors: true,
     vertexShader: vertexShader,
     fragmentShader: fragmentShader
    })

// パーティクルを作成
 const particles = new THREE.Points(particlesGeometry, material);
 scene.add(particles);


window.addEventListener('resize', () =>{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})


// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.set(0,0,1) 
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true


const clock = new THREE.Clock()
const tick = () =>{
    const elapsedTime = clock.getElapsedTime()

    controls.update()
  
  // Update material
    material.uniforms.uTime.value = elapsedTime

    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}

tick()