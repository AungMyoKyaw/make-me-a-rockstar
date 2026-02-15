import execa from 'execa';
import * as assert from 'assert';
import * as fs from 'fs';
import * as path from 'path';

import 'mocha';

const cliPath = path.join(process.cwd(), 'bin', 'src', 'cli.js');

describe('MAKE-ME-A-ROCKSTAR', () => {
  it('SHOULD RETURN HELP', async () => {
    const { stdout } = await execa(`node`, [cliPath, '--help']);
    assert.equal(stdout.includes('Examples'), true);
  });

  it('SHOULD MAKE YOU ROCKSTAR', async () => {
    await execa(`node`, [
      cliPath,
      "--lang='javascript'",
      "--day='1'",
      "--month='1'",
      "--year='1'"
    ]);
    assert.equal(fs.existsSync('make-me-a-rockstar'), true);
  });
});
