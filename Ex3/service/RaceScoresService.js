import fs from 'fs'
import { Duration } from '../model/Duration.js'
import { RaceResult } from '../model/RaceResult.js'

export class RaceResults {
    _raceResults = []

    //Question3
    addRaceResult(result) {
        this._raceResults.push(result)
    }

    //Question4 save
    saveToFile(filePath) {
        const data = JSON.stringify(this._raceResults)
        fs.writeFileSync(filePath, data, 'utf8')
        console.log(`Saved to ${filePath}`)
    }

    //Question4 load
    loadFromFile(filePath) {
        try {
            const data = fs.readFileSync(filePath, 'utf8')
            const parsed = JSON.parse(data)
            this._raceResults = parsed.map(item => 
                new RaceResult(
                    item.participantId, 
                    item.sport,
                    new Duration(item.duration._totalSeconds)
                )
            )
            console.log(`Loaded from ${filePath}`);
            return true
        } catch (err) {
            console.error("Error loading file:", err)
            return false
        }
    }

    //Question5
    getTimeForParticipant(participantId, sport) {
        const result = this._raceResults.find(
            function(res) {
                return res.participantId === participantId && res.sport === sport
            }
        )
        if (result) {
            return result.duration
        } else {
            return null
        }
    }

    //Question6
    getTotalTimeForParticipant(participant_Id) {
        const results = this._raceResults.filter(
            function (res) {
                return res.participantId === participant_Id
            }
        )
        if (results.length === 0)
            return new Duration(0)
        return results.reduce(
            function (total, res) {
            return total.plus(res.duration)
            }, 
            new Duration(0)
        )
    }
}
