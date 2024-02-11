//Note "path" is similar to "os.path" module in Python
let path = require('path');
let webpack = require('webpack');

module.exports = {

    //Note Build the "bundle" off "main.js"
    entry: './assets/scripts/main.js',

    //Note Tells webpack where to store the output files
    output: 
    {
        //Note Name the output file "bundle.js"
        'filename': 'bundle.js',

        //Note Store the file in the file path. Use an absolute path
        'path': path.resolve(__dirname, '../analytics_website/core/static')
    },

    //Note Resolve ".tsx" file first. "..." is the spread operator
    resolve: {
        extensions: ['.tsx', '.ts', '.js', '...'],
    },

    module: 
    {
        rules: 
        [
            {
              test: /\.tsx?$/,
              use: 'ts-loader',
              exclude: '/node_modules/',
            },
            {
                //Note Apply the loaders to any files with .css. 
                //Note "\ (backslash)" is used to escape the "."
                //Note "$" is used to indicate the end of the file name
                //Note "/ (fowardslach)" is a regular expression
                test: /\.css$/i,

                //Note The loaders that will be applied to the files. Evaluated from bottom-to-top. So 'css-loader' first
                use: ["style-loader", "css-loader"]
            },



            //Organization Babel Loader
            {
                test: /\.js$/,
                exclude: '/node_modules/',
                use: {
                  loader: 'babel-loader',
                  options: {
                    presets: ['@babel/preset-env']
                  }
                }
              },

            //Organization Any images loader
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource',
            },
        ]
    },     
    optimization: 
    {
        //Note Compressed the output file
        minimize: true
    },

    //Note Add this on 5/28/23. No idea what the "plugin" does
    plugins: 
    [
      new webpack.DefinePlugin
      ({
        'process.env.NODE_ENV' : JSON.stringify("development")
      })
    ],

}