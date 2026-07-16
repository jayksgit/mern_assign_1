const fs = require("fs");

fs.writeFile("demo.txt", "Hello World!", (err) => {
    if (err) throw err;
    console.log("File created successfully.");

    fs.readFile("demo.txt", "utf8", (err, data) => {
        if (err) throw err;
        console.log("File Content:");
        console.log(data);

        fs.appendFile("demo.txt", "\nWelcome to Node.js", (err) => {
            if (err) throw err;
            console.log("Data appended successfully.");

            fs.readFile("demo.txt", "utf8", (err, data) => {
                if (err) throw err;
                console.log("Updated File Content:");
                console.log(data);

                // Delete file
                fs.unlink("demo.txt", (err) => {
                    if (err) throw err;
                    console.log("File deleted successfully.");
                });
            });
        });
    });
});