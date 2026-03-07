function Clock() {
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes();
    const s = now.getSeconds();
    const time = `${h}:${m}:${s}`;
    // console.log(time);
    const clockElement =document.querySelector('#Clock');
    clockElement.textContent = time;
}
setInterval(Clock, 1000);
