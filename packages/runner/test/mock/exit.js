const process = require('node:process')

// usage: node exit.js <delay> <exitCode>
const [delay, exitCode] = process.argv.slice(2).map(Number)

setTimeout(() => process.exit(exitCode), delay)
