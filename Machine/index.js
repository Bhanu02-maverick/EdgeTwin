// // // // Generates a random number between min and max
// // // function randomValue(min, max) {
// // //     return +(Math.random() * (max - min) + min).toFixed(2);
// // // }

// // // // Creates sensor data for one machine
// // // function generateSensorData(machineId) {

// // //     return {
// // //         machineId: machineId,

// // //         temperature: randomValue(30, 70),

// // //         humidity: randomValue(40, 70),

// // //         voltage: randomValue(210, 240),

// // //         current: randomValue(5, 15),

// // //         rpm: Math.floor(randomValue(1200, 1800)),

// // //         vibration: randomValue(0.5, 3),

// // //         timestamp: new Date().toISOString()
// // //     };
// // // }

// // // // Generate data every 5 seconds
// // // setInterval(() => {

// // //     const sensorData = generateSensorData(1);

// // //     console.clear();

// // //     console.log("=========== SENSOR DATA ===========");
// // //     console.log(sensorData);

// // // }, 5000);


// // // const Machine = require("./Machine");

// // // const machine = new Machine(1);

// // // console.log(machine);

// // // const Machine = require("./Machine");

// // // const machine = new Machine(1);

// // // setInterval(() => {

// // //     machine.updateSensors();

// // //     console.clear();

// // //     console.log(machine);

// // // },5000);

// // const Machine = require("./Machine");

// // const machines = [];

// // // Create 5 machines
// // for (let i = 1; i <= 5; i++) {
// //     machines.push(new Machine(i));
// // }

// // // Update every 5 seconds
// // setInterval(() => {

// //     console.clear();

// //     console.log("========= FACTORY =========\n");

// //     for (const machine of machines) {

// //         machine.updateSensors();

// //         console.log(`Machine ${machine.id}`);

// //         console.log("----------------------------");

// //         console.log(`Temperature : ${machine.temperature.toFixed(2)} °C`);
// //         console.log(`Humidity    : ${machine.humidity.toFixed(2)} %`);
// //         console.log(`Voltage     : ${machine.voltage.toFixed(2)} V`);
// //         console.log(`Current     : ${machine.current.toFixed(2)} A`);
// //         console.log(`RPM         : ${Math.round(machine.rpm)}`);
// //         console.log(`Vibration   : ${machine.vibration.toFixed(2)} mm/s`);
// //         console.log(
// //     `Fault       : ${
// //         machine.fault
// //             ? machine.faultType
// //             : "NONE"
// //     }`
// // );

// //         console.log("\n");
// //     }

// // }, 5000);

// const Machine = require("./Machine");

// const machines = [];

// for (let i = 1; i <= 5; i++) {
//     machines.push(new Machine(i));
// }

// setInterval(() => {

//     console.clear();

//     console.log("==============================================");
//     console.log("     INDUSTRIAL SENSOR SIMULATOR");
//     console.log("==============================================\n");

//     for (const machine of machines) {

//         machine.updateSensors();

//         console.log(`Machine ${machine.id}`);
//         console.log("----------------------------------------------");

//         console.log(`Temperature : ${machine.temperature.toFixed(2)} °C`);
//         console.log(`Humidity    : ${machine.humidity.toFixed(2)} %`);
//         console.log(`Voltage     : ${machine.voltage.toFixed(2)} V`);
//         console.log(`Current     : ${machine.current.toFixed(2)} A`);
//         console.log(`RPM         : ${Math.round(machine.rpm)}`);
//         console.log(`Vibration   : ${machine.vibration.toFixed(2)} mm/s`);
//         console.log(`Fault       : ${machine.faultType}`);

//         console.log("");
//     }

// }, 5000);
const Machine = require("./Machine");
const sendSensorData = require("./api");

const machines = [];

for (let i = 1; i <= 5; i++) {

    machines.push(new Machine(i));

}

setInterval(async () => {

    console.clear();

    console.log("========================================");
    console.log(" INDUSTRIAL SENSOR SIMULATOR");
    console.log("========================================");

    for (const machine of machines) {

        machine.updateSensors();

        console.log("\n-----------------------------");
        console.log(`Machine ${machine.id}`);
        console.log("-----------------------------");

        console.log(`Temperature : ${machine.temperature.toFixed(2)} °C`);
        console.log(`Humidity    : ${machine.humidity.toFixed(2)} %`);
        console.log(`Voltage     : ${machine.voltage.toFixed(2)} V`);
        console.log(`Current     : ${machine.current.toFixed(2)} A`);
        console.log(`RPM         : ${Math.round(machine.rpm)}`);
        console.log(`Vibration   : ${machine.vibration.toFixed(2)} mm/s`);

        await sendSensorData(machine);

    }

}, 5000);