// //Question4

// import fs from "fs"
// const filePath = "./hello.txt"; 
// // Write to a file (synchronously) 
// fs.writeFileSync(filePath, "Hello, Node.js beginner!"); 
// // Read the file (synchronously) 
// const content = fs.readFileSync(filePath, "utf8"); 
// console.log("File content:", content); 



//Question5

import fs from 'fs'
const filePath = "./hello.txt"

async function asynctype() {
    await fs.promises.writeFile(filePath, "Hello, Node.js beginner!")
    console.log("File written!")

    const content = await fs.promises.readFile(filePath, "utf8")
    console.log("File content: ", content)
}
asynctype()




