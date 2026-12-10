export const notes = [
  {
    id: "GNU-DF:v1",
    title: "Available space on a mounted filesystem",
    url: "https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html",
    command: "df -h ~/Downloads",
    explanation: "Read the Avail column for the filesystem containing Downloads. The -h option displays readable units. Use the actual folder path if Downloads is elsewhere."
  },
  {
    id: "GNU-DU:v1",
    title: "Disk space used by a folder",
    url: "https://www.gnu.org/software/coreutils/manual/html_node/du-invocation.html",
    command: "du -sh ~/Downloads",
    explanation: "Read the single total for the Downloads folder. The -s option summarizes the folder and -h displays readable units. Use the actual folder path if Downloads is elsewhere."
  }
];

const space = "(?:space|room|storage|capacity)";
const available = new RegExp("\\b(?:df|avail)\\b|\\b" + space + "\\s+(?:is\\s+)?(?:left|remaining|available|free)\\b|\\b(?:free|available|remaining)\\s+" + space + "\\b");
const used = /\bdu\b|\b(?:use|uses|using|occupies|takes up|taking up)\b|\b(?:folder|directory)\s+(?:size|usage)\b|\b(?:big|large)\b/;
const folder = /\b(?:folder|directory|downloads)\b/;
const disk = /\b(?:disk|drive|filesystem|file system|linux|ubuntu|downloads|folder|directory)\b/;
const path = /(?:^|[\s"'(])(?:~\/|\/)[\w.-]/;
const diskSpaceQuestion = /\b(?:how much|check|show|see|measure)\s+(?:disk|drive|filesystem|file system)\s+(?:space|storage)\b|\bhow much\s+(?:space|room|storage)\s+(?:do i|do we|does .*?)\s+have\b/;
const fullDisk = /\b(?:disk|drive|filesystem|file system)\b[^?.!]*\bfull\b/;
const commandContext = /\b(?:command|coreutils|terminal|difference|compare)\b/;
const unsupported = /\b(?:password|account|delete|remove|resize|partition|install|billing|quota|memory|ram)\b/;

const reclaimAction = /\b(?:reclaim|clean up|clear out|free up|make room|compress(?:ing|ion)?|archive|truncate|uninstall)\b/;
const freeSpaceRequest = /(?:^|\b(?:how (?:do|can|should) (?:i|we)|how to|can (?:i|we)|ways to)\s+)(?:please\s+)?free\s+(?:(?:more|some|enough|disk|storage)\s+)*space\b/;

export function retrieve(question) {
  const text = question.toLowerCase().replace(/\s+/g, " ").trim();
  if (unsupported.test(text) || reclaimAction.test(text) || freeSpaceRequest.test(text)) return [];
  const matches = [];
  const hasPath = path.test(text);
  const hasDiskContext = disk.test(text) || hasPath;
  const namesCommand = hasDiskContext || commandContext.test(text);
  if ((hasDiskContext && (available.test(text) || diskSpaceQuestion.test(text))) || fullDisk.test(text) ||
      (namesCommand && /\bdf\b/.test(text)) || /^df(?:\s|$)/.test(text)) matches.push(notes[0]);
  if (((folder.test(text) || hasPath) && used.test(text)) ||
      (namesCommand && /\bdu\b/.test(text)) || /^du(?:\s|$)/.test(text)) matches.push(notes[1]);
  return matches;
}

export function keywordBaseline(question) {
  const tokens = new Set(question.toLowerCase().match(/[a-z]+/g));
  const keywords = [
    ["df", "filesystem", "space", "available", "drive"],
    ["du", "folder", "directory", "size", "usage"]
  ];
  const scores = keywords.map(words => words.filter(word => tokens.has(word)).length);
  const highest = Math.max(...scores);
  return highest ? notes.filter((_, i) => scores[i] === highest) : [];
}
