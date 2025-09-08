import {handleCommand, startMultilineInput} from "../../App";
import {wait} from "@testing-library/user-event/dist/utils";
import {executeScript, parseScript} from "../../term/parseScript";
import {Repeat} from "../../term/tokens";
import {getLoopCallback} from "../loopCallback";
import {Terminal} from "@xterm/xterm";

export default {
	name: 'sleep',
	description: 'подождать N мс',
	aliases: ['wait'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: []}}
	 * @returns {Promise<void>}
	 */
	callback: async (term: Terminal, cmd) => {
		let time = parseInt(cmd._[1])
		await wait(time)
	}
}