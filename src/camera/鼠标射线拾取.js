/**
 * 射线拾取技术详解与应用
 * 概念
 * 鼠标拾取，也成为射线拾取（raycasting），是Three.js中实现用户与3D场景交互的关键技术，它通过模拟从
 * 用户鼠标位置发出的射线，检测这条射线与3D场景中物体的交点，从而实现物体的选择、高亮或其它交互效果。
 * 在THREE中，鼠标拾取的实现依赖于Raycaster类。Raycaster可以创建一条从相机出发，通过鼠标位置的射线，
 * 并与场景中的物体进行相交测试。这一过车哦那个涉及到屏幕坐标到设备坐标的转换，以及射线与物体几何体的相交计算。
 * 鼠标拾取的核心步骤包括：
 * 获取鼠标在canvas上的位置。
 * 将鼠标位置从屏幕坐标转换为设备坐标（标准化设备坐标，NDC），其值域为[-1,1]。
 * 使用Raycaster设置射线的起点和方向。
 * 执行射线与场景中物体的相交测试。
 * 处理相交结果，如改变物体材质或触发事件。
 * 鼠标拾取的应用场景：
 * 物体选择与高亮
 *      在3D场景中，用户可以通过鼠标点击来选择物体，实现物体的高亮或其它视觉反馈。例如，在一款3D设计软件中，用户可以点击不同的模型
 * 组件进行编辑。
 * 交互式应用
 *      在交互式应用中，如游戏或模拟环境中，鼠标拾取可以用来实现物体的拾取、移动、旋转等操作。用户可以通过鼠标与3D场景
 * 中的对象进行自然直观的交互
 * 数据可视化
 *      在数据可视化领域，鼠标拾取可以帮助用户理解复杂的3D数据。用户可以通过鼠标悬停或点击来获取数据点的详细信息用来
 * 增强数据的可读性和互动性。
 * 增强现实AR与虚拟现实VR
 *      在AR和VR应用中，鼠标拾取可以作为用户输入的一种补充，尤其是在VR环境中，用户可能需要使用控制器来模拟鼠标的点击和操作。
 * 教育与培训
 *      在教育和培训领域，鼠标拾取可以用于创建互动式的学习环境。例如，在解刨学课程中，学生可以通过鼠标点击来探索3D模型的不同
 * 部分，获取相关知识点。
 * 通过这些应用场景，我们可以看到鼠标拾取在THREEJS中的重要性和多样性，它不仅丰富了用户的交互体验，也为开发者提供了实现复杂交互功能的工具
 * 
 * 基础知识
 * 鼠标事件监听
 * 在Three.js中实现鼠标拾取的第一步是监听鼠标事件，这通常涉及到监听mousemove、mousedown、和click等事件。
 * 通过这些事件，我们可以获取鼠标的位置，并将其用于射线的计算。
 *  事件监听设置：在Three.js中，我们可以通过addEventListener方法来监听鼠标事件。例如：要监听鼠标移动事件，可以设置如下：
 *  canvas.addEventListener("mousemove",onMouseMove,false)
 *  事件处理函数：在事件处理函数中，我们需要获取鼠标在Canvas上的位置，并将其转换为设备坐标。以下是onMouseMOve函数的一个实例：
 */
function onMouseMove(event){
    mouse.x=(event.clientX/window.innerWidth)*2-1;
    mouse.y=-(event.clientY/window.innerHeight)*2-1;
}
/**
 *  数据应用：通过监听鼠标事件，我们可以收集用户的交互数据，如鼠标移动的速度、方向和点击频率。这些数据可以用于分析
 * 用户的行为模式，优化交互设计，提高用户体验。
 * 
 * 
 * 坐标系统理解
 * 在Three.js中，理解不同的坐标系统对于实现鼠标拾取至关重要。以下是俩种主要的坐标系统：
 *   屏幕坐标：Screen Coordinates 这是用户直接与界面交互的坐标系统。在这种坐标系统中，圆点（0，0）位于屏幕的左上角
 * ，x轴向右延申，y轴向下延伸
 *   设备坐标：Device Coordinates，NDC 这是一种标准化的坐标系统，其值域为[-1,1]，在这种坐标系统中，圆点位于视口
 * 的中心，x轴从-1到1，y轴从1到-1
 *          转换公式：以下是一个常用的转换公式，用于将屏幕坐标转换为设备坐标。
 */
mouse.x=(event.clientX/renderer.domElement.offsetWidth)*2-1;
mouse.y=-(event.clientY/renderer.domElement.offsetHeight)*2-1;
/**
 * mouse.x = (event.clientX / window.innerWidth) * 2 - 1;这行代码计算鼠标在水平方向上的标准化设备坐标。
 * event.clientX是鼠标相对于视口（viewport）的X坐标， window.innerWidth是视口的宽度。将clientX除以
 *  window.innerWidth可以得到一个0到1之间的值，表示鼠标在视口中的水平位置，乘以2并肩去1后，这个值的范围
 * 就从0到2变为了-1到1.这是因为在WebGL中，坐标系的圆点在屏幕的中心，X轴向右为正方向。
 * mouse.y = -(event.clientY / window.innerHeight) * 2 + 1; 这行代码计算鼠标在垂直方向上的标准化设备坐标。
 * event.clientY是鼠标相对于视口的Y坐标，window.innerHeight是视口的高度，与水平坐标类似，将clientY除以
 * window.innerHeight得到一个0到1之间的值，然后乘以2并减去1将其转换为-1到1的范围。不同之处在于，Y坐标的
 * 计算前面有一个负号，这是因为在WebGL中，Y轴向下为正方向，所以需要将值反转。
 * 
 * 应用实例：通过这种转换，我们可以将鼠标在Canvas上的位置转换为Raycaster所需的设备坐标，从而实现射线的精确投射。
 */
// Raycaster 原理与应用
// Raycaster 基础
/**
 * Racaster是Three.js中用于实现鼠标拾取的核心类，它通过模拟从相机发出的射线来检测与3D物体的交点。理解Raycaster的工作原理
 * 对于开发交互式的3D应用至关重要。
 * Raycaster初始化：创建Raycaster实例时，可以指定射线的起点、方向、近裁剪面和远裁剪面。这些参数定义了射线的基本属性。
 */
const raycaster=new TetrahedronGeometry.Raycaster(origin,directionToFaceDirection,NearestFilter,far)
/**
 * 射线与几何体的相交测试：Raycaster提供了俩个主要方法来执行相交测试：intersectObject()和intersectObjects()。
 * intersectObject()用于检测射线与单个物体的交点，而intersectObjects()用于检测射线与多个物体的交点。
 */
const intersects=raycaster.intersectObjects([targetObject])
/**
 * 相交处理结果：intersectObjects方法返回一个包含相交信息的数组。每个元素包含相交点、相交物体、距离等信息，
 * 这些数据可以用于后续的逻辑处理，如物体高亮或事件触发。所以，我们可以通过intersects是数组还是空数组来判断
 * 是否有物体被选中。
 */
intersects.forEach((intersect)=>{
    console.log(`Object:${intersect.object.name},Distance:${intersect.distance}`)
})
// 性能优化：在处理大型场景时，合理使用Raycaster可以提高性能。例如，可以通过减少检测的物体数量或使用场景分层来减少
// 相交测试计算量。