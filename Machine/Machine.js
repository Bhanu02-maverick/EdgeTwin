// // function clamp(value, min, max) {

// //     return Math.max(min, Math.min(max, value));

// // }

// // class Machine {

// //     constructor(id){

// //     this.id=id;

// //     this.temperature=45;
// //     this.humidity=55;
// //     this.voltage=220;
// //     this.current=8;
// //     this.rpm=1450;
// //     this.vibration=1.5;

// //     this.fault=false;
// //     this.faultType=null;
// //     this.faultDuration=0;

// // }
// // simulateFault() {

// //     // If machine is healthy, there is a 5% chance of developing a fault
// //     if (!this.fault && Math.random() < 0.05) {

// //         this.fault = true;

// //         const faults = [
// //             "OVERHEATING",
// //             "HIGH_VIBRATION",
// //             "HIGH_CURRENT"
// //         ];

// //         this.faultType =
// //             faults[Math.floor(Math.random() * faults.length)];

// //         this.faultDuration = 6;
// //     }

// //     // If already faulty
// //     if (this.fault) {

// //         this.faultDuration--;

// //         switch (this.faultType) {

// //             case "OVERHEATING":

// //                 this.temperature = clamp(
// //                     this.temperature + 2,
// //                     30,
// //                     90
// //                 );

// //                 break;

// //             case "HIGH_VIBRATION":

// //                 this.vibration = clamp(
// //                     this.vibration + 0.3,
// //                     0.5,
// //                     5
// //                 );

// //                 break;

// //             case "HIGH_CURRENT":

// //                 this.current = clamp(
// //                     this.current + 0.8,
// //                     5,
// //                     20
// //                 );

// //                 break;

// //         }

// //         // Fault disappears after duration ends
// //         if (this.faultDuration <= 0) {

// //             this.fault = false;

// //             this.faultType = null;

// //         }

// //     }

// // }

// //     updateSensors() {

// //     this.temperature = clamp(
// //         this.temperature + (Math.random() * 2 - 1),
// //         30,
// //         70
// //     );

// //     this.humidity = clamp(
// //         this.humidity + (Math.random() * 2 - 1),
// //         40,
// //         70
// //     );

// //     this.voltage = clamp(
// //         this.voltage + (Math.random() * 4 - 2),
// //         210,
// //         240
// //     );

// //     this.current = clamp(
// //         this.current + (Math.random() * 0.4 - 0.2),
// //         5,
// //         15
// //     );

// //     this.rpm = clamp(
// //         this.rpm + (Math.random() * 40 - 20),
// //         1200,
// //         1800
// //     );

// //     this.vibration = clamp(
// //         this.vibration + (Math.random() * 0.2 - 0.1),
// //         0.5,
// //         3
// //     );
// //   this.simulateFault();
// // }

// // }

// // module.exports = Machine;

// function clamp(value, min, max) {
//     return Math.max(min, Math.min(max, value));
// }

// class Machine {

//     constructor(id) {

//         this.id = id;

//         // Random Initial Values
//         this.temperature = 40 + Math.random() * 10;
//         this.humidity = 50 + Math.random() * 10;
//         this.voltage = 218 + Math.random() * 4;
//         this.current = 7 + Math.random() * 2;
//         this.rpm = 1400 + Math.random() * 100;
//         this.vibration = 1 + Math.random();

//         this.fault = false;
//         this.faultType = "NONE";
//         this.faultCycles = 0;
//     }

//     updateSensors() {

//         // Normal fluctuations
//         this.temperature = clamp(
//             this.temperature + (Math.random() * 2 - 1),
//             30,
//             70
//         );

//         this.humidity = clamp(
//             this.humidity + (Math.random() * 2 - 1),
//             40,
//             70
//         );

//         this.voltage = clamp(
//             this.voltage + (Math.random() * 4 - 2),
//             210,
//             240
//         );

//         this.current = clamp(
//             this.current + (Math.random() * 0.4 - 0.2),
//             5,
//             15
//         );

//         this.rpm = clamp(
//             this.rpm + (Math.random() * 40 - 20),
//             1200,
//             1800
//         );

//         this.vibration = clamp(
//             this.vibration + (Math.random() * 0.2 - 0.1),
//             0.5,
//             3
//         );

//         this.simulateFault();
//     }

//     simulateFault() {

//         // 10% chance to start fault
//         if (!this.fault && Math.random() < 0.10) {

//             this.fault = true;

//             const faults = [
//                 "OVERHEATING",
//                 "BEARING_FAILURE",
//                 "OVERLOAD"
//             ];

//             this.faultType =
//                 faults[Math.floor(Math.random() * faults.length)];

//             this.faultCycles = 6;
//         }

//         if (!this.fault)
//             return;

//         switch (this.faultType) {

//             case "OVERHEATING":

//                 this.temperature = clamp(
//                     this.temperature + (1.5 + Math.random()),
//                     30,
//                     90
//                 );

//                 this.current = clamp(
//                     this.current + (0.3 + Math.random() * 0.4),
//                     5,
//                     20
//                 );

//                 this.rpm = clamp(
//                     this.rpm - (5 + Math.random() * 10),
//                     1000,
//                     1800
//                 );

//                 break;

//             case "BEARING_FAILURE":

//                 this.vibration = clamp(
//                     this.vibration + (0.2 + Math.random() * 0.3),
//                     0.5,
//                     5
//                 );

//                 this.temperature = clamp(
//                     this.temperature + (0.5 + Math.random()),
//                     30,
//                     90
//                 );

//                 this.rpm = clamp(
//                     this.rpm - (5 + Math.random() * 8),
//                     1000,
//                     1800
//                 );

//                 break;

//             case "OVERLOAD":

//                 this.current = clamp(
//                     this.current + (0.5 + Math.random() * 0.5),
//                     5,
//                     20
//                 );

//                 this.temperature = clamp(
//                     this.temperature + (1 + Math.random()),
//                     30,
//                     90
//                 );

//                 this.voltage = clamp(
//                     this.voltage - (0.5 + Math.random()),
//                     180,
//                     240
//                 );

//                 break;
//         }

//         this.faultCycles--;

//         if (this.faultCycles <= 0) {

//             this.fault = false;
//             this.faultType = "NONE";
//         }

//     }

// }

// module.exports = Machine;

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

class Machine {

    constructor(id) {

        this.id = id;

        this.temperature = 40 + Math.random() * 10;
        this.humidity = 50 + Math.random() * 10;
        this.voltage = 218 + Math.random() * 4;
        this.current = 7 + Math.random() * 2;
        this.rpm = 1400 + Math.random() * 100;
        this.vibration = 1 + Math.random();
    }

    updateSensors() {

        this.temperature = clamp(
            this.temperature + (Math.random() * 2 - 1),
            30,
            70
        );

        this.humidity = clamp(
            this.humidity + (Math.random() * 2 - 1),
            40,
            70
        );

        this.voltage = clamp(
            this.voltage + (Math.random() * 4 - 2),
            210,
            240
        );

        this.current = clamp(
            this.current + (Math.random() * 0.4 - 0.2),
            5,
            15
        );

        this.rpm = clamp(
            this.rpm + (Math.random() * 40 - 20),
            1200,
            1800
        );

        this.vibration = clamp(
            this.vibration + (Math.random() * 0.2 - 0.1),
            0.5,
            3
        );
    }

}

module.exports = Machine;