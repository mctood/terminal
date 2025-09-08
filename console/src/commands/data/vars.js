import {getStatus} from "../../App";

function allStorage() {
	let values = [],
		keys = Object.keys(localStorage),
		i = keys.length;
	while ( i-- ) {
		values.push( localStorage.getItem(keys[i]) );
	}
	return values;
}

export default {
	name: 'vars',
	description: 'список всех переменных',
	aliases: ['vars'],
	/**
	 * @param term {Terminal}
	 * @param cmd {{_: []}}
	 * @returns {Promise<void>}
	 */
	callback: async (term, cmd) => {
		try {
			term.writeln("Всего " + localStorage.length)
			for (let v of Object.keys(localStorage)) {
				term.writeln(`${v}\t\t${localStorage[v]}`)
			}
		}
		catch (error) {
			console.error(error)
			term.writeln(error)
		}
	}
}