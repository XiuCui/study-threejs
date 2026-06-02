/**
 * 粒子效果
 * 本质上是一组微小的几何体，通过特定逻辑动态渲染，他们通常具有以下特点：
 * 1.数量众多，通常达到上前甚至上万。
 * 2.尺寸小，多为点或小平面。
 * 3.拥有个性化属性，如颜色、速度、生命周期等。
 * 在THREEJS中，我们可以使用Points类来创建粒子效果，它能够高效的渲染大量点状几何体。
 */
// 搭建基础粒子效果：
import * as THREE from 'three'
import { ShaderMaterial } from 'three'
const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.z = 5
// 创建渲染器
const renderer = new THREE.WebGLRenderer()
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)
// 添加粒子系统：
// 我们使用BuggerGeometry 来创建粒子的几何体，定义生成的粒子数量为5000；
const particlesGeometry = new THREE.BufferGeometry()
const particlesCouont = 5000;// 粒子数量为5000；
// 2.为每个粒子生成随机位置，在Three.js中用xyz三个坐标来表示一个点的位置，我们使用pisitions数组来存贮所有粒子
// 的位置信息，每个粒子有x,y,z,三个坐标，所以数组的长度就是particlessCount*3
const positions = new Float32Array(particlesCouont * 3)
for (let i = 0; i < particlesCouont; i++) {
    positions[i] = (Math.random() - 0.5) * 10//生成-5到5范围的随机位置。
}
// 3.将位置信息添加到粒子几何体中，通过setAttribute方法将位置信息添加到粒子几何体中，使用BufferAttribute类
// 来创建一个新的属性，属性名称为position，数据类型为Float32Array，每个属性有三个值。
particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
// 4.创建粒子材质，通过PointMaterial类来创建粒子的材质，设置粒子的颜色和尺寸
const particlesMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.1,//粒子尺寸为0.1
})
// 5.创建粒子系统，通过Points类来创建粒子系统，将例子几何体和粒子材质传入到构造函数中
const particles = new THREE.Points(particlesGeometry, particlesMaterial)
// scene.add(particles)
renderer.render(scene, camera);
// 动画效果：让粒子旋转起来

// 个性化粒子效果
// 1.粒子颜色渐变
// 通过自定义顶点着色器和片段着色器，可以为每个粒子赋予独特的的颜色。
// 我们将PointsMaterial类替换为ShaderMaterial并在着色器中为粒子赋予渐变色。
const particlesShaderMaterial = new ShaderMaterial({
    vertexShader: `
    varying vec3 vColor;
    void main() {
      vColor = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = 4.0;
    }
  `,
    fragmentShader: `
    varying vec3 vColor;
    void main() {
      gl_FragColor = vec4(vColor, 1.0);
    }
  `,
})
const colorfulParticles=new THREE.Points(particlesGeometry, particlesShaderMaterial);
scene.add(colorfulParticles)
renderer.render(scene, camera);
function animate() {
    requestAnimationFrame(animate)
    colorfulParticles.rotation.y += 0.002;
    renderer.render(scene, camera)
}
animate()