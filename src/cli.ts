#!/usr/bin/env node
import fs from 'fs';
import meow from 'meow';
import EventEmitter from 'events';
import { ui } from './ui';
import { toDays, commitHistory, initRepo, commit } from './utilities';
import { codeGen, extGen, commitMessageGen, langs } from './data';

interface CliFlags {
  polyglot: boolean;
  lang: string;
  day: string;
  month: string;
  year: string;
  email: string;
  name: string;
}

const myEmitter = new EventEmitter();

const cli = meow<CliFlags>(
  `
	Usage
	  $ rockstar
  Options
    --polyglot    Enable polyglot mode (use all languages)
    --lang        Programming language to use (default: javascript)
    --day         Number of days to go back
    --month       Number of months to go back
    --year        Number of years to go back
    --email       Git author email (REQUIRED for real use)
    --name        Git author name (REQUIRED for real use)
	Examples
	  $ rockstar
	  $ rockstar --lang=javascript --day=1 --month=1 --year=1 --email=user@example.com --name='Mr Test'
`,
  {
    flags: {
      polyglot: {
        type: 'boolean',
        default: false
      },
      lang: {
        default: 'javascript',
        type: 'string'
      },
      day: {
        default: '0',
        type: 'string'
      },
      month: {
        default: '0',
        type: 'string'
      },
      year: {
        default: '0',
        type: 'string'
      },
      email: {
        default: 'user@example.com',
        type: 'string'
      },
      name: {
        default: 'Mr. Test',
        type: 'string'
      }
    }
  }
);

const { email, name, lang, day, month, year, polyglot } = cli.flags;

// Parse string values to numbers with validation
const parsedDay = parseInt(String(day), 10) || 0;
const parsedMonth = parseInt(String(month), 10) || 0;
const parsedYear = parseInt(String(year), 10) || 0;

const days = toDays(parsedDay, parsedMonth, parsedYear);

// Initialize UI
ui(myEmitter);

// Start progress
myEmitter.emit('start');

const langLists = polyglot ? langs : [lang];

(async (): Promise<void> => {
  try {
    await Promise.all(
      langLists.map(async currentLang => {
        const code = codeGen(currentLang);
        const dir = './make-me-a-rockstar';
        const file = `${dir}/${currentLang}.${extGen(currentLang)}`;
        const logs = commitHistory(days);
        await initRepo(dir);
        fs.appendFileSync(file, `${code}\n`);
        await Promise.all(
          logs.map(async date => {
            const message = commitMessageGen();
            await commit(dir, message, date, email, name);
            myEmitter.emit(
              'updateStatus',
              `Making you a rockstar ${currentLang} programmer`
            );
          })
        );
      })
    );
    myEmitter.emit('updateStatus', 'You are now a rockstar programmer');
    myEmitter.emit('stop');
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Unknown error';
    myEmitter.emit('fail', errorMessage);
    process.exit(1);
  }
})();
