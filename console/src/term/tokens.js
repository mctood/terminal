/**
 * @abstract
 */
class Token {}

export class Command extends Token {
	/**
	 * @param cmd {string}
	 */
	constructor(cmd) {
		super();
		this.cmd = cmd;
	}
}

export class RepeatTypes {
	static Times = "times";
	static Forever = "forever";
}

export class Repeat extends Token {
	/**
	 * @param type {RepeatTypes | string}
	 * @param amount {number}
	 */
	constructor(type, amount) {
		super();
		this.type = type;
		this.amount = amount;
		this.tokens = []
	}
}

export class TokenError extends Token {
	constructor(message: string) {
		super();
		this.message = message;
	}
}