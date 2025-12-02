// // Q1:
// const path=require('node:path');
// function logPath() {
//     const filePath=__filename;
//     const folderPath=__dirname;
//     console.log("foler path:" ,folderPath);
//     console.log("filePath: ", filePath);       
// }
// logPath()

// // ==========================================
// // Q2
// const path=require("node:path")
// function fileName() {
//     const filePath=__filename;
//     console.log(path.basename(__filename));  
// }
// fileName()

// // ==================================

// Q3   sssssssssssssssssssssssssssssssssssssssssssssssss

// const path=require('node:path');
// function buildPath(path) {
//     const fullPath = path.join(path.resolve, `${path.name}.${path.ext}`);
//     console.log(fullPath);
// }

// buildPath({  'users/documents',  'file',  'txt' });

// ==================================   
// // Q4
// const path=require('node:path');
// function extension() {
//     const extension=path.extname(__filename);
//     console.log(extension);
// }
// extension()
// // ==================================   
// Q5
// const path=require('node:path');
// function nameExt() {
//     const name=path.parse(__filename).name;
//     const ext=path.parse(__filename).ext;
//     console.log("name: ", name);
//     console.log("ext: ", ext);
// }
// nameExt()
// ==================================
// // Q6
// const path=require('node:path');
// function isAbsolutePath() {
//     const isAbsolute=path.isAbsolute('/usr/local/bin');
//     console.log(isAbsolute);
// }
// isAbsolutePath()
// ==================================
// Q7
// const path=require('node:path');
// function joinPaths() {
//     const fullPath=path.join('/src', 'components', 'App.js');
//     console.log(fullPath);
// }
// joinPaths()
// ==================================
// // Q8
// const path=require('node:path');
// function relativeToAbs(){
//     const relPath=path.parse(__filename).name;
//     const absPath=path.join(__dirname, relPath);
//     console.log(absPath);
// }
// relativeToAbs()
// ==================================
// //  Q9 
// const path=require('node:path')
// const fs=require('node:fs')
// const filePath=path.resolve('./folder')
// function joinTwoPaths() {
//     const fullPath = path.join('/folder1', 'folder2/file.txt');
//     console.log(fullPath);
// }
// joinTwoPaths()

// // ==================================
// // Q10
// function deleteFile() {
//     fs.unlink(filePath, (err) => {
//     if (err) {
//         console.log(err);
//     }
//     console.log("File deleted successfully.");
// });
// }
// deleteFile()

// // ==================================
// // Q11
// const path=require('node:path')
// const fs=require('node:fs')
// const filePath=path.resolve('./folder')
// function createFolder() {
//     fs.mkdir(filePath, (err) => {
//     if (err) {
//         console.log(err);
//     };

// });
// }
// createFolder();
// // ==================================
// // Q12
// const path=require('node:path')
// const fs=require('node:fs')
// const folderPath=path.resolve('./folder')
// const EventEmitter = require('node:events');
// const emitter = new EventEmitter();
// emitter.on('start', () => {
//     console.log('Welcome');
// });
// emitter.emit('start');

// // ==================================
// // Q13
// emitter.on('login', (username) => {
//     console.log('User logged in:', username);
// });
// emitter.emit('login', 'Ahmed');
// // ==================================
// // Q14
// const path=require('node:path')
// const fs=require('node:fs')

// function sync() {
//     const content = fs.readFileSync('./file.txt', 'utf8');
//     console.log('the file content =>', content);
// }
// sync();

// // // ==================================
// // Q15 
// const path=require('node:path')
// const fs=require('node:fs')

// // ==================================
// // Q16
// function checkDir() {
//     const exists = fs.existsSync('./file.txt');
//     console.log(exists);
// }
// checkDir();
// // ==================================
// Q17
const os = require('node:os');
function getOSInfo() {
    console.log({ Platform: os.platform(), Arch: os.arch() });
}
getOSInfo();
