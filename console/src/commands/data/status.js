import {getStatus} from "../../App";

export default {
	name: 'status',
	description: 'получить статус последней команды',
	aliases: ['?'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: []}}
	 * @returns {Promise<void>}
	 */
	callback: async (term, cmd) => {
		term.writeln(getStatus())
	}
}