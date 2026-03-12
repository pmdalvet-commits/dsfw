export function where(condition) {
  return { type: "WHERE", condition };
}
