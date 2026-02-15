# [ MAKE-ME-A-ROCKSTAR ][make-me-a-rockstar]

> Make you a rockstar polyglot developer

[![Build Status][travis]][travis-url]
[![code style: prettier][prettier]][prettier-url]
[![npm][npm-download]][npm-dl-url]
[![contributions welcome][contri]][contri-url]
[![License: MIT][license]][license-url]

## Overview

This tool generates a Git repository with backdated commits to make your GitHub contribution graph look impressive. It supports multiple programming languages and can create commits spanning years of "contributions".

**Disclaimer:** This tool is for educational and entertainment purposes only. Artificially inflating your GitHub contributions is not a substitute for actual coding experience.

## Install

```shell
npm install -g make-me-a-rockstar
```

## Usage

```shell
Usage
  $ rockstar
Options
  --polyglot    Enable polyglot mode (use all available languages)
  --lang        Programming language to use (default: javascript)
  --day         Number of days to go back from today
  --month       Number of months to go back from today
  --year        Number of years to go back from today
  --email       Git author email (REQUIRED for real use)
  --name        Git author name (REQUIRED for real use)
Examples
  $ rockstar
  $ rockstar --lang=javascript --day=1 --month=1 --year=1 --email=user@example.com --name='Mr Test'
  $ rockstar --polyglot --year=2 --email=you@example.com --name='Your Name'
```

## Supported Languages

- JavaScript
- Python
- Ruby
- Go
- Java
- C
- C++
- C#
- PHP
- Swift
- Dart
- SQL
- Bash
- Clojure
- Assembly
- COBOL
- Common Lisp

## How It Works

1. The tool creates a local Git repository
2. Generates backdated commits with random timestamps
3. Creates code files in your chosen language(s)
4. Use random commit messages to simulate real development activity

**After running, import the generated `make-me-a-rockstar` directory to your GitHub account.**

## Screenshots

### Before

[![screenshot-before][screenshot-before]][screenshot-url]

### After

[![screenshot-after][screenshot-after]][screenshot-url]

## Development

### Prerequisites

- Node.js (LTS version recommended)
- npm or yarn

### Setup

```shell
git clone https://github.com/AungMyoKyaw/make-me-a-rockstar.git
cd make-me-a-rockstar
npm install
```

### Build

```shell
npm run build
```

### Test

```shell
npm test
```

## Inspired by

- [rockstar][inspired-by]

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT - see the [LICENSE](LICENSE) file for details.

## Author

[Aung Myo Kyaw](https://github.com/AungMyoKyaw)

[inspired-by]: https://github.com/avinassh/rockstar
[make-me-a-rockstar]: https://github.com/AungMyoKyaw/make-me-a-rockstar
[screenshot-before]: ./assets/before.png
[screenshot-after]: ./assets/after.png
[screenshot-url]: #
[contri]: https://img.shields.io/badge/contributions-welcome-brightgreen.svg?style=flat-square
[contri-url]: https://github.com/AungMyoKyaw/make-me-a-rockstar/issues
[travis]: https://img.shields.io/travis/AungMyoKyaw/make-me-a-rockstar/master.svg?style=flat-square
[travis-url]: https://travis-ci.org/AungMyoKyaw/make-me-a-rockstar
[npm-download]: https://img.shields.io/npm/dt/make-me-a-rockstar.svg?style=flat-square
[npm-dl-url]: https://www.npmjs.com/package/make-me-a-rockstar
[license]: https://img.shields.io/badge/License-MIT-brightgreen.svg?style=flat-square
[license-url]: https://opensource.org/licenses/MIT
[prettier]: https://img.shields.io/badge/code_style-prettier-ff69b4.svg?style=flat-square
[prettier-url]: https://github.com/prettier/prettier
