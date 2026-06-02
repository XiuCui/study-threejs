import * as THREE from "three"
export class Robot {
    arrowList = ['left', 'right', 'down', 'up']
    arrow = 'down'
    currentAngle = 0;
    constructor(x, y, z, color, isRobot = false) {
        if (isRobot) {
            this.cube = new THREE.Mesh(new THREE.BoxGeometry(x, y, z),
                [

                    new THREE.MeshBasicMaterial({ color: color }),
                    new THREE.MeshBasicMaterial({ color: color }),
                    new THREE.MeshBasicMaterial({ color: color }),
                    new THREE.MeshBasicMaterial({ color: color }),
                    new THREE.MeshBasicMaterial({ color: 0xfabdea }),
                    new THREE.MeshBasicMaterial({ color: color }),
                ]
            )

        } else {
            this.cube = new THREE.Mesh(new THREE.BoxGeometry(x, y, z), new THREE.MeshBasicMaterial({ color: color }))

        }
    }
    robotMove(e) {
        if (e.keyCode == 65) {
            // 左
            this.currentAngle += this.rotationAngle(this.arrowList[0])
            this.arrow = this.arrowList[0]
        }
        if (e.keyCode == 68) {
            // 右
            this.currentAngle += this.rotationAngle(this.arrowList[1])

            this.arrow = this.arrowList[1]
        }
        if (e.keyCode == 83) {
            //下
            this.currentAngle += this.rotationAngle(this.arrowList[2])

            this.arrow = this.arrowList[2]
        }
        if (e.keyCode == 87) {
            //up
            this.currentAngle += this.rotationAngle(this.arrowList[3])

            this.arrow = this.arrowList[3]
        }
        this.cube.rotation.y=this.currentAngle
    }
    rotationAngle(arrow) {
        const groupArrowList = []
        for (let i = 0; i < this.arrowList.length; i++) {
            for (let j = 0; j < this.arrowList.length; j++) {
                groupArrowList.push([this.arrowList[i], this.arrowList[j]])
            }
        }
        const arrowConditionRotation = groupArrowList.map(f => {
            const firstI = this.arrowList.findIndex(d => d == f[0])
            const secondI = this.arrowList.findIndex(d => d == f[1])
            let rotation = 0
            switch (firstI) {
                case 0:
                    switch (secondI) {
                        case 0:
                            rotation = 0;
                            break;
                        case 1:
                            rotation = Math.PI
                            break;
                        case 2:
                            rotation = Math.PI / 2
                            break;
                        case 3:
                            rotation = -Math.PI / 2
                            break;
                    }
                    break;
                case 1:
                    switch (secondI) {
                        case 0:
                            rotation = Math.PI;
                            break;
                        case 1:
                            rotation = 0
                            break;
                        case 2:
                            rotation = -Math.PI / 2
                            break;
                        case 3:
                            rotation = Math.PI / 2
                            break;
                    }
                    break;
                case 2:
                    switch (secondI) {
                        case 0:
                            rotation = -Math.PI / 2;
                            break;
                        case 1:
                            rotation = Math.PI / 2
                            break;
                        case 2:
                            rotation = 0
                            break;
                        case 3:
                            rotation = -Math.PI
                            break;
                    }
                    break;
                case 3:
                    switch (secondI) {
                        case 0:
                            rotation = Math.PI / 2;
                            break;
                        case 1:
                            rotation = -Math.PI / 2
                            break;
                        case 2:
                            rotation = Math.PI
                            break;
                        case 3:
                            rotation = 0
                            break;
                    }
                    break;
            }
            return [...f, rotation]
        })
        let currentCondition = [this.arrow, arrow]
        let rotationAngleRes = 0;
        arrowConditionRotation.forEach(f => {

            if (currentCondition[0] == f[0] && currentCondition[1] == f[1]) {
                rotationAngleRes = f[2]
            }
        })
        return rotationAngleRes;
    }






}