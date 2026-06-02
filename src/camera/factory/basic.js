import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { OutlinePass } from 'three/examples/jsm/postprocessing/OutlinePass.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
export class BasicT {
    scene;
    camera;
    renderer;
    constructor() {
    }
    init(fov, aspect, near, far, dom, cameraPosition) {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0fffff);
        this.camera = new THREE.PerspectiveCamera(fov, aspect, near, far)
        this.camera.position.set(cameraPosition[0], cameraPosition[1], cameraPosition[2])
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        })
        this.dom = dom;
        this.renderer.setSize(dom.offsetWidth, dom.offsetHeight)
        dom.appendChild(this.renderer.domElement)
        this.orbitCOntrols = new OrbitControls(this.camera, this.renderer.domElement)
        // 🔴 锁住最低视角：不让钻到地板下面
        // this.orbitCOntrols.minPolarAngle = Math.PI / 2.05;

        // 可选：限制最高视角、缩放距离
        this.orbitCOntrols.maxPolarAngle = Math.PI / 2.05;        // 不让朝天看太离谱
        this.orbitCOntrols.minDistance = 3;          // 最近能拉多近
        this.orbitCOntrols.maxDistance = 250;         // 最远能拉多远
        this.orbitCOntrols.enableDamping = true;
        this.ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
        this.scene.add(this.ambientLight);
        this.axesHelper = new THREE.AxesHelper(20)
        this.scene.add(this.axesHelper)
        this.animate()
    }
    animate() {
        requestAnimationFrame(this.animate.bind(this))
        this.orbitCOntrols.update()
        if (this.animateList) {
            this.animateList.forEach(item => {
                try {
                    item.update()

                } catch (error) {
                    console.error(error)
                }
            })
        }
        if (this.effectPass) {
            this.effectPass.render()
        } else {
            this.renderer.render(this.scene, this.camera)
        }

    }
    addAnimate(obj) {
        if (!this.animateList) {
            this.animateList = []
        }
        this.animateList.push(obj)
    }
    outlinePassSkill() {
        this.effectPass = new EffectComposer(this.renderer)
        this.renderPass = new RenderPass(this.scene, this.camera)//最基础的渲染通道，会先把场景正常渲染出来，然后再交给其它pass处理
        this.effectPass.addPass(this.renderPass)
        this.outlinePass = new OutlinePass(new THREE.Vector2(this.dom.offsetWidth, this.dom.offsetHeight), this.scene, this.camera)
        this.outlinePass.edgeStrength = 3//边缘强度
        this.outlinePass.edgeGlow = 0.5//发光强度
        this.outlinePass.edgeThickness = 1//边缘厚度
        this.outlinePass.pulsePeriod = 0//闪烁周期
        this.outlinePass.visibleEdgeColor.set(0xffffff)
        this.outlinePass.hiddenEdgeColor.set(0xffab12)
        this.effectPass.addPass(this.outlinePass)
    }
    removeOutlinePass() {
        this.effectPass.removePass(this.outlinePass)
        this.outlinePass = null;
    }
    raycasterInit(event, groupChildren) {
        const mouse = new THREE.Vector2();
        const raycaster = new THREE.Raycaster();
        mouse.x = (event.clientX / this.renderer.domElement.offsetWidth) * 2 - 1;
        mouse.y = -(event.clientY / this.renderer.domElement.offsetHeight) * 2 + 1;
        raycaster.setFromCamera(mouse, this.camera)
        raycaster.firstHitOnly = true;
        // const intersects = raycaster.intersectObjects(this.scene.children, true)
        const intersects = raycaster.intersectObjects(groupChildren, true)
        const isBox = intersects.filter(f => f.object.name.split('_')[0] === 'box')
        if (isBox.length > 0) {
            // debugger;
            this.outlinePass.selectedObjects = [isBox[0].object]
        } else {
            this.outlinePass.selectedObjects = []
        }
    }
}