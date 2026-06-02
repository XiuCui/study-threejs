// 通过ros2控制小乌龟
// 先搭建 threejs场景模拟小乌龟
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
import ROSLIB from 'roslib'
import {Floor} from './factory/floot'
const scene = new THREE.Scene()// 创建场景
scene.background = new THREE.Color(0x000000)
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.set(0, 0, 35)
const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)
const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true;
const ambientLight=new THREE.AmbientLight(0xffffff)
scene.add(ambientLight)
// 使用立方体代表机器人
const robit = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0x00ff00 }))
// robit.position.set(-10, -10, 0)
scene.add(robit)
// 创建倾斜地面
const plane=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshBasicMaterial({color:'#4556ff',side:THREE.DoubleSide}))
plane.rotation.x=-Math.PI/2
plane.position.y=-0.5;
// scene.add(plane)
const floor=new Floor(0,0,40,40)
function animate() {
    requestAnimationFrame(animate)
    controls.update()
    renderer.render(scene,camera)

}
animate()
const ros=new ROSLIB.Ros({
    url:"ws://localhost:9090"
})

ros.on('connection', function() {
    console.log('Connected to ROS bridge');
});
// 发布速度话题
const cmdVel=new ROSLIB.Topic({
    ros:ros,
    name:'/turtle1/cmd_vel',
    // messageType:'geometry_msgs/Twist'
    messageType:'geometry_msgs/msg/Twist'
})
let speed={
    linear:0,
    angular:0
}
// 监听键盘事件
function onKeyDown(event) {
    switch (event.keyCode) {
        case 87:
            robit.position.z -= 0.1
            speed.linear=1.5
            break
        case 83:
            robit.position.z += 0.1
            speed.linear=-1.5
            break
        case 65:
            robit.position.x -= 0.1
            speed.angular=1.2
            break
        case 68:
            robit.position.x += 0.1
            speed.angular=-1.2
    }
    publish()
}
function publish(){
    const msg=new ROSLIB.Message({
        linear:{x:speed.linear,y:0,z:0},
        angular:{x:0,y:0,z:speed.angular}
    })
    cmdVel.publish(msg);

}
window.addEventListener("keydown",onKeyDown)
