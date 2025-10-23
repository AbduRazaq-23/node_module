import fs from "fs";

// fs.readFile("example.txt", "utf-8", (err, data) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log(data);
//   }
// });

// const data = fs.readFileSync("example.txt", "utf-8");
// console.log(data);

// fs.writeFile("example.txt", "hello and write it ", (err) => {
//   if (err) throw err;
//   console.log("file written succesfully");
// });

// fs.appendFile("example.txt", "\n write me in new line", (err) => {
//   if (err) throw err;
//   console.log("write successfully in new line");
// });

// fs.unlink("file.txt", (err) => {
//   if (err) throw err;
//   console.log("succesfully deleted file.txt!");
// });
// fs.mkdir("example.txt", (err) => {
//   if (err) throw err;
//   console.log("succesfully created!");
// });
// fs.readdir(".", (err, files) => {
//   if (err) throw err;
//   console.log("all folder", files);
// });

import path from "path";

// const file = path.join(__dirname, "folder", "example.txt");
// console.log(file);

// console.log(path.basename("/src/index.js"));
// console.log(path.extname("/src/index.js"));
// console.log(path.dirname("/src/index.js"));

// const parsed = path.parse("/src/index.js");
// console.log(parsed);

// const formated = path.format(parsed);
// console.log(formated);

import os from "os";

// console.log("OS type", os.type());
// console.log("OS platform", os.platform());
// console.log("OS Architecture", os.arch());
// console.log("Total Memory:", os.totalmem());
// console.log("Free Memory:", os.freemem());
// console.log("User Info:", os.userInfo());
// console.log("Uptime (seconds):", os.uptime());
// console.log("CPUs:", os.cpus().length);

// console.log(process.env.NODE_ENV); // development / production
// console.log(process.cwd());
// console.log(process.argv);
// process.on("exit", () => {
//   console.log("Process is exiting...");
// });
