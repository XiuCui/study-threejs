import ROSLIB from "roslib";
export class Ros2 {
    constructor(ip, port) {
        this.ROSLIB = ROSLIB;
        this.ip = ip;
        this.port = port;
        this.ros = new ROSLIB.Ros({
            url: `ws://${this.ip}:${this.port}`
        });
        this.publishMap = new Map();
        this.subscribeMap = new Map();
        this.ros.on('connection', function () {
            console.log('Connected to websocket server.');
        });
        this.ros.on('error', function (error) {
        })
    }
    // 订阅话题
    subscribe(topic, callback, messageType) {
        const topicMap = this.subscribeMap.get(topic)
        if (topicMap) {
            topicMap.subscribe(callback)
            return
        } 
        //  {
        //     this.subscribeMap.set(topic, [callback])
        // }
        const listener = new ROSLIB.Topic({
            ros: this.ros,
            name: topic,
            messageType //: 'std_msgs/String'
        });
        listener.subscribe(callback);
        this.subscribeMap.set(topic, listener)
    }
    // 发布话题
    publish(topic, message, messageType) {
        const currentTopicMap = this.publishMap.get(topic)
        if (currentTopicMap) {
            currentTopicMap.publish(message)
            return
        }
        const publisher = new ROSLIB.Topic({
            ros: this.ros,
            name: topic,
            messageType//: 'std_msgs/String'
        });
        publisher.publish(message);
        this.publishMap.set(topic, publisher)

    }
}