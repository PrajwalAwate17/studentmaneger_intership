// Array of student objects
let students = [
    {
        name: "Manu",
        marks: [80, 75, 90]
    },
    {
        name: "Anu",
        marks: [60, 70, 65]
    },
    {
        name: "Ravi",
        marks: [85, 95, 88]
    }
];

// Function to calculate average
function calculateAverage(marks) {
    let sum = 0;

    for (let i = 0; i < marks.length; i++) {
        sum += marks[i];
    }

    return sum / marks.length;
}

// Display results
for (let i = 0; i < students.length; i++) {
    let avg = calculateAverage(students[i].marks);
    console.log(students[i].name + " Average: " + avg);
}