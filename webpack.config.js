//Note "path" is similar to "os.path" module in Python
let path = require('path');

module.exports = {
    //Note Build the "bundle" off "main.js"
    entry: './assets/scripts/main.js',

    //Note Tells webpack where to store the output files
    output: {
        
        //Note Store the file in the folder "core" under the "static" folder
        'path': path.resolve(__dirname, 'core', 'static'),

        //Note Name the output file "bundle.js"
        'filename': 'bundle.js'
    }

}