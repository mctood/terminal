import {setStatus} from "../../App";

export default {
	name: 'inc',
	description: 'увеличить число в переменной на 1',
	aliases: ['inc'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: []}}
	 * @returns {Promise<void>}
	 */
	callback: async (term, cmd) => {
		try {
			let name = cmd._[1]
			if (localStorage.getItem(name)) {
				localStorage[name] = (Number(localStorage[name]) + 1).toString()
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