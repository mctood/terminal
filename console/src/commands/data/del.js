export default {
	name: 'del',
	description: 'удалить переменную',
	aliases: ['del'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: []}}
	 * @returns {Promise<void>}
	 */
	callback: async (term, cmd) => {
		try {
			if (cmd.a) {
				localStorage.clear()
			}
			else {
				let name = cmd._[1]
				localStorage.removeItem(name)
			}

		}
		catch (error) {
			console.error(error)
			term.writeln(error)
		}
	}
}