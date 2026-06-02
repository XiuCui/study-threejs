/**
 * 创建交互式GUI调试界面
 * 简介
 * 在3D图形编程中，交互式图形用户界面GUI是一个非常重要的组成部分。它不仅能帮助开发者调试和优化3D场景，
 * 也能增强用户体验。在Three.js中，GUI库通常用于实时调整3D图形的参数，比如几何体的属性、光照的强度和颜色等。
 * GUI的API介绍
 * Three.js的GUI通常是通过dat.GUI库实现的，他是一个功能强大的javaScript GUI框架，允许开发者轻松创建
 * 按钮、滑块、复选框等界面元素，并能实时控制THree.js中的对象。data.GUI的常用API包括：
 * gui.add(object,property,min,max) 将一个属性添加到GUI面板中，可以设置滑块的最小值和最大值。
 * gui.addColor(object,property)为一个颜色属性添加颜色控制器。
 * gui.addFolder(name)将一组相关控件分组在一个文件夹中，便于管理。
 * gui.open()/gui.close()控制GUI面板的显示与隐藏。
 * 创建立方体属性的GUI
 * 引入GUI库
 * npm install dat.gui
 */
import * as dat from 'dat.gui'
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls"
const scene=new THREE.Scene()
const camera=new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000)
camera.position.z=5;
const renderer=new THREE.WebGLRenderer()
renderer.setSize(window.innerWidth,window.innerHeight)
document.body.appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement)
controls.enableDamping=true;
const geometry=new THREE.BoxGeometry(2,2,2)
const material=new THREE.MeshStandardMaterial({color:0x00ff00})
const cube=new THREE.Mesh(geometry,material)
scene.add(cube)
const ambientLight=new THREE.AmbientLight(0xffffff)
scene.add(ambientLight)
const direcitonalLight=new THREE.DirectionalLight(0xffffff)
direcitonalLight.position.set(0,10,0);
scene.add(direcitonalLight)
const gui=new dat.GUI()
// 准备控制参数的对象
// 为了通过GUI控制立方体的属性，我们需要定义一个控制对象，用于保存所有需要调试的参数
const cubeParams={
    rotationX:cube.rotation.x,//控制立方体x轴旋转
    rotationY:cube.rotation.y,//控制立方体y轴旋转
    color:cube.material.color.getHex(),//控制立方体颜色
}
/**
 * 1.rotationX和rotationY
 *    他们的初始值为cube.rotationX和cube.rotationY，表示立方体在X轴和Y轴的旋转角度。
 *    GUI控件将通过绑定这些参数，实时修改立方体的旋转状态。
 * 2.color 
 *    使用cube.material.color.getHex()获取立方体的颜色值十六进制
 *    通过GUI的颜色选择器，用户动态修改颜色。
 * 为控制参数添加GUI控件
 * 使用gui.add()和gui.addColor()方法为这些属性添加GUI控件。
 */
// 添加旋转角度控制滑块
gui.add(cubeParams,"rotationX",0,Math.PI*2).onChange((value)=>{
    cube.rotation.x=value;
})
gui.add(cubeParams,"rotationY",0,Math.PI*2).onChange((value)=>{
    cube.rotation.y=value;
})
// 添加颜色选择器
gui.addColor(cubeParams,"color").onChange((value)=>{
  cube.material.color.setHex(value)
})
/**
 * gui.add(cubeParams,"rotationX",0,Math.PI*2):
 * 第一个参数是目标对象，即cubeParams对象。
 * 第二个参数是目标属性名，即rotationX。
 * 第三个和第四个参数是滑块的最小值和最大值，表示X轴旋转的角度范围。
 * onChange的作用
 * onChange是一个回调函数，在滑块值变化的时候触发
 */
function animate(){
    requestAnimationFrame(animate)
    controls.update()
    renderer.render(scene,camera)
}
animate()
