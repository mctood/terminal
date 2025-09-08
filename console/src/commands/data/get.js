export function getVar(name) {
	return localStorage.getItem(name)
}


export default {
	name: 'get',
	description: 'получить значение переменной',
	aliases: ['get'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: []}}
	 * @returns {Promise<void>}
	 */
	callback: async (term, cmd) => {
		try {
			let name = cmd._[1]
			if (localStorage.getItem(name)) {
				term.writeln(localStorage[name])
			}
			else term.writeln(`Переменной ${name} не существует.`)
		}
		catch (error) {
			console.error(error)
			term.writeln(error)
		}
	}
}