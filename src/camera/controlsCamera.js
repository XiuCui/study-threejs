import * as THREE from "three"
import {OrbitControls} from "three/examples/jsm/controls/OrbitControls.js"
// 常见的相机控件
// Three.js提供了一些非常强大的相机控制器，用于增强用户与3D场景的交互。这些控件一般会利用鼠标、触控板
// 等输入设备，允许用户旋转、缩放、平移相机。
// OrbitControls OrbitControls是Three.js中最常用相机空间之一。它允许用户绕着一个目标点进行旋转、缩放
// 和移动，适用于大多数需要相机交互的场景。
// 用法：
// 先在场景中创建一个立方体，作为OrbitControls的目标点。
const second = () => {


    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer()
    renderer.setSize(window.innerWidth, window.innerHeight)
    document.body.appendChild(renderer.domElement);
    camera.position.set(0, 0, 5)
    const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 })
    const cube = new THREE.Mesh(geometry, material)
    scene.add(cube)
    function render() {
        renderer.render(scene, camera)

    }
    render()

    // 接着我们引入一个坐标系辅助，用于等会操作时更好的观察变化
    const axesHelper=new THREE.AxesHelper(5)
    scene.add(axesHelper)
    // 3.最后引入相机控制器。相机控制器不能直接通过THREE.OribitControls()的方式引入，
    // 创建一个控制器
    const controls=new OrbitControls(camera,renderer.domElement)
    // debugger;
    // 更新控件
    controls.update()
    // 添加事件监听器，在控件变化时重新渲染；
    controls.addEventListener("change",render)
}
export default second;