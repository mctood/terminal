import help from "./help.js";
import core from "./core/index";
import data from "./data/index";
import math from "./math";

export const commands = [
	help,
	...core,
	...data,
	...math
]
