// Global Objects

console.log("Current Directory:", __dirname);
console.log("Current File:", __filename);

console.log("Node Version:", process.version);
console.log("Platform:", process.platform);

// Command Line Arguments
console.log("\n Entered - Command Line Arguments:");

process.argv.forEach((arg, index) => {
    console.log(`Argument ${index}: ${arg}`);
});