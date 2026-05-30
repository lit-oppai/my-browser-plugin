// !!! https://eslint.org/docs/latest/integrate/nodejs-api#-new-eslintoptions
// !!! 未被验证，应该使用 .eslintrc.js 文件
// !!! 根据 npm 文档

const path = require('node:path');
// import 在 node 中使用，需要开启 esm 模式
/* 
    import 在 node 中使用，需要开启 esm 模式
    1、package.json 中添加 "type": "module"
    2、文件后缀名改为 .mjs
*/
// import {path} from 'path';

// export default{
module.exports = () => ({
    // Add your ESLint options here

    // 缓存linting结果，以提高性能
    cache: true,
    // 位置：默认为 node_modules/.cache/eslint-webpack-plugin/.eslintcache
    cacheLocation: path.resolve(__dirname, 'node_modules/.cache/eslint-webpack-plugin/.eslintcache'),
    // Q: configType 是干什么的？ type configType = 'flat' | 'eslintrc';
    // A: configType 是用来指定配置文件的类型的，有两个值：'flat' 和 'eslintrc'，默认为 'flat'
    // ？？？
    configType: 'flat',
    // 文件根目录的路径
    context: path.resolve(__dirname, 'src/'), // compiler.context
    // 
    eslintPath: 'eslint',
    extensions: ['js', 'jsx', 'ts', 'tsx'],
    exclude: ['node_modules'],
    // 资源排除 RegExp
    resourceQueryExclude: [],
    //
    files: ['**/*.{js,jsx,ts,tsx}'],
    // 自动修复
    fix: true,
    /* 
    type formatter = string| (
        results:  Array<import('eslint').ESLint.LintResult>,
        data?: import('eslint').ESLint.LintResultData | undefined
    ) => string
    */
    formatter: 'stylish',
    // Lint 仅更改文件，在启动时跳过 lint。默认为 false
    lintDirtyModulesOnly: false,
    // 将跨线程池运行 lint 任务。除非您指定数字，否则池大小是自动的。
    threads: false,
    // 始终发送错误,默认为 true
    emitError: true,
    // 始终发送警告，默认为 true
    emitWarning: true,
    // 如果有任何错误，将导致模块构建失败，禁用设置为false 。
    failOnError: true,
    // 如果为true，有任何警告，将导致模块构建失败
    failOnWarning: false,
    // 仅仅报告错误
    quite: true,
    /* 
    type outputReport =
        | boolean
        | {
            filePath?: string | undefined;
            formatter?:
                | (
                    | string
                    | ((
                        results: Array<import('eslint').ESLint.LintResult>,
                        data?: import('eslint').ESLint.LintResultData | undefined,
                    ) => string)
                )
                | undefined;
            };
    */
    outputReport: false,
});