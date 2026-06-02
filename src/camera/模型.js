/**
 * 模型
 * Three.js支持多种3D模型格式，每种格式有其独特的优势和使用场景。根据项目的需求，选择合适的格式可以提高开发效率和
 * 用户体验。
 * 支持的模型及特点
 * 1.GLTS/GLB（推荐使用）
 * GLTF（GL Transmission Format）是一个基于JSON的开放格式，而GLB则是其二进制版本。它被设计为3D模型和场景的标准格式
 * ，包含模型的几何信息、材质、纹理、动画等。GLTF/GLB被广泛应用于游戏、虚拟现实、增强现实等领域，尤其适合Web环境。
 * 优点：
 *  高效的加载和渲染性能：GLTF采用了优化的文件结构，支持并行加载，提高了加载速度。GLB格式将所有资源（如纹理、网格数据
 * 等）打包成一个文件，进一步优化了网络传输。
 *  完整的功能支持：支持纹理、材质、动画、骨骼、灯光等多种3D功能。GLTF甚至支持骨骼动画，适合用来展示动态的3D模型
 *  开源且广泛支持：GLTF是一个开放标准，得到了各大3D软件和平台的支持。
 * 缺点：
 *  相对复杂的格式：相比OBJ等格式，GLTF的文件结构稍显复杂，尤其是对于不熟悉JSON的开发者来说，理解起来可能需要一些时间。
 *  兼容性问题：尽管支持越来越广泛，但在一些老旧浏览器或平台上，可能存在一定的兼容性问题。
 * 适用场景：
 * GLTF/GLB格式非常适合用于Web平台，尤其是在需要高效加载和渲染的场景下。例如：
 * Web游戏：需要实时加载并展示大量3D模型时，GLTF/GLB时理想选择。
 * 虚拟现实VR和增强显示AR：GLTF格式能够高效加载并实时渲染大规模的3D场景，适合应用于VR和AT项目
 * 3D数据可视化：当需要展示复杂的数据集（如建筑设计、机械设计等）时，GLTF/GLB格式可提供清晰，流畅的展示效果
 * 2.OBJ
 * 简介
 * OBJ是一种较为简单的3D模型文件格式，通常包含模型的几何数据（顶点，边，画）。它不包含材质数据，通常需要与MTL文件
 * 一起使用，以定义材质属性。OBJ 格式历史悠久，兼容性好，广泛应用于多种 3D 软件。
 * 优点：
 *   简单易用：OBJ 文件格式结构简单，易于理解和解析。它是 3D 模型中最基本的格式之一，适合初学者。
 *   广泛兼容：OBJ 被大多数 3D 软件支持，包括 Blender、Maya、3ds Max 等，适用于多种工作流。
 * 缺点：
 *   加载效率较低：OBJ 文件通常比 GLTF 更大，且加载时可能需要解析多个文件（例如材质文件），导致加载速度较慢
 *   功能有限：OBJ 只支持基本的几何数据，无法支持动画、骨骼或复杂的材质效果。
 * 适用场景：
 *  OBJ 格式适合用于静态模型的展示，尤其是在对加载性能要求不高、且不需要动画和复杂材质的项目中。例如：
 * 静态展示：适用于展示物体模型、建筑模型等静态对象。
 *  3D 打印：OBJ 格式通常是 3D 打印中的标准格式，适用于原型制作和设计验证。
 * . STL
简介：
STL（STereoLithography）格式是一种广泛用于 3D 打印的文件格式，主要存储三维模型的几何数据（顶点和法线）。STL 格式通常不支持材质、纹理或动画，主要用于静态物体的表示。

优点：
简单直观：STL 格式简单，易于生成和解析，适合用于 3D 打印和原型开发。
广泛应用：STL 是 3D 打印领域的标准格式，广泛应用于工业设计和制造业。
缺点：
不支持材质和纹理：STL 文件不支持材质和纹理，不能用于真实感渲染。
不支持动画：STL 格式只适用于静态物体，无法存储动画或其他动态效果。
适用场景：
STL 格式非常适合用于 3D 打印、原型设计和工程设计，但不适合用于 Web 渲染或游戏开发。例如：

3D 打印：STL 格式是 3D 打印机接受的标准格式，广泛应用于制造业和原型设计。
工业设计：STL 格式适用于设计产品原型、测试零件的物理性能等。
5. Collada (.dae)
简介：
Collada 是一个基于 XML 的开放文件格式，主要用于交换 3D 数据，支持动画、物理模拟等特性。它被多个 3D 软件广泛支持，如 Blender、Maya、3ds Max 等。

优点：
支持动画和物理模拟：Collada 格式能够存储模型的动画、物理属性和材质信息，适合用于更复杂的 3D 场景。
开放标准，广泛支持：Collada 是一个开放标准，支持多种 3D 工具和引擎，适合进行多平台数据交换。
缺点：
文件体积较大：Collada 文件通常较大，尤其是在存储大量动画和物理信息时，加载时可能会比较缓慢。
性能较差：相比 GLTF，Collada 格式的加载性能较差，尤其在 Web 上表现不如预期。
适用场景：
Collada 格式适用于需要存储动画、物理模拟和材质的复杂项目，但在 Web 环境中使用时需要注意加载性能问题。例如：

跨平台数据交换：Collada 适用于不同平台、软件间的数据交换，常用于多引擎开发场景。
动画与物理模拟：在需要精细控制动画和物理模拟效果的场景下，Collada 格式可以提供更多的灵活性。
 */

// 如何导入模型
// 准备模型文件：需要准备一个GLTF或GLB模型文件可以从 Sketchfab（https://sketchfab.com） 或其他模型资源网站下载。
// 创建基础场景
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader'
import { AnimationMixer } from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Raycaster } from 'three';
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x00ffff)
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.set(0, 1, 3)
const renderer = new THREE.WebGLRenderer()
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)
// const light = new THREE.DirectionalLight(0xffffff, 1)
const light=new THREE.PointLight(0xffffff, 200)

light.position.set(-5, -5, 5)
scene.add(light);
const controls=new OrbitControls(camera,renderer.domElement)
controls.update()
// renderer.render(scene, camera)
// 加载GLTF/GLB模型
// 1 安装GLTFLoader；
// 使用GLTFLoader加载模型
const loader = new GLTFLoader();
let mixer;
const clock = new THREE.Clock(); // 用于计算动画时间
// 加载模型
loader.load('/public/gltf/cesiumMan.gltf',//模型路径
    (gltf) => {
        // 加载成功回调
        const model = gltf.scene;
        // debugger;
        // model.position.set(0, 0, 0); // 设置模型位置
        // model.scale.set(0.5, 0.5, 0.5); // 缩放模型大小
        scene.add(model)
        // 关键：检查并播放动画
        if (gltf.animations.length > 0) {
            // 初始化动画混合器
            mixer = new AnimationMixer(model);
            // 播放第一个动画（可指定动画名：gltf.animations.find(anim => anim.name === 'walk')）
            const action = mixer.clipAction(gltf.animations[0]);
            action.play(); // 启动动画
            console.log('动画数量：', gltf.animations.length);
            console.log('动画名称：', gltf.animations[0].name);
        } else {
            console.warn('模型中没有动画数据！');
        }
    },
    (xhr) => {
        // 加载进度回调
        console.log(`模型加载进度：${xhr.loaded / xhr.total * 100}%`)
    },
    (error) => {
        // 加载失败回调
        console.log('模型加载出错', error)

    }
)

const raycaster = new Raycaster();//创建鼠标拾取射线
 const mouse = new THREE.Vector2();//记录鼠标位置
 function onMouseClick(event){
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
 }
renderer.domElement.addEventListener("click",onMouseClick,false)

function animate() {
    requestAnimationFrame(animate)
    raycaster.setFromCamera(mouse, camera);//设置鼠标点与相机形成的射线
    const intersects=raycaster.intersectObjects(scene.children,true)
    // console.log(intersects)
    if(mixer){
        mixer.update(clock.getDelta());
    }
    if(intersects.length>0){
        console.log(intersects[0].object.name)
        intersects[0].object.material.color.set(0xff0000)
    }else{
        scene.children.forEach(child=>{
            // debugger
        })

    }
    renderer.render(scene, camera)
}
animate()