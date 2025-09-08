import {handleCommand, startMultilineInput} from "../../App";
import {wait} from "@testing-library/user-event/dist/utils";
import {executeScript, parseScript} from "../../term/parseScript";
import {Repeat} from "../../term/tokens";

export default {
	name: 'repeat',
	description: 'повторить инструкции',
	aliases: ['rep'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: []}}
	 * @returns {Promise<void>}
	 */
	callback: async (term, cmd) => {
		let type = cmd._[1]
		let amount = parseInt(cmd._[2])
		if (!type) {
			term.writeln("Укажите тип цикла:")
			term.writeln("forever N - повторять всегда раз в N миллисекунд")
			term.writeln("times N - повторить N раз")
			return
		}
		term.write(">   ")
		return new Promise(resolve => {
			let lines = [`repeat ${type} ${amount}`];
			let line = ""

			startMultilineInput(term, async (data, dispose) => {
				switch (data) {
					case "\r": // Enter
						if (line === "end") {
							term.write("\r\n")
							lines.push(line);
							let tokens = await parseScript(lines)
							await executeScript(tokens, term)
							dispose();
							resolve();
							return
						}
						term.write("\r\n>   ");
						lines.push(line);
						line = "";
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