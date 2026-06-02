import * as THREE from 'three'
import { BasicT } from './basic';
export class Floor {
    constructor(x,y,z,w,h,color){ 
        this.x = x;
        this.y = y;
        this.z=z;
        this.w = w;
        this.h = h;
        this.color = color;
        this.initFloor()
    }
    initFloor(){
        this.floor = new THREE.Mesh(
            new THREE.PlaneGeometry(this.w,this.h),
            new THREE.MeshBasicMaterial({
                color:this.color,
                side:THREE.DoubleSide
            })
        )
        this.floor.position.set(this.x,this.y,this.z)
       
    }
    changeRotation(){
        this.floor.rotation.x=-Math.PI/2
        this.floor.rotation.y=-Math.PI*14
        this.floor.position.z=-1
    }
     // 创建墙面
    createCubeWall({ floorLength, floorWidth ,depth,height}) {
        const materialList = []
        const wallList = []
        materialList.push(new THREE.MeshPhongMaterial({ color: 0xafc0ca }))// 前 灰色；
        materialList.push(new THREE.MeshPhongMaterial({ color: 0x9cb2d1 }))// 后 淡紫
        materialList.push(new THREE.MeshPhongMaterial({ color: 0xd6e4ec }))// 上 偏白色；
        materialList.push(new THREE.MeshPhongMaterial({ color: 0xd6e4ec }))// 下 灰色；
        materialList.push(new THREE.MeshPhongMaterial({ color: 0xafc0ca }))// 左 灰色；
        materialList.push(new THREE.MeshPhongMaterial({ color: 0xafc0ca }))// 右 灰色；
        let wall1 = { width: floorLength, height: height, depth: depth, angle: 0, matArrayB: materialList, x: floorLength / 2, y: 0, z: 10, name: "墙面" };
        let wall2 = { width: floorLength, height: height, depth: depth, angle: 1, matArrayB: materialList, x: floorLength / 2, y: floorWidth, z: 10, name: "墙面" };
        let wall3 = { width: floorWidth, height: height, depth: depth, angle: 1.5, matArrayB: materialList, x: 0, y: (floorWidth / 2), z: 10, name: "墙面" };
        let wall4 = { width: floorWidth, height: height, depth: depth, angle: 1.5, matArrayB: materialList, x: floorLength, y: (floorWidth / 2), z: 10, name: "墙面" };
        wallList.push(wall1);
        wallList.push(wall2);
        wallList.push(wall3);
        wallList.push(wall4);
        const group = new THREE.Group()
        let cubes = []
        for (let i = 0; i < wallList.length; i++) {
            let cubeGeometry = new THREE.BoxGeometry(wallList[i].width, wallList[i].height, wallList[i].depth);
            let cube = new THREE.Mesh(cubeGeometry, wallList[i].matArrayB);
            cube.position.x = wallList[i].x;
            cube.position.y = wallList[i].y;
            cube.position.z = wallList[i].z;
            cube.rotation.z += wallList[i].angle * Math.PI; //-逆时针旋转,+顺时针
            cube.name = wallList[i].name;
            cubes.push(cube)
            group.add(cube)
        }
        return { cubes, group }
    }
    crateGrid(nums){
        // 参数:网格总尺寸,格子数量,主线颜色,辅线颜色
        this.grid=new THREE.GridHelper(this.w,nums, 0x444444, 0x888888)
        return this.grid;
    }
}