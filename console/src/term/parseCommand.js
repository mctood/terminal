import listArgs from 'minimist'
import parseArgs from 'shell-quote'
import {getVar} from "../commands/data/get";


export function parseCommand(str) {
	console.log(str)
	let processedStr = str.replace(/\$\w+\b/gm, (data) => {
		return getVar(data.slice(1))
	})
	let result = listArgs(parseArgs.parse(processedStr));
	result._ = result._.map(elem => elem.op === "glob" ? elem.pattern : elem)
	console.log(result)
	return result
}