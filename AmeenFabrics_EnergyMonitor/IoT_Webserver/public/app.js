// Monitor Firebase connection status
const connectedRef = firebase.database().ref(".info/connected");
const ledIndicator = document.getElementById("ledIndicator");

// Database Paths
const dbPathAmpsA = 'Data/ampsA';
const dbPathAmpsB = 'Data/ampsB';
const dbPathAmpsC = 'Data/ampsC';
const dbPathpfA = 'Data/pf1';
const dbPathpfB = 'Data/pf2';
const dbPathpfC = 'Data/pf3';
const dbPathvoltA = 'Data/voltA';
const dbPathvoltB = 'Data/voltB';
const dbPathvoltC = 'Data/voltC';
const dbPathpower = 'Data/power';
const dbPathimport = 'Data/import';
const dbPathexport = 'Data/export';
const dbPathpf = 'Data/pf';
const dbPathfreq = 'Data/freq';

// Database references 
var dbRefAmpsA = database.ref(dbPathAmpsA);
var dbRefAmpsB = database.ref(dbPathAmpsB);
var dbRefAmpsC = database.ref(dbPathAmpsC);
var dbRefpfA = database.ref(dbPathpfA);
var dbRefpfB = database.ref(dbPathpfB);
var dbRefpfC = database.ref(dbPathpfC);
var dbRefvoltA = database.ref(dbPathvoltA);
var dbRefvoltB = database.ref(dbPathvoltB);
var dbRefvoltC = database.ref(dbPathvoltC);
var dbRefpower = database.ref(dbPathpower);
var dbRefimport = database.ref(dbPathimport);
var dbRefexport = database.ref(dbPathexport);
var dbRefpf = database.ref(dbPathpf);
var dbReffreq = database.ref(dbPathfreq);


connectedRef.on("value", function (snapshot) {
    if (snapshot.val() === true) {
        // Connected
        ledIndicator.style.backgroundColor = "green";
        console.log("✅ Connected to Firebase RTDB.");
    } else {
        // Not connected
        ledIndicator.style.backgroundColor = "red";
        console.log("❌ MQTT Connection Error.");
    }
});

// Attach an asynchronous callback to read the data
dbRefexport.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("exportval").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});

// Attach an asynchronous callback to read the data
dbReffreq.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("Freq").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});


// Attach an asynchronous callback to read the data
dbRefpower.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("activePowerVal").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});

// Attach an asynchronous callback to read the data
dbRefimport.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("importval").innerText = snapshot.val();
    document.getElementById("importval2").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});

// Attach an asynchronous callback to read the data
dbRefvoltA.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("voltage12").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});

// Attach an asynchronous callback to read the data
dbRefvoltB.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("voltage23").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});

// Attach an asynchronous callback to read the data
dbRefvoltC.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("voltage31").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});

// Attach an asynchronous callback to read the data
dbRefAmpsA.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("current1").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});

// Attach an asynchronous callback to read the data
dbRefAmpsB.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("current2").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});

// Attach an asynchronous callback to read the data
dbRefAmpsC.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("current3").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});

// Attach an asynchronous callback to read the data
dbRefpf.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("PFTval").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});

// Attach an asynchronous callback to read the data
dbRefpfA.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("PF1val").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});

// Attach an asynchronous callback to read the data
dbRefpfB.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("PF2val").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});

// Attach an asynchronous callback to read the data
dbRefpfC.on('value', (snapshot) => {
    console.log(snapshot.val());
    document.getElementById("PF3val").innerText = snapshot.val();
}, (errorObject) => {
    console.log('The read failed: ' + errorObject.name);
});
