const fse = require('fs-extra');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'wordbank.csv');
const destDir = path.join(__dirname, '..', 'dist', 'win-unpacked', 'wordbank.csv');

fse.copy(srcDir, destDir, (err) => {
    if (err) {
        return console.error(err);
    }
    console.log('wordbank.csv copied successfully!');
});