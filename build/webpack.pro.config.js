// 这是一个模块，其配置被导出以供其他模块使用
module.exports = {
    // 输出配置
    output: {
        // 清除之前可能存在的输出文件，以便每次构建时都生成新的输出
        clean: true,
        // 输出的文件名
        filename: 'sdk.js',
        // 定义库的属性
        library: {
            // 库的名称
            name: 'WYSDK',
            // 库的类型，这里设置为通用模块定义（UMD），这样库可以在各种环境中使用，包括AMD, CommonJS和全局变量
            type: 'umd',
            // 导出库的默认导出，这样其他模块可以通过导入这个库来使用其默认导出
            export: 'default',
        },
        // 设置全局对象的名称，这样库就可以在全局环境中使用，尤其是在Node.js中，它默认使用CommonJS模块，需要这个设置才能支持全局变量
        globalObject: 'this', // 添加这个才能支持node的commonjs
    },

    // 外部依赖，这些依赖不会被包含在输出的库中，而是在使用库的代码中单独引入
    externals: {
        // lodash库，它是一个流行的JavaScript实用程序库
        lodash: {
            // 在CommonJS中使用的名称（例如Node.js）
            commonjs: 'lodash',
            // 在CommonJS2中使用的名称（例如一些旧的Node.js版本）
            commonjs2: 'lodash',
            // 在AMD中使用的名称
            amd: 'lodash',
            // 在全局环境中使用的名称，这样在浏览器或其他支持全局变量的环境中可以直接使用它，无需导入
            root: '_',
        },
    },

    // 插件列表，这里没有指定任何插件，所以这是一个空的数组
    plugins: [],
};

// library: 'WYSDK',
// libraryTarget: 'umd',
// libraryExport: 'default',
// globalObject: 'this', // 添加这个才能支持node的commonjs
