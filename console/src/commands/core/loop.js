import {handleCommand, startMultilineInput} from "../../App";
import {wait} from "@testing-library/user-event/dist/utils";
import {executeScript, parseScript} from "../../term/parseScript";
import {Repeat} from "../../term/tokens";
import {getLoopCallback} from "../loopCallback";

export default {
	name: 'loop',
	description: 'выполнять блок инструкций раз в N мс',
	aliases: ['forever'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: []}}
	 * @returns {Promise<void>}
	 */
	callback: getLoopCallback("loop")
}