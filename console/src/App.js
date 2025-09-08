import './App.css';
import {Terminal} from "@xterm/xterm";
import '@xterm/xterm/css/xterm.css'
import {useEffect, useRef, useState} from "react";
import { FitAddon } from "@xterm/addon-fit";
import {logo, mobileLogo} from "./term/logo";
import {commands} from "./commands";
import {parseCommand} from "./term/parseCommand";
import {IDisposable} from "@xterm/xterm";


const IS_MOBILE = window.innerWidth <= 595;
const PROMPT = "\x1b[0;93m$\x1b[0m "
const HISTORY = ['']
let HISTORY_INDEX = 0;

const prompt = (term) => {
	term.write(PROMPT);
};

let status = 0;
export function setStatus(newStatus) {
	status = newStatus;
}
export function getStatus() {
	return status;
}



let inputBuffer = "";

async function wait(ms) {
	return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 *
 * @param cmd {string}
 * @param term {Terminal}
 */
export async function handleCommand(cmd, term) {
	// if (cmd.includes(';')) {
	// 	for (let c of cmd.split(';')) {
	// 		await handleCommand(c, term);
	// 	}
	// 	return;
	// }
	if (cmd === '') return

	let parsedCommand = parseCommand(cmd)
	let commandName = parsedCommand._[0]

	let command = commands.find(c => c.name === commandName || c.aliases.includes(commandName));
	if (command) {
		await command.callback(term, parsedCommand);
	}
	else {
		term.writeln(commandName + ": команда не найдена")
	}
	if (cmd !== HISTORY[0]) HISTORY.unshift(cmd);
	HISTORY_INDEX = 0;
}

let mainListener: IDisposable | null = null;

function attachMainListener(term) {
	// Основной обработчик команд
	mainListener = term.onData(async (data) => {
		switch (data) {
			case "\r": // Enter
				term.write("\r\n");
				await handleCommand(inputBuffer.trim(), term);
				inputBuffer = "";
				prompt(term);
				if (!mainListener) {
					attachMainListener(term)
				}
				break;
			case "\u007F": // Backspace
				if (inputBuffer.length > 0) {
					inputBuffer = inputBuffer.slice(0, -1);
					term.write("\b \b");
				}
				break;
			case "\x1b[A": // Up
				term.write(`\x1b[2K\r${PROMPT}${HISTORY[HISTORY_INDEX]}`)
				inputBuffer = HISTORY[HISTORY_INDEX]
				if (HISTORY_INDEX < HISTORY.length - 1) {
					HISTORY_INDEX++;
				}
				break;
			case "\x1b[B": // Down
				term.write(`\r${PROMPT}${HISTORY[HISTORY_INDEX]}`)
				inputBuffer = HISTORY[HISTORY_INDEX]
				if (HISTORY_INDEX > 0) {
					HISTORY_INDEX--;
				}
				console.log(HISTORY_INDEX, HISTORY)
				break;
			default:
				inputBuffer += data;
				term.write(data);
		}
	});
}


export function startMultilineInput(term, handler) {
	// Снимаем основной обработчик
	if (mainListener) {
		mainListener.dispose();
		mainListener = null;
	}

	function dispose() {
		multilineListener.dispose();
	}

	// function disposeWithoutAttaching() {
	// 	multilineListener.dispose();
	// }

	const multilineListener = term.onData(data => handler(data, dispose));
}

function App() {
	const terminalRef = useRef(document.createElement("div"));
	const xtermRef = useRef(null);

	useEffect(() => {
		void async function fetchTerminal() {
			const term = new Terminal({
				cursorBlink: true,
				rows: 20,
				cols: 80,
			});
			term.open(terminalRef.current)

			let showLogo = true;
			if (showLogo) if (IS_MOBILE) {
				for (let line of mobileLogo.split("\n")) {
					term.writeln(line);
				}
			}
			else {
				for (let line of logo.split("\n")) {
					term.writeln(line);
				}
			}

			prompt(term);

			attachMainListener(term);

			const fit = new FitAddon();
			term.loadAddon(fit)

			setTimeout(() => {
				fit.fit();
			}, 0);

			window.addEventListener("resize", () => fit.fit());

			xtermRef.current = term;
			return () => {
				term.dispose();
			}
		}()
	}, []);

	return (
		<div className={"App"}>
			<div ref={terminalRef} className={"term-container"}
			     style={{
				     height: "100vh",
				     width: "100vw",
			     }}></div>
		</div>
	);
}

export default App;
