import {handleCommand, startMultilineInput} from "../../App";
import {executeScript, parseScript} from "../../term/parseScript";
import {parseCommand} from "../../term/parseCommand";

export default {
	name: 'scene',
	description: 'написать сценарий',
	aliases: ['scene'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: []}}
	 * @returns {Promise<void>}
	 */
	callback: async (term, cmd) => {
		return new Promise(resolve => {
			term.reset()
			term.writeln("\x1b[0;90mВводите команды, разделяя их переносом строки.")
			term.writeln("Чтобы выполнить скрипт, введите команду \x1b[0;91mdo\x1b[90m.\x1b[0m")
			term.write("\r\n")

			let indentLevel = 0;
			let lines = [];
			let line = ""
			const indentCommands = [
				"loop", "times"
			]

			startMultilineInput(term, async (data, dispose) => {
				switch (data) {
					case "\r": // Enter
						if (line === "do") {
							term.reset()
							let tokens = await parseScript(lines)
							dispose();
							await executeScript(tokens, term)
							resolve();
							return
						}
						const command = parseCommand(line)
						if (indentCommands.includes(command._[0])) {
							indentLevel++;
						}
						if (command._[0] === "end" && indentLevel > 0) {
							indentLevel--;
							term.write("\x1b[2K\r" + "  ".repeat(indentLevel) + "end")
						}

						term.write("\r\n" + "  ".repeat(indentLevel));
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