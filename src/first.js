import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"


console.log(THREE)
 const firstFn= ()=>{



    // 创建一个场景
    const scene = new THREE.Scene();
    // 创建一个透视相机:
    // perspective 透视 per贯穿 spective 看 
    // 创建一个透视相机,视角是75度,宽高比是窗口的宽高比,视锥体的近端是0.1,远端是1000,然后将相机的z坐标
    // 设置成5,这样相机就在z轴上离场景5个单位的位置.
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 5

    const canvas = document.createElement('canvas')
    document.body.appendChild(canvas)
    // 创建渲染器 WebGL渲染器,并设置大小.
    const renderer = new THREE.WebGLRenderer({ canvas })
    renderer.setSize(window.innerWidth, window.innerHeight)
    // 处理窗口大小调整.
    window.addEventListener("resize", () => {
        renderer.setSize(window.innerWidth, window.innerHeight)
        camera.aspect = window.innerWidth / window.innerHeight;//重新设置相机的宽高比.
        camera.updateProjectionMatrix();// 更新相机的投影矩阵
    })
    // 创建几何体
    const geometry = new THREE.BoxGeometry();
    // 有了立方体,但是它没有颜色,我们需要给他添加一个材质,这样他才能有颜色.
    // 我们创建一个基本材质,并设置其颜色为绿色,这里的颜色用十六进制表示:
    const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 })

    // 创建网格
    // 在Three.js中,网格(Mesh)是用于渲染场景中可见对象的一个核心概念.它是一个容器对象,将三维物体几何形状(geometry)和
    // 和其表面的材质(material)结合在一起,创建一个可渲染的对象.
    // 网格的构成
    // 几何体geometry:定义了物体的形状,例如球体,立方体,平面等.
    // 材质material:定义了物体的外观,包括颜色,光泽,纹理等.

    // 网格的作用
    // 1.呈现三维物体 网格是场景中可见物体的基础.通过网格,将几何体geometry和材质material绑定在一起,可以在场景中渲染出各种形状和外观的三维物体.
    // 2.管理物体的行为  网格提供了位置,旋转,缩放等属性,可以控制物体在场景中的显示位置,朝向和大小:
    // 位置 position:指定网格在三维空间中的位置.
    // 旋转 rotation:设置网格的旋转角度.
    // 缩放 scale:调整网格的大小.
    // 3.与光线交互  当使用支持光照的材质时(如 MeshStandardMeterial),网格会响应场景中的光照变化,使得物体看起来更加真实.
    // 4.组合复杂对象 通过将多个网格组合在一个,可以创建复杂的物体.例如:一个机器人模型可以由多个部件(头,手,脚)组成,每个部件是一个独立的网格.
    // 5.实现动画和交互 网格对象可以结合Three.js的动画功能（如Object3D的更新），实现动态效果，例如旋转的立方体、跳动的球等。
    // 此外网格还可以用于响应用户交互（如鼠标点击或拖拽）
    // 可以把网格想象成一件衣服：几何体（geometry）是衣服的版型或裁剪，决定衣服的形状。材质（material）是衣服的颜色、质地、，决定衣服看起来是红色丝绸还是黑色棉布。
    // 网格（Mesh）则是穿好衣服的成品，真正展示在场景中的对象。

    // 将几何体和材质组合成一个网格，并将其添加到场景中。
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube)
    // 网格是一个重要的概念，在Three.js中，网格是由几何体和材质组成的。几何体定义了网格的形状，材质定义了网格的外观。
    // 通过上面的代码，我们已经有了场景，相机，渲染器，立方体，材质，网格。接下来我们需要渲染场景，将所有的东西显示到
    // 屏幕上：
    renderer.render(scene, camera)

    // 在Three.js中，动画就是通过不停的更新物体的各种属性（比如位置、大小、角度等），然后把这些变化显示在屏幕上
    // 从而让人觉得它在动。
    // 动画的基本要素：
    /**
     * 1.时间：
     *      动画本质上是随时间变化的视觉效果。时间在动画中起到决定性作用，控制着变化的速度和节奏。
     *      在Three.js中，通常通过每帧的时间间隔（delta time）来平滑地更新动画。
     * 2.关键帧 Keyframes：
     *      关键帧是描述动画中某一特定时间点状态的数据集合
     *      通过插值算法计算关键帧之间的过渡效果（称为补间），使动画更流畅。
     * 3.插值 Interpolation：
     *      动画系统通过插值算法计算关键帧之间的变化。例如，从位置（0，0，0）平滑移动到位置（10，10，10）。
     *      常用插值方式包括线性插值（线性变化）和缓动插值（如加减速或减速效果）。
     * 4.帧率 Frame Rate：
     *      帧率使动画每秒渲染的帧数（FPS).高帧率能带来更流畅的动画体验，THree.js默认帧率由requestAnimationFrame控制
     * 与浏览器刷新率保持一致（通常为60FPS）。
     */
    // 通常，我们会使用requestAnimationFrame函数来创建一个动画循环，这样可以确保动画在浏览器的每一帧都会更新
    function animate() {
        cube.rotation.x += 0.01
        cube.rotation.y += 0.01
        renderer.render(scene, camera)
        requestAnimationFrame(animate)
    }
    animate()


    // import * as  THREE from "three"

    // const camera=new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    // Three.js中的相机概念
    // 在3D场景中，相机扮演者“观察者”的角色，他决定了我们从哪里观察场景以及看到的画面效果。
    // 在Three.js中，相机使不可获取的核心组成部分之一。
    // 在现实中，我们用眼睛观察仕杰，而在计算机生成的虚拟世界中，相机就是眼睛，它负责定义：
    /**
     * 1.从哪个位置观察场景
     * camera.position(x,y,z);
     * x 决定相机在左右方向上的位置。
     * y 决定相机在上下方向上的位置。
     * z 决定相机在前后方向上的位置。
     * 2，观察到方向
     * 假如你站在房间门口，但背对着房间，你就看不到房间里的东西了。因此，相机不仅由位置，还需要方向，
     * 它定义了你在看向那里。
     * 在Three.js中，你可以用camera.lookAt(x,y,z)来设置相机的观察方向。比如：
     * camera.lookAt(0,0,0);这表示相机会盯着（0，0，0）这个点，也就是场景的中心。
     * 3.可视范围（近裁剪面到远裁剪面之间的区域）
     *  近裁剪面：决定了你能看到的最近距离，离你太近的东西是看不到的。
     *  远裁剪面：决定了你能看到的最远距离。离你太远的东西也是看不到的。在Three.js中，你可以通过设置相机的near和far参数来定义这个范围：
     * 也就是 const camera= new THREE.PersepectiveCamera(75,aspect,near,far)
     * 
     * 所以相机简单理解就是：
     *  位置：相机站在那里观察场景。
     *  方向：相机看向场景的那个方向。
     *  范围：相机能看到的最近和最远的距离。
     * 在Three.js中相机是从THREE.Camera基类扩展出来的对象，通常我们使用的相机有俩种主要类型：
     * 透视相机（PerspectiveCamera）：模拟人眼的真实视觉效果。正交相机（OrthographicCamera）：适用于平行投影的
     * 效果，常用于2D场景或技术绘图。
     * 
     * 
     * 
     */
    let fov = 75;
    let aspect = window.innerWidth / window.innerHeight;
    let near = 0.1;
    let far = 1000;
    const camera1 = new THREE.PerspectiveCamera(fov, aspect, near, far);
    /**
     * fov:视场角 （Field of view),表示上下方向的视角范围，单位为度数。常用值在45到75之间。视场角定义了
     * 相机的视野大小，视场角越大，能看到的范围越广，但物体会显得更小，更扁。
     * aspect:宽高比（aspect ratio),通常设置为画布的宽度/高度。如果宽高比设置不正确，图像会被拉伸或压缩
     * near：近裁剪面（near clipping plan）摄像机能看到的最近距离。
     * far：远裁剪面（far clipping plan）摄像机能看到的最远距离
     */
    camera.position.set(0, 1, 5)//将相机放到位置（0，1，5）
    camera.lookAt(0, 0, 0);// 让相机朝向场景中心。

    // 相机的控制：
    // 1手动控制：空过键盘或鼠标时间动态改变相机的位置，例如：
    document.addEventListener("keydown", (event) => {
        switch (event.key) {
            case "ArrowUp":
                camera.position.z -= 0.1
                break;
            // .... 上下左右
        }
    })

    // 2。使用OrbitControls
    // OrbitCOntrols是Three.js提供的常用相机控制工具，可以通过鼠标轻松实现旋转，缩放，平移等功能。
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true;//开启惯性


}




export default  firstFn