module.exports = (api) => {

    api.onStart(() => {
        console.log("onStart runing in other plugins");
    })

    api.onEnd(() => {
        console.log("onEnd runing in other plugins");
    })

}
