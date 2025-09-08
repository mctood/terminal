import {startMultilineInput} from "../App";
import {parseCommand} from "../term/parseCommand";
import {executeScript, parseScript} from "../term/parseScript";

export function getLoopCallback(__name) {
	return async function loopCallback(term, cmd) {
		term.write(">   ")
		return new Promise(resolve => {
			let amount = parseInt(cmd._[1])
			let lines = [`${__name} ${amount}`];
			let line = ""
			let indentLevel = 1;
			const indentCommands = [
				"loop", "times"
			]

			startMultilineInput(term, async (data, dispose) => {
				switch (data) {
					case "\r": // Enter
						const command = parseCommand(line)
						if (indentCommands.includes(command._[0])) {
							indentLevel++;
						}
						if (command._[0] === "end") {
							if (indentLevel > 0) {
								indentLevel--;
								term.write("\x1b[2K\r> " + "  ".repeat(indentLevel) + "end")
							}
							if (indentLevel === 0) {
								term.write("\r\n")
								lines.push(line);
								let tokens = await parseScript(lines)
								await executeScript(tokens, term)
								dispose();
								resolve();
								return
							}
						}
						term.write("\r\n> " + "  ".repeat(indentLevel));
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
