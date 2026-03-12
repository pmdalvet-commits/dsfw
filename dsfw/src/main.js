// DSFW Entry Point
import { parse } from "./parser.js";
import { interpret } from "./interpreter.js";

export function runDSFW(code) {
  const ast = parse(code);
  interpret(ast);
  console.log("DSFW execution finished.");
}

// Exemplo inicial
runDSFW("table users { id: Int, name: Text }");
