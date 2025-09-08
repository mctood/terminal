import {setStatus} from "../../App";

export default {
	name: 'mul',
	description: 'умножить переменную на N',
	aliases: ['mul'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: []}}
	 * @returns {Promise<void>}
	 */
	callback: async (term, cmd) => {
		try {
			let name = cmd._[1]
			let amount = Number(cmd._[2])
			if (localStorage.getItem(name)) {
				localStorage[name] = (Number(localStorage[name]) * amount).toString()
			}
			else term.writeln(`Переменной ${name} не существует.`)

		}
		catch (error) {
			console.error(error)
			term.writeln(error)
			setStatus(1)
		}
	}
}