# open-booking-engine

Resource reservations and availability with conflict detection.

**Developer preview · MIT**

Pass UTC epoch milliseconds. The end instant is exclusive, so adjacent appointments are valid. Single process, in memory. Persist reservations with database constraints before running multiple workers.

## Example

```js
import {Calendar} from './src/index.mjs';
const diary = new Calendar();
diary.reserve('a','chair',100,200);
console.log(diary.available('chair',200,250),true);
```

## Check locally

```sh
node --test test.mjs
```

See [next steps](ROADMAP.md) and [contribution guidance](CONTRIBUTING.md).
