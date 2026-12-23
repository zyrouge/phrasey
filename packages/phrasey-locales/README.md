# @zyrouge/phrasey-locales

Pre-built locale codes for Phrasey.

[![npm](https://img.shields.io/npm/v/@zyrouge/phrasey-locales)](https://npmjs.com/package/@zyrouge/phrasey-locales)
[![npm](https://img.shields.io/npm/dw/@zyrouge/phrasey-locales)](https://npmjs.com/package/@zyrouge/phrasey-locales)
[![npm](https://img.shields.io/npm/l/@zyrouge/phrasey-locales)](https://github.com/zyrouge/phrasey/tree/main/packages/phrasey-locales)

Read about [Phrasey](https://zyrouge.github.io/phrasey/getting-started/).

## Installation

```bash
npm install --save-dev @zyrouge/phrasey-locales
```

## Regenerating locale data

Locale data is generated from CLDR. After updating the CLDR dependencies, regenerate `src/data.json` from the repository root:

```bash
yarn workspace @zyrouge/phrasey-locales build:data
```

The `build:data` script must be run explicitly because Yarn 4 does not run prebuild hooks.

## License

[MIT](./LICENSE)
