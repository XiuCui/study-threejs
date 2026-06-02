import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
const scene = new THREE.Scene();//创建一个场景
scene.background = new THREE.Color(0x00ffff)
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.set(0, 0, 5)
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
// 添加一个环境光，增强场景的整体亮度
const ambientLight = new THREE.AmbientLight(0xffffff)
scene.add(ambientLight)
// 创建并添加一个立方体
const geometry = new THREE.BoxGeometry()
const originalColor = 0x00ff00;
const material = new THREE.MeshStandardMaterial({ color: originalColor })
const cube = new THREE.Mesh(geometry, material)
cube.position.set(0, 0, 0)
scene.add(cube)
renderer.render(scene, camera)
// 创建射线投射器
// 创建一个摄线投射器对象raycaster和一个二维向量mouse，用于存储鼠标位置。
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2()
// 鼠标移动事件处理：
// 定义一个函数，用于处理鼠标移动事件，将鼠标在画布上的位置转换为归一化设备坐标（NDC），范围在-1到1之间。
function onMouseMove(event) {
    mouse.x = (event.clientX / renderer.domElement.offsetWidth) * 2 - 1;
    mouse.y = -(event.clientY / renderer.domElement.offsetHeight) * 2 + 1;
}
// 动画循环和渲染
// 定义一个animate函数，用于执行动画循环在这个循环中：
// 使用raycaster.setFromCamera方法，根据相机和鼠标位置设置射线投射器
// 使用raycaster.intersectObjects方法，检测射线与场景中物体的交点。
// 如果之前有物体被选中，但现在鼠标移开了，就回复其原始颜色。
// 如果有新物体被选中，则改变其颜色。
// 使用renderer.render方法渲染场景和相机。
let previousIntersected = null;
function animate() {
    requestAnimationFrame(animate)
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(scene.children, true)
    if (previousIntersected && (!intersects.length || previousIntersected !== intersects[0].object)) {
        previousIntersected.material.color.setHex(originalColor)
        previousIntersected = null;
    }
    if (intersects.length > 0) {
        const intersectedObject = intersects[0].object
        if (intersectedObject !== previousIntersected) {
            intersectedObject.material.color.setHex(0xff0000)
            previousIntersected = intersectedObject;
        }
    }
    // console.log(previousIntersected, intersects);
    renderer.render(scene, camera);
}
animate()
renderer.domElement.addEventListener('mousemove', onMouseMove,false)

/**
 * 射线投射和物体相交
 * raycaster。setFromCamera(mouse,camera)
 * const intersects=raycaster.intersectObjects(scene.children,true)
 * raycaster.setFromCamera(mouse,camera);这行代码使用Raycaster对象来设置一个条从相机出发，通过鼠标位置的射线。
 * mouse时鼠标位置的归一化设备坐标，camera是场景中的相机对象。我们在onMouseMove函数中获取了鼠标位置，并且
 * 将其转换为归一化设备坐标，范围为[-1,1]
 * const intersects=raycaster.intersectobjects(scene.children,true):这行代码检测射线与场景中所有子物体的交点。
 * intersectObjects方法返回一个包含交点信息的数组。如果射线与任何物体相交，这些信息将被用来处理后续的逻辑。
 */