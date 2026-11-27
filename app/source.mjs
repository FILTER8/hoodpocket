export function sourceInfo(code) {
  const lines=code.split(/\r\n|\n|\r/);
  const last=[...lines].reverse().find(x=>x.trim())||'';
  return {lines:lines.length,bytes:new TextEncoder().encode(code).length,last};
}
export function sourceLabel(code) {const i=sourceInfo(code);return `${i.lines} lines / ${i.bytes} UTF-8 bytes`;}
export function syntaxMessage(error,code) {
  const i=sourceInfo(code);
  return `Lua syntax error: ${error}\nReceived ${sourceLabel(code)}.\nLast non-empty line: ${i.last}${String(error).includes('<eof>')?'\nSource ends unexpectedly. Check that the entire script was copied, or use OPEN .LUA.':''}`;
}
