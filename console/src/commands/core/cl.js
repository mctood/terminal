export default {
	name: 'cl',
	description: 'очистить экран',
	aliases: ['clear', 'cls'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: {}}}
	 * @returns {Promise<void>}
	 */
	callback: async (term, cmd) => {
		term.reset()
	}
}