
// =====================================
// SITE SHIELDING - SERVER SIMULATION
// =====================================

const mainStatus = document.getElementById("mainStatus");
const backupStatus = document.getElementById("backupStatus");
const trafficStatus = document.getElementById("trafficStatus");

const simulateBtn = document.getElementById("simulateBtn");
const message = document.getElementById("message");

let serverFailed = false;

simulateBtn.addEventListener("click", function () {

    if (serverFailed === false) {

        // Simulate main server failure

        mainStatus.textContent = "OFFLINE";
        mainStatus.style.color = "#ff6464";

        backupStatus.textContent = "ACTIVE";
        backupStatus.style.color = "#55e5a4";

        trafficStatus.textContent = "REDIRECTED";
        trafficStatus.style.color = "#8b9cff";

        message.textContent =
            "Main server failure detected! Backup server activated in this simulation.";

        simulateBtn.textContent = "Restore Main Server";

        serverFailed = true;

    } else {

        // Restore normal status

        mainStatus.textContent = "ONLINE";
        mainStatus.style.color = "#55e5a4";

        backupStatus.textContent = "STANDBY";
        backupStatus.style.color = "#f4bc62";

        trafficStatus.textContent = "NORMAL";
        trafficStatus.style.color = "#55e5a4";

        message.textContent =
            "Main server restored. All systems operating normally.";

        simulateBtn.textContent = "Simulate Server Failure";

        serverFailed = false;
    }

});
