import dayjs from "dayjs";
import customParseFormat from 'dayjs/plugin/customParseFormat.js'


dayjs.extend(customParseFormat)


console.log("Fecha actual: " + dayjs().format("DD/MM/YYYY"))
console.log("Hora actual: " + dayjs().format("HH:mm:ss"))

