//Question2
import { Duration } from "./Duration.js"

export class RaceResult {
    participantId
    sport
    duration

    constructor(participantId, sport, duration){
        this.participantId = participantId
        this.sport = sport
        this.duration = duration
    }
}
