const skippedOrTag = /(<!--[\s\S]*?-->|<(script|style|title|svg|pre|textarea)\b[\s\S]*?<\/\2>|<[^>]+>)/gi;
const oneLetterWord = /(?<![\p{L}\p{N}.,'’-])([aikosuvz])\s+(?=[\p{L}\p{N}])/giu;

export function addNonBreakingSpaces(html) {
  let result = "";
  let lastIndex = 0;
  for (const match of html.matchAll(skippedOrTag)) {
    result += html.slice(lastIndex, match.index).replace(oneLetterWord, "$1&nbsp;");
    result += match[0];
    lastIndex = match.index + match[0].length;
  }
  return result + html.slice(lastIndex).replace(oneLetterWord, "$1&nbsp;");
}
