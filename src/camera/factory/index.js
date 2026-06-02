import * as THREE from 'three'
import { BasicT } from "./basic";
import { Floor } from "./floot";
import { Robot } from "./robot";
import { Rack } from "./rack";
import { Ros2 } from './controlsRos2';
// 初始化链接ros2
const ros2 = new Ros2('localhost', 9090);
const basicT = new BasicT()
basicT.init(75, window.innerWidth / window.innerHeight, 0.1, 1000, document.body, [0, 0, 150])// [0, 0, 150]相机视角
// console.log(basicT, 'floor')
let basicFloorInfo = {
    width: 400,
    height: 400,
    color: 0xCD853F
}
// 地板网格线
const floorGridInfo = {
    nums: 20,
}
const floor = new Floor(
    0, 0, 0,
    basicFloorInfo.width,
    basicFloorInfo.height,
    basicFloorInfo.color)
floor.changeRotation()
const grid = floor.crateGrid(floorGridInfo.nums);
basicT.scene.add(grid)
basicT.scene.add(floor.floor)
// 机器人
const robot = new Robot(floorGridInfo.nums - 2, floorGridInfo.nums - 2, floorGridInfo.nums - 2, '#ff0000', true)
const robotTrackNums = basicFloorInfo.width / floorGridInfo.nums;
robot.cube.position.set(-(basicFloorInfo.width / 2 - robotTrackNums / 2), floorGridInfo.nums / 2, -(basicFloorInfo.width / 2 - robotTrackNums / 2))
basicT.scene.add(robot.cube)
// 墙体--配合地面使用
const { cubes, group } = floor.createCubeWall({ floorLength: basicFloorInfo.height, floorWidth: basicFloorInfo.width, depth: 3, height: 5 })
group.rotation.x = Math.PI / 2;
group.position.y = 10;
group.position.x = -basicFloorInfo.width / 2;
group.position.z = -basicFloorInfo.height / 2;
basicT.scene.add(group)
function createRackItem({ rackItemX = 0,
    rackItemY = 0,
    rackItemZ = 0,
    columRackInitX,
    columRackInitY,
    columRackInitZ },
    {
        rackInitInfoObjWidth,
        rackInitInfoObjHeight,
    },
    {
        columnsNum,
        rowsNum
    }
) {
    const rackGroupRow = new THREE.Group()
    const rackGroupRowInfo = {
        x: columRackInitX,
        y: columRackInitY,
        z: columRackInitZ,
    }
    for (let i = 0; i < rowsNum; i++) {
        const rackGroupColumn = new THREE.Group()
        let rackInitInfoObj = {
            x: 0,
            y: 10,
            z: 0,
            width: rackInitInfoObjWidth,// 20,
            height: rackInitInfoObjHeight,// 10,
            depth: 1
        }
        for (let i = 0; i < columnsNum; i++) {
            // 创建货架rack
            const rackGroup = new Rack().createRack(
                rackInitInfoObj.x,
                rackInitInfoObj.y + i * rackInitInfoObj.height,
                rackInitInfoObj.z,
                rackInitInfoObj.width,
                rackInitInfoObj.height,
                rackInitInfoObj.depth,
                true//是否需要货物
            )
            rackGroupColumn.add(rackGroup)//将单个货架添加到列中（一列货架）
        }
        rackGroupColumn.position.set(rackGroupRowInfo.x + i * rackInitInfoObj.width, rackGroupRowInfo.y, rackGroupRowInfo.z)
        rackGroupRow.add(rackGroupColumn)//将列添加到行中（一行货架）
    }
    // rackGroupRow.position.set(rackItemX, rackItemY, rackItemZ)
    return rackGroupRow;
}
// 俩排并列的货架（为一组）
function initRowRack(rackPlanLength = 15, rackPlanWidth = 10, nums = 2) {
    const tableRackInfo = {
        x: 0,
        y: 0,
        z: 0,
        rackPlanWidth: rackPlanLength,//架子面宽度（长度）
        rackPlanHeight: rackPlanWidth,//单层架子高度 和（和plan的宽度）
        columnsNum: 4,//列数
        rowsNum: 3,//行数
    }
    let rackGroupTable = new THREE.Group()


    for (let i = 0; i < nums; i++) {
        const tableRack = createRackItem(
            {
                rackItemX: tableRackInfo.x + i * tableRackInfo.rackPlanWidth * tableRackInfo.rowsNum,
                rackItemY: tableRackInfo.y,
                rackItemZ: tableRackInfo.z,
                columRackInitX: 0,
                columRackInitY: 0,
                columRackInitZ: 0
                // 以上的xyz都可以更改当前组货架的位置。
            },
            {
                rackInitInfoObjWidth: tableRackInfo.rackPlanWidth,//货架层 宽度
                rackInitInfoObjHeight: tableRackInfo.rackPlanHeight,//货架层 高度（支撑高度）
            },
            {
                columnsNum: tableRackInfo.columnsNum,//列数 高度
                rowsNum: tableRackInfo.rowsNum // 一组的行数
            }
        )
        rackGroupTable.add(tableRack)
    }
    return rackGroupTable
}

// 俩组货架
function twoRackInit(length, width) {
    const group = new THREE.Group()
    const rackTable1 = initRowRack(length, width)
    const rackTable12 = initRowRack(length, width)
    rackTable12.position.set(0, 0, width + .8)
    group.add(rackTable1, rackTable12)
    return group
}

const groupRack1 = twoRackInit(20, 20)
const groupRack2 = twoRackInit(20, 20)
groupRack1.position.set(0, 0, -30)
groupRack2.position.set(0, 0, 70)
basicT.scene.add(groupRack1)
basicT.scene.add(groupRack2)


let lastRaycast = 0
const raycastInterval = 33 // 约30fps
function onMouseMove(e) {
    const now = Date.now()
    if (now - lastRaycast < raycastInterval) return
    lastRaycast = now
    // 执行射线检测
    basicT.raycasterInit(e, [groupRack1, groupRack2])

}
basicT.outlinePassSkill()
let isDrawing = false;
let drawPoints = []
let currentLine = null;   // 实时细线条
let finalPathMesh = null; // 最终规划粗路径
let mouse = new THREE.Vector2();
let raycaster = new THREE.Raycaster();



// 路径动画相关
let pathCurve;
let pathCache = []
let pathProgress = 0;   // 0~1 进度
let moveSpeed = 0.008;  // 移动速度 可调
let isRobotMoving = false;

window.addEventListener("keydown", function (e) {
    console.log(e.key)
    if (e.key === 'r') {
        // 禁用oribitcontrols,实现路线规划
        basicT.orbitCOntrols.enabled = false;

        return;
    }
    basicT.orbitCOntrols.enabled = true;
    isDrawing = false;
    robot.robotMove(e)

})
window.addEventListener("mousedown", () => {
    if (!basicT.orbitCOntrols.enabled) {
        isDrawing = true;
        drawPoints = [];
        removeOldPath();
    }
})
// 根据射线检测地板获取路径点,将路径点保存起来
window.addEventListener("mousemove", function (e) {
    if (isDrawing) {
        // 执行路径规划(路线显示功能)
        // trackPlan()
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        // 射线碰撞地板
        raycaster.setFromCamera(mouse, basicT.camera);
        const intersects = raycaster.intersectObject(floor.floor);
        if (intersects.length > 0) {
            const p = intersects[0].point;
            // 固定y贴地面，防闪烁
            const point = new THREE.Vector3(p.x, 0.01, p.z);
            drawPoints.push(point);

            // 更新实时临时线条
            updateTempLine();
        }
        return;
    }
    onMouseMove(e)
})
// 鼠标抬起：生成最终平滑规划路径
window.addEventListener('mouseup', () => {
    if (!isDrawing) return;
    isDrawing = false;
    if (drawPoints.length < 2) return;

    createSmoothPath();
    trackMove()
});
// 删除旧路径
function removeOldPath() {
    drawPoints = [];
    if (currentLine) {
        basicT.scene.remove(currentLine);
        currentLine.geometry.dispose();
        currentLine = null;
    }
    if (finalPathMesh) {
        basicT.scene.remove(finalPathMesh);
        finalPathMesh.geometry.dispose();
        finalPathMesh.material.dispose();
        finalPathMesh = null;
    }
}
function updateTempLine() {
    if (currentLine) {
        basicT.scene.remove(currentLine);
        currentLine.geometry.dispose();
    }
    const geo = new THREE.BufferGeometry().setFromPoints(drawPoints);
    const mat = new THREE.LineBasicMaterial({ color: 0xffff01 });
    currentLine = new THREE.Line(geo, mat);
    basicT.scene.add(currentLine);
}

let initPose = false;
// 订阅ros2位置话题
const poseTopic = ros2.subscribe('/turtle1/pose', (message) => {
    // console.log(message,'pose topic')
    if (!initPose) {
        initPose = true;
        const { x, y, theta } = message;
        robot.cube.position.set(x, 10.3, y);
        robot.cube.rotation.y = theta;
        debugger
    }
}, 'turtlesim/msg/Pose')

function createSmoothPath() {
    // 将路线吸附格子
    let snapPoints = drawPoints.map(m => snapToGrid(m));
    // 去重相同的格子
    snapPoints = removeDuplicatePoints(snapPoints)
    // 生成最终的横平竖直路线
    let finalyLine = []
    for (let i = 0; i < snapPoints.length - 1; i++) {
        const p1 = snapPoints[i];
        const p2 = snapPoints[i + 1];
        const straightPoints = generateStraightPath(p1, p2);
        finalyLine = finalyLine.concat(straightPoints);
    }
    // 判断是否有障碍物
    if (finalyLine.some(s => isPointCollide(s))) {
        // 有障碍物
        alert("当前绘制有误,请重新绘制!")
        removeOldPath()
        return;
    }
    // 平滑曲线
    pathCurve = new THREE.CatmullRomCurve3(finalyLine, false);
    pathCache = pathCurve.getPoints(80);// 将路线平分为80个点
    // 粗管道，醒目规划路径
    const tubeGeo = new THREE.TubeGeometry(pathCurve, 150, 0.18, 8, false);
    const tubeMat = new THREE.MeshBasicMaterial({
        color: 0xff3333,
        transparent: true,
        opacity: 0.75
    });
    finalPathMesh = new THREE.Mesh(tubeGeo, tubeMat);
    basicT.scene.add(finalPathMesh);
    // 启动机器人动画
    pathProgress = 0;
    isRobotMoving = true;
}
// 计算角度和距离
function calcAngle(p1, p2) {
    let angle = Math.atan2(p2.z - p1.z, p2.x - p1.x);
    let distance = Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.z - p1.z, 2));
    return {
        angle,
        distance
    }
}
function trackMove() {
    let index = 0;
    let frame = 0;
    let animateId = null
    // 定义机器人ROS2的移动信息
    let ros2Speed = {
        linear: 0,
        angular: 0
    }
    function animate() {
        animateId = requestAnimationFrame(animate)
        if (isRobotMoving && pathCurve && robot.cube) {
            if (index < pathCache.length) {
                const cp = pathCache[index]
                robot.cube.position.copy(cp)
                robot.cube.position.y = 10.3;
                // 每五帧转向一次
                if (index + 1 < pathCache.length && frame % 5 == 0) {
                    
                    // 每五帧计算一下角度和速度
                    const rosRes=calcAngle(pathCache[index], pathCache[index + 1])
                    ros2Speed.angular=rosRes.angle
                    ros2Speed.linear=rosRes.distance
                    robot.cube.lookAt(pathCache[index + 1])
                    console.log(rosRes)
                }
                index++;
                frame++
                // 获取当前路径点 & 下个点（用来转向）
                // const currentPoint = pathCurve.getPointAt(pathProgress);
                // const nextPoint = pathCurve.getPointAt(Math.min(pathProgress + 0.01, 1));
                // 使用缓存的点不要每次计算;
            } else {
                // 走完停止
                isRobotMoving = false;
                if (animateId) {
                    cancelAnimationFrame(animateId)
                }
            }

        } else {
            isRobotMoving = false;
            if (animateId) {
                cancelAnimationFrame(animateId)
            }
        }
        const msg = new ros2.ROSLIB.Message({
            linear: { x: ros2Speed.linear, y: 0, z: 0 },
            angular: { x: 0, y: 0, z: ros2Speed.angular }
        })
        ros2.publish('/turtle1/cmd_vel', msg, 'geometry_msgs/msg/Twist')
    }
    animate()
    return;
    basicT.addAnimate({
        update: () => {
            // 机器人沿路径移动
            if (isRobotMoving && pathCurve && robotMesh) {
                pathProgress += moveSpeed;

                if (pathProgress >= 1) {
                    // 走完停止
                    pathProgress = 1;
                    isRobotMoving = false;
                }

                // 获取当前路径点 & 下个点（用来转向）
                const currentPoint = pathCurve.getPointAt(pathProgress);
                const nextPoint = pathCurve.getPointAt(Math.min(pathProgress + 0.01, 1));

                // 赋值位置
                robotMesh.position.copy(currentPoint);
                robotMesh.position.y = 0.3; // 离地高度不变

                // 机器人自动朝向前进方向（车头转弯）
                robotMesh.lookAt(nextPoint);
            }
        }
    })

    return;
    // 1. 定义路径关键点（地板平面 x/z，y贴地面）
    const pathPoints = [
        new THREE.Vector3(-3, 0.01, -3),
        new THREE.Vector3(2, 0.01, -2),
        new THREE.Vector3(3, 0.01, 3),
        new THREE.Vector3(-2, 0.01, 2),
    ];

    // 2. 生成平滑曲线
    const pathCurve1 = new THREE.CatmullRomCurve3(pathPoints, true); // true=闭合路径

    // 3. 生成管道路线（显眼路径）
    const pathGeo = new THREE.TubeGeometry(pathCurve, 100, 0.15, 8, false);
    const pathMat = new THREE.MeshBasicMaterial({
        color: 0xff3333,  // 红色规划路线
        transparent: true,
        opacity: 0.7
    });
    const pathLine = new THREE.Mesh(pathGeo, pathMat);
    basicT.scene.add(pathLine);
}
// 去重点
function removeDuplicatePoints(points) {
    return points.filter((p, i, arr) => {
        if (i === 0) return true;
        return !p.equals(arr[i - 1]);
    });
}
// snapToGrid 函数,将路线自动计算到网格中间
function snapToGrid(point) {
    const gridSize = 20;
    const x = Math.round(point.x / gridSize) * gridSize;
    const z = Math.round(point.z / gridSize) * gridSize;

    return new THREE.Vector3(x + 10, point.y, z + 10);

}
function generateStraightPath(p1, p2) {
    const points = []
    // 先横后竖
    points.push(new THREE.Vector3(p1.x, p1.y, p1.z))
    points.push(new THREE.Vector3(p2.x, p1.y, p1.z))
    points.push(new THREE.Vector3(p2.x, p2.y, p2.z))
    return points
}
// 你的格子参数
const MAP_SIZE = 400;     // 地板总大小
const GRID_COUNT = 20;    // 20×20格
const GRID_SIZE = MAP_SIZE / GRID_COUNT; // 20
const HALF_GRID = GRID_SIZE / 2;         // 10
//世界坐标 ---> 地板格子网格的索引计算;
function getGridWorldPosition(x, z) {//将three中坐标转换为地板坐标
    // 把世界坐标[-200,200] 转成格子下标 0~19
    let gx = Math.floor((x + MAP_SIZE / 2) / GRID_SIZE);
    let gz = Math.floor((z + MAP_SIZE / 2) / GRID_SIZE);
    // 限制在0~19，防止越界
    gx = THREE.MathUtils.clamp(gx, 0, GRID_COUNT - 1);
    gz = THREE.MathUtils.clamp(gz, 0, GRID_COUNT - 1);
    return { gx, gz };
}
// 网格索引 → 格子中心世界坐标
function gridToWorld(gx, gz) {
    let x = -MAP_SIZE / 2 + gx * GRID_SIZE + HALF_GRID;
    let z = -MAP_SIZE / 2 + gz * GRID_SIZE + HALF_GRID;
    return new THREE.Vector3(x, 0.01, z);
}
// 障碍物：存格子下标 {gx,gz} 数组
let obstacleGrid = [
    { gx: 5, gz: 5 },
    { gx: 5, gz: 6 },
    { gx: 10, gz: 8 }
];

// 判断某个世界点 是否撞障碍
function isPointCollide(point) {
    let { gx, gz } = getGridWorldPosition(point.x, point.z);
    // 遍历障碍物，命中就碰撞
    return obstacleGrid.some(o => o.gx === gx && o.gz === gz);
}



