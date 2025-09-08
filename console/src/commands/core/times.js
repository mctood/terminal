import {getLoopCallback} from "../loopCallback";

export default {
	name: 'times',
	description: 'выполнять блок инструкций N раз',
	aliases: ['times'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: []}}
	 * @returns {Promise<void>}
	 */
	callback: getLoopCallback("times")
}