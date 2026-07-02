const axios = require("axios");

const API_URL = process.env.BACKEND_SENSOR_URL || "http://localhost:5000/api/sensors";//backend url

async function sendSensorData(machine) {

    try {

        await axios.post(API_URL, {

            machineId: machine.id,
            temperature: Number(machine.temperature.toFixed(2)),
            humidity: Number(machine.humidity.toFixed(2)),
            voltage: Number(machine.voltage.toFixed(2)),
            current: Number(machine.current.toFixed(2)),
            rpm: Math.round(machine.rpm),
            vibration: Number(machine.vibration.toFixed(2)),
            timestamp: new Date()

        });

        console.log(`✅ Machine ${machine.id} data sent`);

    }
    catch (err) {

        console.log(`❌ Machine ${machine.id} send failed`);

    }

}

module.exports = sendSensorData;
