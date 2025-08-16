module.exports = (api) => {

    api.onStart(() => {
        console.log("onStart runing in version plugins");
    })

    api.registerCommand({
        name: 'version',
        description: 'Show the current version of the application',
        fn: () => {
            const version = require('../../package.json').version;
            console.log(`Current version: ${version}`);
        },
    });
}
