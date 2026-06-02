/**
 * 用Three.js实现描边发光效果
 * 简介
 * 描边效果Outline Effect是指在物体的轮廓周围添加一条明显的边框线条，是的物体在三维场景中更加突出，
 * 易于被辨识。这种效果尝尝用于高亮显示某些物体、增强可视化效果，或在交互界面中标识选中的物体。
 * 特点：
 * 1.突出物体：通过加上轮廓线，是物体在复杂的场景中更加显眼。
 * 2.增强可见性：即使物体的材质或颜色不显眼，描边也能帮助其显现。
 * 3.视觉美感：合适的描边效果可以提升画面的美感，特别是在强调某些元素时。
 * 使用场景：
 * 交互式场景：当用户点击选中物体时，常常会添加描边效果来明确表示当前选择。
 * 游戏中的高亮：在角色、敌人或物品周围添加描边效果，帮助玩家快速识别目标。
 * 核心api介绍
 * 在three.js中，描边效果的核心API主要通过OutlinePass来实现。OutlinePass是一个后处理效果，它可以为物体添加描边
 * 下面是该API的核心部分以及常用配置项。
 * EffectComposer
 * EffectComposer是一个非常重要的类，用于执行后处理效果（Post-processing)。后处理效果是指在渲染场景后，
 * 应用一些图像处理效果，例如模糊、色调调整、描边效果等，这些效果通常是在图像渲染完成后在进行的。
 * 基本概念
 * 后处理效果：这些效果通常是指在渲染图象后，对图像进行额外的图像处理，以增强视觉效果。
 * 渲染顺序：你可以通过EffectComposer控制多个效果的顺序。每个后处理效果都会在图像渲染的不同阶段进行操作。
 * 渲染目标：EffectComposer会将渲染的内容首先绘制到一个帧缓冲中，然后再对这个缓冲区中的图像进行处理。
 * 作用
 * 组合多个后处理效果：你可以将多个效果（例如描边，模糊等）组合到一起，在最终渲染中应用。
 * 控制后处理的顺序：后处理效果按顺序应用，允许你控制每个效果的优先级。
 * 实现复杂的图像处理：你可以将简单的渲染分解为多个步骤，每一步都可以应用不同的图像效果，组合起来就能产生复杂
 * 的视觉效果。
 * 使用流程
 * 创建EffectComposer实例
 * 
 */
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { OutlinePass } from 'three/examples/jsm/postprocessing/OutlinePass.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
const scene=new THREE.Scene()
scene.background=new THREE.Color(0x000000);
const camera=new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000)
camera.position.z=5;
const renderer=new THREE.WebGLRenderer({antialias:true})
renderer.setSize(window.innerWidth,window.innerHeight)
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement)
const composer=new EffectComposer(renderer)
// 添加渲染通道Pass
// 每个后处理效果都被称为一个Pass,你可以将多个Pass添加到EffectComposer中。常见的Pass包括RenderPass和OutlinePass，
// 他们分别用来渲染场景和实现描边效果。
// 通过comoposer.addPass()将不同的后处理效果添加到EffectComposer中
// 添加RenderPass，用于渲染场景
composer.addPass(new RenderPass(scene,camera))

// 创建并添加OutlinePass，用于描边效果
const outlinePass=new OutlinePass(
    new THREE.Vector2(window.innerWidth,window.innerHeight),
    scene,
    camera
)
outlinePass.edgeStrength=10//设置描边强度
outlinePass.edgeGlow=0.5//设置描边发光强度
outlinePass.edgeThickness=3.0//设置描边宽度
outlinePass.visibleEdgeColor.set('#fff')//设置描边颜色
outlinePass.hiddenEdgeColor.set('#000')//设置隐藏的描边颜色
composer.addPass(outlinePass)
// 执行渲染
// 在渲染过程中，EffectComposer会按顺序执行所有添加的Pass，并渲染最终的效果。你只需要在渲染循环中调用comopser.render()即可。
// 使用EffectComposer渲染场景，执行所有Pass
composer.render();

// 创建三个发光立方体
const cubes=[]
const colors=[
    {color:0x00ff00,intensity:1.5},
    {color:0x0000ff,intensity:15},
    {color:0xffff00,intensity:2.5},
]
colors.forEach((colorInfo,index)=>{
    const geometry=new THREE.BoxGeometry(1,1,1)
    const material=new THREE.MeshBasicMaterial({
        color:colorInfo.color
    })
    const emissiveMaterial=new THREE.MeshStandardMaterial({
        color:colorInfo.color,
        emissive:colorInfo.color,
        emissiveIntensity:colorInfo.intensity,
        transparent:true,
        opacity:0.8
    })
    const cube=new THREE.Mesh(geometry,[material,material,material,material,emissiveMaterial,material])
    const totalCubes=colors.length;
    cube.position.x=(index-(totalCubes-1)/2)*5
    scene.add(cube)
    cubes.push(cube)
})
// 添加光源
const ambientLight=new THREE.AmbientLight(0xffffff,0.5);
scene.add(ambientLight);
const pointLight=new THREE.PointLight(0xffffff,1,100);
pointLight.position.set(0,0,10);
scene.add(pointLight);


// 添加UnrealBloomPass实现发光效果
// UnrealBloomPass是Three.js中的一个后去处理效果，用于实现类似虚幻发光的效果。它通过增强场景中亮度较高的部分
// 创造出炫光和发光的视觉效果。
// UnrealBloomPass参数：
// resolution：渲染目标的分辨率，通常是浏览器窗口的宽度和高度。
// strength：发光的强度，数值越大，发光效果越强烈。
// radius：发光的扩展范围，数值越大，发光效果越模糊。
// threshold：定义了那些像素会被视为发光。较低的值会使更多的像素被认为是发光的，产生更强的发光效果。
const bloomPass=new UnrealBloomPass(new THREE.Vector2(window.innerWidth,window.innerHeight),
3.0,//发光强度
0.4,//发光范围
0.85//发光阈值
)
composer.addPass(bloomPass)
function animate(){
    requestAnimationFrame(animate)
    cubes.forEach((cube,index)=>{
        cube.rotation.x+=0.01*(index+1)
        cube.rotation.y+=0.01*(index+1)
    })
    composer.render()
}
animate()
