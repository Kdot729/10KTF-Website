//Note "path" is similar to "os.path" module in Python
let path = require('path');

module.exports = {
    //Note Build the "bundle" off "main.js"
    entry: './assets/scripts/main.js',

    //Note Tells webpack where to store the output files
    output: {
        //Note Name the output file "bundle.js"
        'filename': 'bundle.js',

        //Note Store the file in the file path. Use an absolute path
        'path': path.resolve(__dirname, 'analytics_website/core/static')
        
        // module: {
        //     rules: [
        //         {
        //             //Note Apply the loaders to any files with .css. 
        //             //Note "\ (backslash)" is used to escape the "."
        //             //Note "$" is used to indicate the end of the file name
        //             //Note "/ (fowardslach)" is a regular expression
        //             //Questionable i is the index? Used for loop, to loop through all the css files?
        //             test: /\.css$/i,
                    
        //             //Note The loaders that will be applied to the files. Evaluated from bottom-to-top. So 'css-loader' first
        //             use: [
        //                 'style-loader',
        //                 'css-loader'
        //             ]
        //         }
        //     ]
        // }

    }

}