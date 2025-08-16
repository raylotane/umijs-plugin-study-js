const { AsyncSeriesWaterfallHook } = require("tapable")
const PluginApi = require("./PluginApi");


const proxyPluginApi = (opt) => {
    return new Proxy(opt.pluginApi, {
        get(target, prop) {
            if (opt.service.pluginMethods[prop]) {
                return opt.service.pluginMethods[prop].fn
            }
            return target[prop]
        }
    })
}

module.exports = class Service {
    plugins = {}
    command = {}
    hooks = {}
    pluginMethods = {}
    constructor(opt) {
        this.plugins = opt.plugins || []
    }
    run(opt) {
        const { name } = opt

        /**
         * 对每一个插件进行初始化
         */
        while (this.plugins.length) {
            this.initPlugins(this.plugins.shift());
        }

        this.applyPlugin({ key: 'onStart' })

        const command = this.command[name]

        if (!command) {
            throw new Error(`${name} command is not exits`)
        }


        command.fn && command.fn()


        this.applyPlugin({ key: 'onEnd' })
    }

    initPlugins(pluginPath) {
        const ret = this.getPlugin(pluginPath);
        const pluginApi = new PluginApi({
            service: this
        })

        const proxyPluginApiObj = proxyPluginApi({ service: this, pluginApi })

        ret(proxyPluginApiObj)
    }

    getPlugin(pluginPath) {
        return require(pluginPath)
    }

    applyPlugin({ key = "" }) {
        const hooks = this.hooks[key] || []
        const tEvent = AsyncSeriesWaterfallHook(["_"])

        while (hooks.length) {
            const fn = hooks.shift()
            tEvent.tapPromise(key,
                async () => {
                    await fn()
                }
            )
        }

        return tEvent.promise(1)
    }

};
