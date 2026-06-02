/**
 * Three.js对象分组
 * 概念与原理
 * 在Three.js中，所有可见或不可见的3D对象都继承自object3D。换句话说，Mesh、Light、Camera、Scene等等，
 * 都是基于object3D做了不同功能的扩展。Group也是这样一个基于object3D的类，但它的主要角色是当作容器，用来
 * 批量管理多个3D对象。
 * Grouop 与Object3D、Scene的关系
 * Object3D
 * 这是Three.js中最基础的3D对象类型，他提供位置position、旋转rotation、缩放scale等属性，以及管理子节点的能力。
 * Scene
 * 也是继承自Object3D的一种特殊对象，一般作为我们3D世界的根节点。它除了具备Object3D的常用属性外，还可以管理背景、
 * 雾效、全局灯光等全局场景设置。
 * Group
 * 和Scene一样，Group同样继承自Object3D。不同的是，Group主要用来把一批对象放在一起，方便统一移动、旋转、缩放
 * 等操作。它本身并没有Scene那样的场景全局配置功能，更像一个可移动的小容器。
 * 为什么需要Group？
 * 分组管理：当你在场景中需要同时控制多个对象（例如移动一整个房屋组、一个机器人各个部件、或者建筑群），就可以先
 * 吧他们都加进同一个Group，然后只需要操作这个Group，就能让所有子对象一起移动或旋转。
 * 层级结构清晰：通过Group做层级嵌套，可以让场景结构更有条理，查找或管理也更方便。想隐藏一组对象或动画时，只要对
 * Group操作即可。
 * 减少代码耦合：如果没有Group，你可能得分别移动场景中的每个单独对象，或者把相关逻辑卸载不容地方。用Group统一管理后，
 * 可以将逻辑收拢到一个容器对象里，简化后期维护。
 * 常见方法与属性：
 * add(object)：将任意Object3D子类实例（Mesh、Light、Camera、Group等）添加到当前Group
 * remove(object)：从当前Group中移除任意Object3D子类实例
 * 通过add（）可以批量挂在多个子对象；remove（）则使用与动态场景中对对象进行移出操作。如果频繁增删子对象，需要注意
 * 性能问题，必要时可以使用隐藏（visible=false)代替移除操作。
 * children
 * Group（或Object3D）下所有子对象的只读数组，常用于遍历和批量管理。
 * group.children.forEach((child,index)=>{
 *      if(child instanceof THREE.Mesh){
 *              child.material.color.setHex(0xffffff*Math.random())
 *              
 *        }
 * 
 * })
 * children数组可以让你批量处理所有子对象，例如统一修改材质、可见性等。也可用于查找特定子对象进行后续操作
 * 
 * position、rotation、scale
 * position：表示Group在三维空间的坐标（Vector3类型）影响子对象的整体位置。
 * rotation：表示Group的旋转角度（Euler类型），父节点的旋转会叠加到子节点的世界坐标中。
 * scale：表示Group的缩放系数（Vector3类型），对自己点的显示尺寸也有直接影响。
 * 
 * 总结：
 * Group是在Three.js中对多个对象进行统一管理、变换和渲染的强大工具，也是场景层级树结构的重要一环。通过使用Group：
 * 可以对一批对象进行批量操作（整体的移动、旋转、缩放、可见性切换等）
 * 可以通过嵌套结构来实现更加复杂、灵活的分层动画或交互逻辑
 * 可以在大型项目中清晰的拆分和管理场景模块，提升可维护性和可扩展性。
 * 在更为高级的场景中，Group也常与以下功能配合使用：
 * 骨骼动画：在蒙皮网格SkinnedMesh的骨骼系统中，每个骨骼节点本质上也类似一个层级结构，Group思想与之相通。
 * 粒子系统：可将粒子发射器或粒子集合归类到一个Group中，便于整体启用或禁用。
 * 复杂交互：在做多人协同或多视角切换时，可能需要对不同子树进行可见性管理或者位置同步，这些也离不开Group带来的层级
 * 与批量优势。
 */