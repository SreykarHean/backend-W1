//Question6
import { Duration } from "./Duration.js"

const duration1 = new Duration(100)
console.log(duration1.toString())

const duration2 = Duration.fromMinutesAndSeconds(2, 50)
console.log(duration2.toString())

const duration3 = duration1.plus(duration2)
console.log(duration3.toString())

const duration4 = duration2.minus(duration1)
console.log(duration4.toString())