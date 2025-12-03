require('dotenv').config();
const mqtt = require('mqtt');

const MQTT_BROKER_URL = process.env.MQTT_BROKER_URL || "mqtts://broker.emqx.io:8883";
const MQTT_USERNAME = process.env.MQTT_USERNAME || "";
const MQTT_PASSWORD = process.env.MQTT_PASSWORD || "";

const options = {
  clientId: `Be_service_${Math.random().toString(16).substr(2, 8)}`,
  username: MQTT_USERNAME,
  password: MQTT_PASSWORD,
  clean: true,
  reconnectPeriod: 5000,
};

const mqttClient = mqtt.connect(MQTT_BROKER_URL, options);

// Event handlers
mqttClient.on("connect", () => {
  console.log("Connected to EMQX Cloud MQTT broker");
});

mqttClient.on("error", (err) => {
  console.error("MQTT Error:", err.message);
});

mqttClient.on("reconnect", () => {
  console.log("MQTT reconnecting...");
});

mqttClient.on("close", () => {
  console.log("MQTT connection closed");
});

mqttClient.on("offline", () => {
  console.log("MQTT offline");
});

const subscribeTopic = (topicPattern, callback) => {
  mqttClient.subscribe(topicPattern, { qos: 1 }, (err) => {
    if (err) console.error("Subscribe error:", err);
  });

  mqttClient.on("message", (topic, message) => {
    const pattern = topicPattern.replace("+", "[^/]+").replace("#", ".+");
    const regex = new RegExp(`^${pattern}$`);

    if (regex.test(topic)) {
      callback(topic, message);
    }
  });
};

const publishTopic = (topic, payload) => {
  const message = typeof payload === "string" ? payload : JSON.stringify(payload);
  mqttClient.publish(topic, message, { qos: 1 }, (err) => {
    if (err) console.error("Publish error:", err);
  });
};

module.exports = {
  mqttClient,
  subscribeTopic,
  publishTopic
};
