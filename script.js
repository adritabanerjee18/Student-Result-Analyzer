let chartInstance = null;
function generateInputs() {
    let count = document.getElementById("subjectCount").value;
    let inputsDiv = document.getElementById("inputs");
    inputsDiv.innerHTML = "";
    for (let i = 1; i <= count; i++) {
        inputsDiv.innerHTML +=
            `<input type="number" min="0" max="100" placeholder="Subject ${i} Marks" class="marks">`;
    }
}
function calculate() {
    let marks = document.querySelectorAll(".marks");
    let values = [];
    let total = 0;
    if (marks.length === 0) {
        alert("Please select number of subjects!");
        return;
    }
    for (let m of marks) {
        if (m.value === "" || m.value < 0 || m.value > 100) {
            alert("Enter valid marks (0-100)");
            return;
        }
        let val = Number(m.value);
        values.push(val);
        total += val;
    }
    let avg = total / values.length;
    let percentage = (total / (values.length * 100)) * 100;
    let grade = "";
    if (avg >= 90) grade = "A";
    else if (avg >= 75) grade = "B";
    else if (avg >= 50) grade = "C";
    else grade = "D";
    let resultStatus = avg >= 40 ? "PASS ✅" : "FAIL ❌";
    document.getElementById("result").innerHTML = `
        Total: ${total}<br>
        Average: ${avg.toFixed(2)}<br>
        Percentage: ${percentage.toFixed(2)}%<br>
        Grade: ${grade}<br>
        Result: ${resultStatus}
    `;

    drawChart(values);
}
function drawChart(values) {
    let ctx = document.getElementById("chart").getContext("2d");

    if (chartInstance) {
        chartInstance.destroy();
    }
    let colors = values.map(mark => {
        if (mark < 30) return "#e74c3c";      // Red
        else if (mark < 50) return "#f39c12"; // Orange
        else return "#4CAF50";                // Green
    });
    chartInstance = new Chart(ctx, {
        type: "bar",
        data: {
            labels: values.map((_, i) => `Sub ${i + 1}`),
            datasets: [{
                label: "Marks",
                data: values,
                backgroundColor: colors
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
}