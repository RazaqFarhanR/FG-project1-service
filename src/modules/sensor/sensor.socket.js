const { getIO } = require("../websocket/socket.io");

function emitSensorData({ temperature, humidity, time }) {
  const io = getIO();

  io.emit("device:sensor", {
    temperature,
    humidity,
    time,
  });
}

module.exports = {
  emitSensorData,
};