export function setVar(name, value) {
	if (name) localStorage[name] = value
}

export default {
	name: 'set',
	description: 'задать значение переменной',
	aliases: ['set'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: []}}
	 * @returns {Promise<void>}
	 */
	callback: async (term, cmd) => {
		try {
			let name = cmd._[1]
			if (name) localStorage[name] = cmd._[2]
		}
		catch (error) {
			console.error(error)
			term.writeln(error)
		}
	}
}