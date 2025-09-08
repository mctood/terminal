export default {
	name: 'time',
	description: 'показать время',
	aliases: ['time'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: []}}
	 * @returns {Promise<void>}
	 */
	callback: async (term, cmd) => {
		term.writeln(new Date().toLocaleString('ru-RU'))
	}
}