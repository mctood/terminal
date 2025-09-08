import {parseCommand} from "./parseCommand.js";
import {Command, Repeat, RepeatTypes} from './tokens.js'
import {handleCommand} from "../App";
import {wait} from "@testing-library/user-event/dist/utils";
import {setVar} from "../commands/data/set";

/**
 * @typedef {{repeatIndex: number, endIndex: number, rep: Repeat}} Indices
 * @typedef {{error: true, message: string}} ParseError
 */

/**
 * @param lines {string[]}
 * @param repeatIndex {number}
 * @returns {Promise<Indices | ParseError>}
 */
async function handleRepeat(lines, repeatIndex) {
	let repLine = lines[repeatIndex]
	let repCommand = parseCommand(repLine);
	let type;
	let amount = parseInt(repCommand._[1])
	switch (repCommand._[0].trim()) {
		case "times":
			type = RepeatTypes.Times
			break
		case "loop":
			type = RepeatTypes.Forever
			break
	}
	const rep = new Repeat(type, amount)
	let endIndex = null;
	let endLevel = 0;

	for (let i = repeatIndex; i < lines.length; ++i) {
		let line = lines[i]
		let command = parseCommand(line);
		let commandName = command._[0]

		if (["loop", "times"].includes(commandName)) {
			endLevel++;
		}
		if (commandName === "end") {
			endLevel--;
			if (endLevel === 0) {
				endIndex = i;
				break
			}
		}
	}

	if (endIndex) {
		return {repeatIndex, endIndex, rep}
	}
	else {
		return {error: true, message: `Синтаксическая ошибка: не найден end для ${repLine} на строке ${repeatIndex + 1}`}
	}
}


/**
 * @param lines {string[]}
 * @returns {Promise<Token[]>}
 */
export async function parseScript(lines) {
	/** @type {Token[]} */
	const tokens = []

	for (let i = 0; i < lines.length; ++i) {
		let line = lines[i].trim()
		let command = parseCommand(line);
		let commandName = command._[0]
		if (commandName) {
			if (["loop", "times"].includes(commandName)) {
				let indices = await handleRepeat(lines, i);
				if (indices.error) {
					break
				}
				else {
					let rep = indices.rep;
					rep.tokens.push(await parseScript(
						lines.slice(indices.repeatIndex + 1, indices.endIndex)
					))
					tokens.push(rep)
					i = indices.endIndex
				}
			}
			else {
				tokens.push(new Command(line))
			}
		}
	}

	return tokens
}


/**
 * @param tokens {Token[]}
 * @param term {Terminal}
 * @returns {Promise<Token[]>}
 */
export async function executeScript(tokens, term) {
	for (let token of tokens) {
		if (token instanceof Command) {
			await handleCommand(token.cmd, term)
		}
		if (token instanceof Repeat) {
			if (token.type === RepeatTypes.Times) {
				for (let _ = 0; _ < token.amount; _++) {
					setVar("_loop", _)
					await executeScript(...token.tokens, term)
				}
			}
			else if (token.type === RepeatTypes.Forever) {
				while (true) {
					await executeScript(...token.tokens, term)
					await wait(token.amount)
				}
			}
		}
	}
}