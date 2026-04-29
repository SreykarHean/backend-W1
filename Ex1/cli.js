//Question10
import { writeFile} from 'fs/promises'

const fileName = process.argv[2]

async function createEmptyFile() {
    if (!fileName){
        console.error("Please provide a filename!")
        return
    }

    await writeFile(fileName, "something")
    console.log(`File "${fileName}" created successfully!`)
    
}
createEmptyFile()