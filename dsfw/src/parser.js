// DSFW Parser
import { tokenize } from "./lexer.js";

export function parse(code) {
  const tokens = tokenize(code);
  return { type: "Program", body: tokens };
}
