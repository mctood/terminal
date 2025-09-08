import {startMultilineInput} from "../../App";
import {setVar} from "../data/set";


export default {
	name: 'read',
	description: 'записать ввод пользователя в переменную',
	aliases: ['input'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: []}}
	 * @returns {Promise<void>}
	 */
	callback: async (term, cmd) => {
		return new Promise((resolve) => {
			let line = ""
			let varName = cmd._[1]
			startMultilineInput(term, async (data, dispose) => {
				switch (data) {
					case "\r": // Enter
						term.write("\r\n")
						varName && setVar(varName, line);
						dispose()
						resolve()
						break;
					case "\u007F": // Backspace
						if (line.length > 0) {
							line = line.slice(0, -1);
							term.write("\b \b");
						}
						break;
					default:
						line += data;
						term.write(data);
				}
			})
		})
	}
}