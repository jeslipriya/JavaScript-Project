let alarmTime = null;
let isAlarmActive = false;

function updateClock(){    
    const now = new Date();
    let hours = now.getHours();
    const mins = now.getMinutes();
    const secs = now.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;

    const hh = String(hours).padStart(2, '0');
    const mm = String(mins).padStart(2, '0');
    const ss = String(secs).padStart(2, '0');
    document.getElementById("clock").innerText = `${hh}:${mm}:${ss} ${ampm}`;
    document.getElementById("date").innerText = now.toDateString();

    if (isAlarmActive && alarmTime === `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`) {
        document.getElementById("alarmSound").play();
        isAlarmActive = false;
    }
}

function setAlarm(){
    const input = document.getElementById("alarmTime").value;
    if (!input) return alert("Set a valid alarm time");

    alarmTime = input;
    isAlarmActive = true;

    const [hours, minutes] = input.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    const formattedTime = `${displayHour}:${minutes} ${ampm}`;

    document.getElementById("alarmDisplay").innerText = `Alarm set for ${formattedTime}`;
    document.getElementById("alarmSetInfo").style.display = "block";
    alert(`Alarm set for ${formattedTime}`);
}

function stopAlarm(){
    const sound = document.getElementById("alarmSound");
    sound.pause();
    sound.currentTime = 0;
    alarmTime = null;
    isAlarmActive = false;
    document.getElementById("alarmSetInfo").style.display = "none";
    alert("Alarm stopped");
}

setInterval(updateClock, 1000);
updateClock();
