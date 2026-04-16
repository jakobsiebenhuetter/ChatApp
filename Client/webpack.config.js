const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    mode: 'development',
    entry: './src/main/Playground.ts',
    output: {
        filename: 'chatapp.bundle.js',
        path: path.resolve(__dirname,'../build')
    },

    plugins: [
        new HtmlWebpackPlugin({
            template: './src/index.html'
        })
    ],

    module: {
        rules: [
            {
                test: /\.ts$/,
                use: 'ts-loader',
                exclude: /node_modules/,
                exclude: /backend/
            },
            {
                test: /\.css$/i,
                use: ["style-loader", "css-loader", "postcss-loader"],
                exclude: /node_modules/, 
                exclude: /backend/
            },
        ],
        
    },
    resolve: {
        extensions: ['.ts', '.js'],
  }
}