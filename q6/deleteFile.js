const fs = require("fs");
const unlinkPromise = (filePath) => {
  return new Promise((resolve, reject) => {
    fs.unlink(filePath, (err) => {
      if (err) {
        reject(err);
      }
      resolve("File Deleted");
    });
  });
};

unlinkPromise("./q6/test.txt")
  .then(console.log("File Deleted"))
  .catch((err) => console.log(err));
