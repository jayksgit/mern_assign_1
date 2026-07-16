const extract = require("extract-zip");

async function extractZip() {
    try {
        await extract("./q4/output.zip", {
            dir: __dirname + "/extracted"
        });

        console.log("Zip extracted successfully.");
    } catch (err) {
        console.log(err);
    }
}

extractZip();