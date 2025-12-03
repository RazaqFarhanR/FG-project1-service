const { subscribeTopic } = require('../../config/mqttConfig');
const { logger } = require("../../utils/logger");
const { emitSensorData } = require("./sensor.socket");

subscribeTopic("sensor/dht11", async (topic, message) => {
  try {
    const payload = JSON.parse(message.toString());
    const { temperature, humidity, time } = payload;

    emitSensorData({ temperature, humidity, time });

    // logger.debug({ payload }, "DHT11 sensor data buffered successfully");
  } catch (err) {
    logger.error({ err }, "Error processing DHT11 sensor data message");
  }
});
