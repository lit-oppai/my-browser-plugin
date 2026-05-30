// Generated using webpack-cli https://github.com/webpack/webpack-cli

const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const WorkboxWebpackPlugin = require('workbox-webpack-plugin');

const isProduction = process.env.NODE_ENV == 'production';


const stylesHandler = MiniCssExtractPlugin.loader;

// @start : Add my custom
const glob = require('glob');
const CONFIG = {
    "PORT": 3333,
    "CRX_V3": false,
    "FIREFOX": false,
    "SRC": "../src",
    "DEV": "../dev",
    "PROD": "../dist",
    "PUBLIC": "../public",
    "ZIP": "../zip"
}
const entry = {};
// 基座应用
// ['app', 'worker', 'option'].map((item) => {
//     entry[item] = path.resolve(__dirname, `${CONFIG.SRC}/${item}.ts`);
// });
// 插件
// glob.sync('src/widget/*/index.{ts,tsx}').forEach((item) => {
//     const keys = item.split('/');
//     entry[`${keys[1]}/${keys[2]}`] = path.resolve(__dirname, `../${item}`);
//     console.log(keys, entry[`${keys[1]}/${keys[2]}`]);

// });

// console.log(entry);

// three-party plugins
const WebpackBar = require('webpackbar');
const EslintPlugin = require('eslint-webpack-plugin');
const StyleEslintPlugin = require('stylelint-webpack-plugin');
const eslint_options = require('./configs/eslint-webpack-plugin.js');
// 压缩 js
const TerserPlugin = require('terser-webpack-plugin');
// 压缩 css
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');


// @end : Add my custom

const config = {
    entry: {
        app: './src/app.ts',
        // background: './src/background.ts',
        // content: './src/content.ts',
        // popup: './src/popup.ts',
        // options: './src/options.ts',
    },
    output: {
        path: path.resolve(__dirname, 'dist'),
    },
    devServer: {
        open: true,
        host: 'localhost',
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: 'index.html',
        }),

        new MiniCssExtractPlugin({
            filename: '[name].css',
            chunkFilename: '[id].css',
        }),

        // Add your plugins here
        // Learn more about plugins from https://webpack.js.org/configuration/plugins/
        new WebpackBar(),
        new EslintPlugin(eslint_options),
        new StyleEslintPlugin(),
    ],
    module: {
        rules: [
            {
                test: /\.(ts|tsx)$/i,
                loader: 'ts-loader',
                exclude: ['/node_modules/'],
            },
            {
                test: /\.s[ac]ss$/i,
                use: [stylesHandler, 'css-loader', 'postcss-loader', 'sass-loader'],
            },
            {
                test: /\.css$/i,
                use: [stylesHandler, 'css-loader', 'postcss-loader'],
            },
            {
                test: /\.(eot|svg|ttf|woff|woff2|png|jpg|gif)$/i,
                type: 'asset',
            },

            // Add your rules for custom modules here
            // Learn more about loaders from https://webpack.js.org/loaders/
        ],
    },
    resolve: {
        extensions: ['.tsx', '.ts', '.jsx', '.js', '...'],
    },
    optimization: {
        // minimize -- 开发环境下，是否压缩
        minimize: true,
        minimizer: [
            new TerserPlugin({
                // test: /\.js(\?.*)?$/i,
                // include: /\.js(\?.*)?$/i,
                // exclude: /\.js(\?.*)?$/i,
                parallel: true, // 开启多进程压缩, 默认 os.cpus().length - 1 
                // 自定义压缩函数
                // minify:(input, sourceMap, minimizerOptions, extractsComments) => ({ map, code, warnings: [], errors: [], extractedComments: [] })
                // 剥离注释
                extractComments: false,
                // 
                terserOptions: {
                    parse: {
                        // 我们希望 terser 解析 ecma 8 代码。然而，我们不希望它
                        // 应用任何将有效的 ecma 5 代码转换为无效 ecma 5 代码的最小化步骤。
                        // 这就是为什么 'compress' 和 'output' 部分只应用对 ecma 5 安全的转换。
                        // https://github.com/facebook/create-react-app/pull/4234
                        ecma: 8,
                    },
                    compress: {
                        ecma: 5,
                        warnings: false,
                        // 因为 Uglify 破坏了看似有效的代码而被禁用：
                        // https://github.com/facebook/create-react-app/issues/2376
                        // 进一步调查中：
                        // https://github.com/mishoo/UglifyJS2/issues/2011
                        comparisons: false,
                        // 因为 Terser 破坏了看似有效的代码而被禁用：
                        // https://github.com/facebook/create-react-app/issues/5250
                        // 进一步调查中：
                        // https://github.com/terser-js/terser/issues/120
                        inline: 2,
                    },
                    mangle: {
                        safari10: true,
                    },
                    // 为了在 devtools 中进行性能分析而添加
                    keep_classnames: isProduction,
                    keep_fnames: isProduction,
                    output: {
                        ecma: 5,
                        comments: false,
                        // 因为默认情况下 emoji 和正则表达式没有被正确地压缩
                        // https://github.com/facebook/create-react-app/issues/2488
                        ascii_only: true,
                    },
                },
            }),
            new CssMinimizerPlugin({
                // test: /\.js(\?.*)?$/i,
                // include: /\.js(\?.*)?$/i,
                // exclude: /\.js(\?.*)?$/i,
                parallel: true, // 开启多进程压缩, 默认 os.cpus().length - 1 
                // 自定义压缩函数
                // minify: Function | Array<Function> |
                // minimizerOptions: 对应 minify 函数的参数 : Object | Array<Object>
                
            }),
        ],
    }
};

module.exports = () => {
    if (isProduction) {
        config.mode = 'production';


        config.plugins.push(new WorkboxWebpackPlugin.GenerateSW());

    } else {
        config.mode = 'development';
    }
    return config;
};
