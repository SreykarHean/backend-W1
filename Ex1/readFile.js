//Question7

import {readFile} from 'fs/promises'
async function readMyFile(path) {
    try {
        const content = await readFile(path, "utf8")
        console.log("File content: ", content)
    } catch (err){
        console.log("Error reading file: ", err)
    }
    
}

readMyFile('./data.txt')