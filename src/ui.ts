import EventEmitter from 'events';
import Ora from 'ora';
import { Ora as OraType } from 'ora';

let spinner: OraType | undefined;

interface UIEvents {
  start: () => void;
  updateStatus: (text: string) => void;
  stop: () => void;
  fail: (text: string) => void;
}

const ui = (myEmitter: EventEmitter): void => {
  myEmitter.on('start', () => {
    spinner = Ora({
      text: 'Making you a rockstar programmer',
      spinner: 'weather'
    }).start();
  });

  myEmitter.on('updateStatus', (text: string) => {
    if (spinner) {
      spinner.text = text;
    }
  });

  myEmitter.on('stop', () => {
    if (spinner) {
      spinner.succeed();
    }
  });

  myEmitter.on('fail', (text: string) => {
    if (spinner) {
      spinner.fail(text);
    }
  });
};

export { ui };
export type { UIEvents };
