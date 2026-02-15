import rawCode from './code.json';
import rawCommitMessage from './commitMessage.json';

interface LanguageData {
  code: string;
  ext: string;
}

interface CodeData {
  [language: string]: LanguageData;
}

interface Idata {
  lang: CodeData;
  messages: string[];
}

const data: Idata = {
  lang: rawCode,
  messages: rawCommitMessage.messages
};

const messageLength = data.messages.length;

const codeGen = (lang: string): string => {
  const defaultCode: string = data.lang['javascript'].code;
  const langData = data.lang[lang];
  const code: string = langData ? langData.code : defaultCode;
  return code;
};

const extGen = (lang: string): string => {
  const langData = data.lang[lang];
  const ext: string = langData ? langData.ext : 'txt';
  return ext;
};

const commitMessageGen = (): string => {
  const randomIndex = Math.floor(Math.random() * messageLength);
  const message: string = data.messages[randomIndex];
  return message;
};

const langs: string[] = Object.keys(rawCode);

export { codeGen, extGen, commitMessageGen, langs };
export type { LanguageData, CodeData, Idata };
