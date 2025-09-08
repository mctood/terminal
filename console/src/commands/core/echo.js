export default {
	name: 'echo',
	description: 'вывести сообщение',
	aliases: ['echo'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: []}}
	 * @returns {Promise<void>}
	 */
	callback: async (term, cmd) => {
		if (cmd.l) {
			term.write(cmd._.slice(1).join(' '))
		}
		else {
			term.writeln(cmd._.slice(1).join(' '))
		}
	}
}