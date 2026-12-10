function curve(x, y, centerX, steepness = 0.005) {
    const H = window.innerHeight;
    const W = window.innerWidth;

    const t = Math.max(0, Math.min(1, y / H));

    const boundary = centerX + W * Math.pow(t, 3);

    return -Math.tanh(steepness * (x - boundary) / W);
}

function drawBackground(event) {
    console.log(event.clientX, event.clientY);
    const canvas = document.getElementById("background");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const rectX = 20;
    const rectY = 20;

    const numberOfRectX = Math.ceil(canvas.width / rectX);
    const numberOfRectY = Math.ceil(canvas.height / rectY);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const mouseX = event.clientX;
    const mouseY = event.clientY;

    const radius = 250;

    for (let i = 0; i < numberOfRectX; i++) {
        for (let j = 0; j < numberOfRectY; j++) {

            const x = i * rectX;
            const y = j * rectY;

            const centerX = x + rectX / 2;
            const centerY = y + rectY / 2;

            const dx = centerX - mouseX;
            const dy = centerY - mouseY;

            const distance = Math.sqrt(dx * dx + dy * dy);

            const fade = Math.max(0, 1 - distance / radius);

            ctx.fillStyle = `rgb(255 0 0 / ${fade * 0.5})`;
            ctx.fillRect(x, y, rectX - 2, rectY - 2);
        }
    }
}

document.addEventListener("DOMContentLoaded", async function() {
    document.addEventListener("mousemove", drawBackground);
});
window.addEventListener("resize", drawBackground);
