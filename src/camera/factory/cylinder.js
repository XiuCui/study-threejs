import * as THREE from 'three'  
export class Cylinder { 
    constructor(){}
    createCylinder(radiusTop=1,radiusBottom=1,height=0,radialSegments,heightSegments,openEnded,thetaStart,thetaLength){
        /**
         * THREE.CylinderGeometry(
         * radiusTop,圆柱顶部的半径 默认值为1
         * radiusBottom,圆柱底部的半径 默认值为1
         * height,圆柱的高度 默认值为1
         * radialSegments,圆柱的圆周分段数默认值为8
         * heightSegments,圆柱的垂直分段数 默认值为1
         * openEnded,是否将圆柱的顶部和底部分别打开 默认值为false
         * thetaStart,起始角度 默认值为0
         * thetaLength,角度的弧长 默认值为Math.PI * 2
         * )
         */
        const cylinderGeometry=new THREE.CylinderGeometry(radiusTop,radiusBottom,height,radialSegments,heightSegments,openEnded,thetaStart,thetaLength)
        const cylinderMaterial=new THREE.MeshBasicMaterial({color:'#bbbbbb'})
        this.cylinder=new THREE.Mesh(cylinderGeometry,cylinderMaterial)
    }
}