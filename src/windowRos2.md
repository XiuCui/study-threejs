# window中安装ros2控制小乌龟

1. 安装wsl windows中linux子系统
2. 查看wsl版本（Ubuntu版本） lsb_release -a 
3. Ubuntu 24.04 只能用 ROS2 Jazzy

-----------------
sudo apt update && sudo apt install curl gnupg lsb-release -y

curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key | sudo gpg --dearmor -o /usr/share/keyrings/ros-archive-keyring.gpg

echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] http://packages.ros.org/ros2/ubuntu noble main" | sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null

sudo apt update
sudo apt upgrade -y

# 安装ROS2完整版 + rosbridge（Three.js通信必备）
sudo apt install ros-jazzy-desktop ros-jazzy-rosbridge-suite -y

# 永久配置环境
echo "source /opt/ros/jazzy/setup.bash" >> ~/.bashrc
source ~/.bashrc
-------------------
1.安装完成启动 WebBridge
ros2 launch rosbridge_server rosbridge_websocket_launch.xml
2.新开一个终端，启动小乌龟
ros2 run turtlesim turtlesim_node
3.npm 安装 roslib 官方包
npm install roslib
4.项目中使用roslib
import ROSLIB from 'roslib';

// 连接 ROS2
const ros = new ROSLIB.Ros({
  url: 'ws://localhost:9090'
});
5.查看小乌龟的话题topic
ros2 topic list
6.配置小乌龟的话题
// 话题正确
const cmdVel = new ROSLIB.Topic({
  ros: ros,
  name: '/turtle1/cmd_vel',
  messageType: 'geometry_msgs/msg/Twist'  // 🔥 这里是终极修复！
});
