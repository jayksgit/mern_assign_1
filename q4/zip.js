const fs = require("fs");
const archiver = require("archiver");

const output = fs.createWriteStream("./p4/output.zip");
const archive = archiver("zip");

archive.pipe(output);

archive.directory("./q4/myFolder/", false);
archive.finalize();
output.on("close", () => {
  console.log("Zip file created!");
});
