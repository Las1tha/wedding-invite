const weddingDate = new Date("July 31, 2026 09:30:00");

function updateTimer(){

    const now = new Date();
    const diff = weddingDate - now;

    const days = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff / (1000*60*60)) % 24);
    const mins = Math.floor((diff / (1000*60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    document.getElementById("timer").innerHTML =
        `${days}d ${hours}h ${mins}m ${secs}s`;
}

setInterval(updateTimer,1000);
updateTimer();