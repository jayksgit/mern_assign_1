function task1() {
    return new Promise((resolve) => {
        console.log("Input");
        resolve();
    });
}

function task2() {
    return new Promise((resolve) => {
        console.log("processing");
        resolve();
    });
}

function task3() {
    return new Promise((resolve) => {
        console.log("Output");
        resolve();
    });
}

task1()
    .then(() => task2())
    .then(() => task3())
    .then(() => console.log("All steps Completed"));