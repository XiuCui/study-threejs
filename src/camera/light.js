// 灯光
// 在Three.js中，灯光是非常重要的元素之一，它能够模拟显示世界中的光照效果，帮着我们打造更加真实的三维场景。
// 灯光的种类和配置方式可以影响整个场景的视觉效果，在不同的应用中，灯光的使用非常关键。
// 灯光概述：
/**
 * Three.js提供了几种常见的光源类型：环境光（Ambient Light）、平行光（Directional Light）、点光源
 * （Point Light）、聚光灯（Spot Light）。每种光源类型都具有不同的光照特性，适用于不同的场景需求。
 * 我们围绕一个球体案例，做灯光的讲解。
 */
import * as THREE from "three"
const third = () => {

    // 创建场景
    const scene = new THREE.Scene()
    // 创建相机：视角45，宽高比，近裁剪面，远裁剪面
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 5;//设置相机位置
    // 创建渲染器
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight)
    document.body.appendChild(renderer.domElement)//将渲染器添加到页面当中
    // 创建球体
    const geomtry = new THREE.SphereGeometry(1, 32, 32)//球体几何体
    // const material = new THREE.MeshBasicMaterial({ color: 0x0077ff })//球体材质，使用标准材质
    const material = new THREE.MeshStandardMaterial({ color: 0x0077ff })//球体材质，使用标准材质--》标准材质不支持光照

    const sphere = new THREE.Mesh(geomtry, material)
    scene.add(sphere)
    renderer.render(scene, camera);
    // 环境光 Ambient Light
    /**
     * 特点：
     *  无方向性：环境光没有特定的方向，照亮所有物体的所有面。
     *  无阴影：环境光不产生阴影，因为他是均匀的、全局的光。
     *  全局光照：他在场景中均匀地影响所有物体，确保没有区域是完全黑暗的。
     *  无法模拟光源的特定效果：由于环境光的均匀性，他无法模拟物体的光照衰减、反射或投影阴影，因此
     * 尝尝与其它类型的光源结合使用
     * 属性： new THREE.AmbientLight(color,intensity)
     * 1.颜色 color
     *  环境光的颜色，通常是一个十六进制颜色值。比如，0xfffff 表示白色光。你也可以设置其它颜色，来模拟不同光源的环境光效果。
     * 2.强度 intensity
     *  环境光的强度，控制环境光的亮度，默认为1，设置为0会导致没有环境光。调整强度可以影响场景整体的亮度
     * 但不会改变场景中光源的方向或阴影效果。
     * 使用方式如下
     */
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.1)//环境光颜色为白色，强度为。5；
    scene.add(ambientLight)
    // renderer.render(scene, camera);
    // 平行光 Directional Light
    /**
     * 平行光类似于太阳光，其平行线是平行的并且没有衰减。它的方向性非常强，通常用于模拟太阳或远处的光源。
     * 平行光可以产生阴影，特别适用于需要光线均匀照射的场景。
     * 特点：
     *  方向性：平行光的光线具有固定的方向，所有物体接收到的光线都是平行的，光线的源头位置并不重要。它
     * 模拟的是远离物体的光源，比如太阳光或星光，这些光源的光线几乎是平行的。
     *  没有衰减：与点光源和聚光灯不同，平行光的强度不会随着距离的增加而衰减。光照强度在整个场景中是均匀的，
     * 无论光源距离物体有多远。
     * 产生阴影：平行光可以产生阴影，适用于需要定向光照的场景。你可以控制阴影的质量、透明度和偏移量等参数
     *  用于模拟自然光：平行光常常用于模拟太阳光、月光或任何远处的恒定光源，他对真个场景照明影响均匀，不会因为
     * 物体的大小或距离而发生变化。
     * 属性 new THREE.DirectionalLight(color,intensity)
     *  颜色（color）： 设置平行光的颜色，可以是一个十六进制的颜色值或 THREE.Color 对象。默认是白色（0xffffff）。
     *  强度（ intensity）： 设置光源的强度，默认为 1。调整这个值可以控制光的亮度。
     */
    const directionalLight = new THREE.DirectionalLight(0xffffff, 10)
    directionalLight.position.set(10, 10, 10);//设置光源的位置
    // scene.add(directionalLight)
    renderer.render(scene, camera)
    /**
     * 点光源 Point Light
     * 特点：
     *  光源位置：点光源从一个特定的位置发出光线，光线向所有方向均匀传播。你可以通过设置
     * 点光源的position属性来定义光源的位置
     *  光照衰减： 点光源的光照强度会随着距离光源的远近而衰减，同行会使用距离衰减模型
     * （如平方反比衰减）来模拟自然界中的光照衰减。它的亮度会随着距离的增加逐渐衰减。
     *  产生阴影：点光源可以产生阴影，这使得场景的光照效果更加立体和真实。通过配置castShadow属性
     * 可以控制是否启用阴影。
     *  全向光照：点光源向四面八方发射光线，照亮周围的物体，适用于模拟小范围的局部光源。
     * 属性： new THREE.PointLight(color,intensity,distance,decay)
     * color:颜色，可以是十六进制颜色值或THREE.Color对象。
     * intensity：设置光源的强度，默认是1，
     * distance：设置光照的缩减范围，光照的强度随着距离增加而减弱，如果设置为0，光源会
     * 无限的照亮场景中所有物体。
     * decay：衰减，控制光照衰减的速率，默认值为2，较大的衰减值会让光照更快的衰减
     * 使用方式如下
     */
    const pointLight = new THREE.PointLight(0xffffff, 300, 0);
    pointLight.position.set(5, 5, 5)
    scene.add(pointLight)
    renderer.render(scene, camera)
    // 点光源和平行光，虽然都可以产生阴影但是我们在使用场景上还是有区别的，从场景考虑
    // 点光源更适合模拟局部光源，比如台灯，蜡烛等。而平行光更适合模拟远处的光源，比如太阳光。
    // 聚光灯 Spot Light
    /**
     * 聚光灯是一个具有方向性的光源，其光线从一个特定的点发射，并且有一个锥形的照射范围。它通常用于模拟舞台灯光、手电筒
     * 汽车头灯等聚焦的光源。与点光源pointLight和平行光不同DirectionalLight，聚光灯具有可调节的照射角度和聚焦范围，并且
     * 可以设置衰减效果。
     * 特点：
     *  1.光源位置与方向：
     *      聚光灯是从一个点发射光线的，通常需要设置光源的位置，并通过target属性指定光源的照射方向。
     *      聚光灯的光线形成一个锥形区域，只有整个区域内的物体能够被照亮。
     *  2.光照范围：
     *      聚光灯的光照范围是可调的，可以通过角度angle来控制光锥的宽度。
     *      你可以设置衰减范围distance和decay，控制光源的影响范围和衰减速率。
     *  3.锥形区域：
     *      聚光灯的光照效果是锥形的，指定了一个内角angle和外交penumbra。
     *          angle控制了光锥的半角。
     *          penumbra孔子和了光锥的边缘模糊成都，值为0到1之间浮动值，0表示边缘清晰，1表示边缘完全模糊
     *  4.光照衰减
     *      与点光源相似，聚光灯也具有衰减效果。随着距离的增加，光源的强度会衰减。
     *      你可以调整衰减距离distance和衰减系数decay，来设置光照的强度范围。
     *  5.阴影
     *      聚光灯可以投射阴影，适合用来创建光照集中在某个区域的效果
     * 属性：new THREE.SpotLight(color,intensity,distance,angle,penumbra,decay)
     * color:光源的颜色，默认白色
     * intensity：光源的强度，默认为1.
     * distance：光源的照射范围，默认为0，表示光源的光照没有限制。
     * angle：光锥的开口角度，单位为弧度。默认值是Math.PI/3（60度）
     * penumbra:光锥边缘的模糊程度，值在0-1之间，0表示锐利的边缘，1便是完全模糊的边缘。
     * decay：控制光照的衰减速率，默认为2
     * 使用方式如下
     */
    const spotLight = new THREE.SpotLight(0xffffff, 300, 0, Math.PI / 3, 0.5, 2)
    spotLight.position.set(10, 10, 10)
    spotLight.target = scene;//设置聚光灯的目标
    scene.add(spotLight)
    renderer.render(scene, camera)
    /**
     * 灯光的属性与配置：
     * 每种光源出了位置和强度外，还有很多可以调整的属性，了解这些属性，有助于我们更好的控制场景中的光照效果。
     * 1.颜色与强度：光源的颜色决定了它照射的光线的颜色，强度决定了光线的亮度。通常，白色光线的强度会影响
     * 场景的亮度，而颜色的改变会影响整体的色调。
     * 调整颜色和强度
     * const directionalLight=new THREE.DirectionalLight(0xffffff,1)//强度为1
     * directionalLight.color.set(0xff0000)//设置光源为红色。
     * 光源通常会随着距离的增加而衰减。点光源和聚光灯都可以设置衰减因子，模拟显示世界中光线衰减的效果。衰减
     * 通常包括常规衰减（距离的平方）和最大衰减距离。
     * 2点光源衰减：
     * const pointLight=new THREE.PointLight(0xffffff,100)//衰减距离为100
     * 3阴影：
     * 某些光源（如平行光、点光源、和聚光灯）能够产生阴影。阴影的产生有助于提高场景的真实感。我们可以设置光源产生阴影的开关、
     * 阴影的强度以及阴影的质量。
     * directionLight.castShadow=true;//开启阴影
     * renderer.shadowMap.enabled=true;//开启渲染器的阴影映射
     * 4.光线投射：
     * 据谷歌你等投射角度可以通过angle和penumbra控制，angle设置聚光灯锥形角度，penumbra用于调整边缘的柔和都。
     * 设置聚光灯投射角度
     * spotLight.angle=Math.PI/4;//设置聚光灯的角度为45度。
     * spotLith.penumbra=0.2;//设置阴影边缘的柔和度
     * 
     * 灯光的进阶应用
     * 除了基础的光照效果外，Three.js 还允许我们使用光源与材质的结合，创造出更加复杂的光影效果。在此部分，我们将介绍一些常见的进阶技巧。

        光照贴图 光照贴图（Lightmap）是一种预计算的光照信息纹理，它可以存储光照、阴影和反射等信息，并将这些信息应用到模型的表面。这种技术常用于静态场景中，特别是在场景的复杂计算（如全局光照、阴影等）较为消耗性能时，通过光照贴图可以大大提高渲染效率。

        HDR 环境光贴图 HDR 环境光贴图（High Dynamic Range environment map）是一种高动态范围的纹理，它包含了更多的亮度和细节，能够真实地模拟环境中的光照效果。HDR 环境光贴图通常用于提供更高质量的反射、光照效果，适用于更真实的图像渲染。

        反射与折射 反射和折射是通过灯光与物体表面相互作用产生的效果。在 Three.js 中，我们可以使用镜面反射或折射来增加场景的真实感。

        光源的动画效果 灯光的动态效果可以通过修改光源的属性（如位置、颜色、强度等）来实现。Three.js 提供了丰富的动画机制，结合光源的属性，可以制作出非常丰富的灯光动态效果。

        常见的灯光动画：

        闪烁效果： 模拟灯光的闪烁，例如模拟霓虹灯或电灯的闪烁。
        渐变效果： 灯光的强度或颜色渐变，模拟灯光的逐渐变亮或变暗。
        移动光源： 让光源在场景中移动，模拟手电筒、车灯等效果。
     */
}
export default third;
