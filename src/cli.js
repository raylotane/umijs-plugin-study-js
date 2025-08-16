const Service = require('./Service');

new Service({
    plugins: [
        require.resolve("./plugins/onStart"),
        require.resolve("./plugins/onEnd"),
        require.resolve('./plugins/version'),
        require.resolve('./plugins/other'),
    ],
}).run({
    name: "version",
    args: [],
})