module.exports = class PluginApi {
    service = null
    constructor({ service }) {
        this.service = service
    }

    register({ key, fn }) {
        this.service.hooks[key] ||= []
        this.service.hooks[key].push(fn)
    }

    registerCommand(opt) {
        const { name } = opt
        this.service.command[name] = opt
    }

    registerMethod(opt) {
        const { name } = opt
        this.service.pluginMethods[name] = {
            name,
            fn: (fn) => {
                // 注册 hook
                this.register({
                    key: name,
                    fn
                })
            }
        }
    }
}