export default {
	name: 'exit',
	description: 'выйти из консоли',
	aliases: ['exit'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: []}}
	 * @returns {Promise<void>}
	 */
	callback: async (term, cmd) => {
		term.dispose()
	}
}