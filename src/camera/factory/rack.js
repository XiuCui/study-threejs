import * as THREE from 'three'
import { Floor } from './floot.js'
import { Cylinder } from './cylinder.js';
import { Robot } from './robot.js';
export class Rack {
    constructor() {

    }
    createRack(x = 0, y = 0, z = 0, width = 30, height = 10, depth = 1,needCreateBox=false) {
        let floor = new Floor(x, y, z, width, height, '#bbbbbb')
        floor.floor.rotation.x = Math.PI / 2

        let cylinder = new Cylinder()
        cylinder.createCylinder(.3, .3, height, 10, 10, false, 0, Math.PI * 2)
        cylinder.cylinder.position.set(x + width / 2, y - height / 2, z + height / 2)
        let cylinder1 = new Cylinder()
        cylinder1.createCylinder(.3, .3, height, 10, 10, false, 0, Math.PI * 2)
        cylinder1.cylinder.position.set(x + width / 2, y - height / 2, z - height / 2)
        let cylinder2 = new Cylinder()
        cylinder2.createCylinder(.3, .3, height, 10, 10, false, 0, Math.PI * 2)
        cylinder2.cylinder.position.set(x - width / 2, y - height / 2, z - height / 2)
        let cylinder3 = new Cylinder()
        cylinder3.createCylinder(.3, .3, height, 10, 10, false, 0, Math.PI * 2)
        cylinder3.cylinder.position.set(x - width / 2, y - height / 2, z + height / 2)
        const group = new THREE.Group()

        if(needCreateBox){
            // 创建货物放在plan上
            const box=new Robot(width/2,height/2,height/2,0xff8fff)
            box.cube.position.set(x,y+height/2/2,z)
            box.cube.name=`box_${x}_${y}_${z}`
            group.add(box.cube)
        }

        group.add(floor.floor, cylinder.cylinder, cylinder1.cylinder, cylinder2.cylinder, cylinder3.cylinder)
        return group
    }
}