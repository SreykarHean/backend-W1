import { RaceResults } from "./service/RaceScoresService.js"

const raceManager = new RaceResults()

async function main() {
    raceManager.loadFromFile('./data/raceScores.json')


    const time1 = raceManager.getTimeForParticipant('participant1', 'swim')
    if (time1 !== null) {
        console.log(time1.toString())
    } else {
        console.log('Time not found')
    }

    const totalTime1 = raceManager.getTotalTimeForParticipant('participant1')
    console.log(totalTime1.toString())
}

main()