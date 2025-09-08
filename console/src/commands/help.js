import core from "./core";
import data from "./data";

const packs = [
	{
		name: "core",
		description: "основные команды",
		pack: core
	},
	{
		name: "data",
		description: "работа с памятью",
		pack: data
	},
]

export default {
	name: 'help',
	description: 'Help',
	aliases: ['help'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: {}}}
	 * @returns {Promise<void>}
	 */
	callback: async (term, cmd) => {
		let packName = cmd._[1]

		if (!packName) {
			term.writeln("Есть несколько разделов команд:\r\n")

			for (let pack of packs) {
				term.writeln(`\x1b[36m${pack.name}\x1b[0m - ${pack.description}`)
			}

			term.writeln("\r\nПолучить помощь по разделу:")
			term.writeln("\x1b[33mhelp <раздел>\x1b[0m")
		}
		else {
			let pack = packs.find(p => p.name === packName)

			if (pack) {
				term.writeln(`Команды раздела ${packName}:\r\n`)

				for (let command of pack.pack) {
					term.writeln(`\x1b[36m${command.name}\x1b[0m - ${command.description}`)
				}
			}
			else term.writeln(`Раздел команд не найден`)

		}

	}
}