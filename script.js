const canvas = document.getElementById("skillsCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth * 0.8;
    canvas.height = window.innerHeight * 0.8;
    drawCanvas();
}

function drawCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const baseRadius = Math.min(canvas.width, canvas.height) / 4;
    const textRadius = baseRadius + 80;

    drawSegmentedRing(centerX, centerY, baseRadius);
    drawCenter(centerX, centerY, baseRadius * 0.7);
    drawSkills(centerX, centerY, textRadius);
}

function drawSegmentedRing(x, y, radius) {
    const segments = ["yellow", "red", "yellow", "blue", "red", "skyblue", "blue", "yellow", "skyblue", "red", "skyblue"];
    let startAngle = -Math.PI / 2; 
    const segmentAngle = (Math.PI * 2) / segments.length;

    segments.forEach(color => {
        ctx.beginPath();
        ctx.arc(x, y, radius, startAngle, startAngle + segmentAngle);
        ctx.lineWidth = radius / 12;
        ctx.strokeStyle = color;
        ctx.stroke();
        startAngle += segmentAngle;
    });
}

function drawCenter(x, y, radius) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = "#c54b4b";
    ctx.fill();
    ctx.fillStyle = "white";
    ctx.font = "bold 20px Arial";
    ctx.textAlign = "center";
    ctx.fillText("Front End", x, y - 25);
    ctx.fillText("Developer ", x, y + 20);
    ctx.fillText(" Skills", x, y + 55);

}

function drawSkills(x, y, radius) {
    const skills = ["HTML", "CSS", "JavaScript", "DOM", "JSON", "AJAX", "Node.js", "MySQL", "Problem-Solving", "React", "Java"];
    const skillCount = skills.length;
    const angleStep = (Math.PI * 2) / skillCount;
    let startAngle = -Math.PI / 2;

    ctx.fillStyle = "#0000ff";
    ctx.font = "bold 16px Arial";
    ctx.textAlign = "center";

    skills.forEach((skill, index) => {
        const angle = startAngle + index * angleStep;

        const textX = x + Math.cos(angle) * (radius + 15);
        const textY = y + Math.sin(angle) * (radius + 15);


        const lineStartX = x + Math.cos(angle) * (radius - 60);
        const lineStartY = y + Math.sin(angle) * (radius - 60);
        const lineEndX = x + Math.cos(angle) * (radius - 5);
        const lineEndY = y + Math.sin(angle) * (radius - 5);

        ctx.fillText(skill, textX, textY);
        drawDottedLine(lineStartX, lineStartY, lineEndX, lineEndY);
    });
}

function drawDottedLine(x1, y1, x2, y2) {
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = "#cc0000";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.setLineDash([]);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
