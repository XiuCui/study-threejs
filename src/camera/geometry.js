import * as THREE from 'three'
/**
 * 常见几何体geomtry
 * 包括立方体、球体、圆柱体、平面、圆环、圆锥体等。几何体是构建3D模型的
 * 基础元素，通过不同的几何体可以创建出各种形状的物体
 * 1.BoxGeometry 立方体几何体
 * THREE.BoxGeometry(width, height, depth, widthSegments, heightSegments, depthSegments)
 * 参数：
 * width: 立方体的宽度（默认为1）
 * height: 立方体的高度（默认为1）
 * depth: 立方体的深度（默认为1）
 * widthSegments: （水平）宽度的分段数（默认为1）
 * heightSegments: （垂直）高度的分段数（默认为1）
 * depthSegments: 深度的分段数（默认为1）
 * 
 */
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000);
camera.position.z=5;

const renderer=new THREE.WebGLRenderer();
document.body.appendChild(renderer.domElement);
const geometry=new THREE.BoxGeometry(5,5,5)//创建一个宽为5，高为5，深为5的立方体
const material=new THREE.MeshStandardMaterial({color:0x00ff00});//创建支持灯光的绿色材质
const cube=new THREE.Mesh(geometry,material);//将几何体和材质组合成网格物体
scene.add(cube);
renderer.render(cube,camera);
// SphereGeometry 球体几何体
// THREE.SphereGeometry(radius, widthSegments, heightSegments, phiStart, phiLength, thetaStart, thetaLength)
/**
 * 参数：
 * radius: 球体的半径（默认为1）
 * widthSegments: 球体的经度分段书，越大越平滑（默认值为8）
 * heightSegments: 球体的维度分段书（垂直）高度的分段数（默认为6）
 * phiStart: 球体起始的经度角度（默认为0）
 * phiLength: 球体的经度长度（默认为Math.PI * 2）
 * thetaStart: 开始的维度角度（默认为0)
 * thetaLength：维度的弧长（默认为Math.PI)
 */
const sphereGeometry=new THREE.SphereGeometry(5,32,32);//创建半径为5的球体，32段维度和经度
const sphereMaterial=new THREE.MeshStandardMaterial({color:0x0000ff})//创建蓝色材质
const sphere=new THREE.Mesh(sphereGeometry,sphereMaterial);
scene.add(sphere);
renderer.render(scene,camera);
/**
 * CylinderGeometry 圆柱几何体
 * THREE.CylinderGeometry(radiusTop,radiusBottom,height,radiaalSegments,heightSegments,openEnded,thetaStart,thetaLength)
 * 参数：
 * radiusTop：援助顶部的半径默认值为1.
 * radiusBottom：圆柱底部的半径默认值为1.
 * height：圆柱的高度默认值为1.
 * raialSegments：圆柱的圆周分段数默认值为8.
 * heightSegments：圆柱的垂直分段数默认值为1.
 * openEnded:是否是开口的圆柱默认为false。
 * thetaStart：开始的角度默认为0.
 * thetaLength：角度的弧长默认为Math.PI*2.
 * 
 */
const cylinderGeometry=new THREE.CylinderGeometry(3,3,10,32)//创建半径为3，高度为10的圆柱体，32段圆周。
const cylinderMaterial=new THREE.MeshStandardMaterial({color:0xff0000})
const cylinderMesh=new THREE.Mesh(cylinderGeometry,cylinderMaterial)
cylinderMesh.position.x=-5;
scene.add(cylinderMesh);

// PlaneGeometry 平面几何体。
/**
 * THREE.PlaneGeometry(width,height,widthSegments,heightSegments)
 * 参数：
 * width:平面的宽度默认为1.
 * height：平面的高度默认为1.
 * widthSegments：平面的水平分段数默认为1.
 * heightSegments：平面的垂直分段数默认为1.
 * side：平面材质的显示面，THREE.FronSide正面，THREE.BackSide背面，THREE.DoubleSide双面
 */
const planeGeometry=THREE.PlaneGeometry(10,10)//创建宽为10，高为10的平面
const planeMaterial=new THREE.MeshStandardMaterial({color:0x00ffff,side:THREE.DoubleSide})
const planeMesh=new THREE.Mesh(planeGeometry,planeMaterial)
planeMesh.rotation.x=-Math.PI/2;
planeMesh.position.y=-5;
scene.add(planeMesh)
// 圆环几何体
/**
 * TourusGeometry 圆环几何体
 * THREE.TorusGeometry(radius,tube,radialSegments,tubularSegments,arc)
 * 参数：
 * radius：圆环的主半径默认为1.
 * tube：圆环的管道半径默认值为0.4.
 * radialSegments：圆环的径向分段数。默认值为8.
 * tubularSegments：管道的圆周分段数。默认值为6.
 * arc:圆环的弧度范围默认值为Math.PI*2.
 */
const torusGeometry=new THREE.TorusGeometry(5,1,16,100)//创建半径为5，管道半径为1的圆环，16段径向分段，100段圆周分段
const torusMaterial=new THREE.MeshStandardMaterial({color:0xffff00})
const torusMesh=new THREE.Mesh(torusGeometry,torusMaterial)
torusMesh.position.x=5;
scene.add(torusMesh)
// 圆锥体几何
/**
 * THREE.ConeGeometry(radius,height,radialSegments,heightSegments,openEnded,thetaStart,thetaLength)
 * 参数：
 * radius:圆锥底部的半径，默认值为1.
 * height：圆锥的高度默认值为1，
 * radialSegments：圆锥底部的分段数，默认为0.
 * openEnded：是否是开口的圆锥，默认为false。
 * thetaStart：圆锥开始的角度默认为0.
 * thetaLength：圆锥的角度弧长。默认为Math.PI*2.
 */
const coneGeometry=new THREE.ConeGeometry(5,10,32)//创建半径为5，高度为10的圆锥体，32段圆周
const coneMaterial=new THREE.MeshStandardMaterial({color:0xff00ff})
const coneMesh=new THREE.Mesh(coneGeometry,coneMaterial)
coneMesh.position.x=0;
coneMesh.position.y=-5;
scene.add(coneMesh)
// 自定义几何体
/**
 * Custom Geometry
 * 自定义几何体
 * THREE.BufferGeometry()
 * 参数：THREE.BufferGeometry是一个高级构造器，允许你手动指定顶点数据和其它几何信息，常见的
 * 自定义属性包括：
 * position:顶点的位置数据。
 * normal：法线的数据。
 * uv：纹理的坐标数据。d
 * 
 */
const customGeometry=new THREE.BufferGeometry()
const vertices=new Float32Array([
    0,0,0,//顶点1
    1,0,0,//顶点2
    0,1,0,//顶点3
])
customGeometry.setAttribute("position",new THREE.BufferAttribute(vertices,3))//设置顶点数据
const customMaterial=new THREE.MeshStandardMaterial({color:0x00ff00})
const customMesh=new THREE.Mesh(customGeometry,customMaterial)
scene.add(customMesh)


/**
 * 在Three.js中，几何体是构建3D模型的基础元素。通过组合不同的几何体，可以构建出更复杂的物体
 * 对不同几何体的熟悉和应用，可以帮助我们快速的构建3D场景。
 * 除了标准的几何体外，BufferGeometry提供了更强的定制能力，可以满足更复杂的需求。
 * 通过调整不同几何体的细节（分段数，参数等）可以在性能和渲染效果之间找到平衡。
 */