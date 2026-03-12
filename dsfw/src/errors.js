// DSFW Error handling
export function dsfwError(msg) {
  throw new Error("DSFW Error: " + msg);
}
