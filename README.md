# Term 1 Midterm Exam

[![Tests](https://github.com/RickRieger/2021-03-09-midterm/actions/workflows/tests.yml/badge.svg)](https://github.com/RickRieger/2021-03-09-midterm/actions/workflows/tests.yml)

**No live site.** This was a timed exam of six functions checked by Jest tests, not a web page. The badge above shows the latest test run on GitHub Actions; click it to see the results.

This was my **term 1 midterm exam** at the **Code Immersives** bootcamp in New York City. It ran from 10:40am to 3:00pm on **March 10, 2021**. (The day before, I'd worked through the practice set in [midterm-problems](https://github.com/RickRieger/midterm-problems).) My code is at the top of [`main.js`](main.js), above the "Do not modify code below this line" box. The instructor's exam instructions are kept unchanged under [Original assignment](#original-assignment-from-the-instructor) below.

## How the exam went

I committed at **2:28pm**, about half an hour before time was up, with the message "WhEw...just in time". **All 25 of the instructor's tests passed**, and all six problems were done. Everything in the cleanup log below came from trying inputs the exam's tests didn't cover.

## What it practices

| Problem | Skill | Approach |
| --- | --- | --- |
| `ageToAbilities` | `if` / `else if` ranges | check from youngest up: under 16, under 18, under 25, else |
| `oddIndices` | looping by index | start at index 1 and step by 2 |
| `numOddValues` | counting with `%` | `num % 2 !== 0` (also works for negatives, where `-3 % 2` is `-1`) |
| `averageStringLength` | totals and averages | add up `.length`, divide by the count, and return 0 for an empty list (0 / 0 is `NaN`) |
| `firstPunctuationIndex` | returning early from a loop | return the first index of `.`, `!` or `?`, or `-1` if none |
| `getPlace` | counting + ordinal numbers | place = 1 + how many scores beat it, then add st / nd / rd / th |

## Run the tests

```bash
npm ci
npm run test:ci   # runs once and exits (expected: Tests: 31 passed, 31 total)
npm test          # watch mode: re-runs on every save, press q to quit
```

## How it's checked

- [`main.test.js`](main.test.js) is the instructor's exam test file, unchanged (25 tests).
- [`cleanup.test.js`](cleanup.test.js) has 6 tests I added in 2026 for `getPlace` and `ageToAbilities` (see below).
- **GitHub Actions** ([`.github/workflows/tests.yml`](.github/workflows/tests.yml)) runs both on Node 20 on every push and pull request. The badge at the top shows the result.

## Cleanup log

### 2026-11-30

**1. `getPlace` changed the array it was given**

*Why:* to find the place, my exam answer **pushed the new score into the high-scores array and sorted it**. That changed the caller's array. Call `getPlace` twice with the same list and the second answer was wrong:

```js
const scores = [60, 30, 10];
getPlace(scores, 90);  // '1st place', but now scores is [90, 60, 30, 10]
getPlace(scores, 50);  // '3rd place' (should be '2nd place')
```

The instructions even note that you don't have to insert the score. The fix is to **count** instead of sorting: the place is 1 plus the number of scores higher than the new one. That's also simpler, and the array is never touched.

Before:

```js
sortedListOfScores.push(newScore)
sortedListOfScores.sort(function(a, b){return b-a});
place = sortedListOfScores.indexOf(newScore)+1
```

After:

```js
let place = 1;
for (const score of sortedListOfScores) {
  if (score > newScore) {
    place++;
  }
}
```

**2. `getPlace`'s suffixes only worked up to 103**

*Why:* the "st/nd/rd" choice came from hand-typed lists of places (1, 21, 31 ... 101 got "st", and so on), so 121st place came out as `'121th place'`. A small `ordinalSuffix` helper now uses the general rule: 11, 12 and 13 (and 111, 112, 113...) end in "th", and otherwise the last digit decides.

Before (one of three lists like this):

```js
if (place === 1 ||
  place === 21 ||
  place === 31 ||
  // ...
  place === 101
  ){
      string = 'st'
  }
```

After:

```js
function ordinalSuffix(n) {
  const lastTwo = n % 100;
  if (lastTwo >= 11 && lastTwo <= 13) {
    return 'th';
  }
  const last = n % 10;
  if (last === 1) { return 'st'; }
  if (last === 2) { return 'nd'; }
  if (last === 3) { return 'rd'; }
  return 'th';
}
```

**3. `ageToAbilities` had gaps between whole numbers**

*Why:* it checked `age === 16 || age === 17`, then `18` to `24`, then `> 24`. An age like 17.5 matched none of those and got "Please provide a valid integer!", and 24.5 counted as "> 24" and got "pretty much anything", even though it's under 25. Checking "under the next limit" (16, 18, 25) in order leaves no gaps. Non-numbers and negative ages now get "Please provide a valid age." (Before, `-3` returned "You can't drive.")

Before:

```js
else if(age === 16 || age === 17){
    return 'You can drive but not vote.'
}
else if(age >= 18 && age <= 24){
    return 'You can vote but not rent a car.'
}
else if(age > 24){
    return 'You can do pretty much anything.'
}
```

After:

```js
if (age < 18) {
  return 'You can drive but not vote.';
}
if (age < 25) {
  return 'You can vote but not rent a car.';
}
return 'You can do pretty much anything.';
```

**4. Undeclared loop counters**

*Why:* three loops used `for (i=0; ...)` without `let`, which silently creates a **global** variable `i` shared by every function. Added `let`.

**5. Removed exam-day leftovers and tidied up**

*Why:* to make the code easier to read without changing what it does. I compared the old and new versions on 44 calls and every result matched.

- Removed a debugging line, `let b = averageStringLength([]); b`, that ran every time the file loaded. Also removed a ~70-line commented-out first try at `getPlace`, and `sandBox.js`, which held more drafts.
- `oddIndices` starts at index 1 and steps by 2, instead of visiting every index and checking `i % 2 !== 0`.
- `averageStringLength` adds up the lengths, instead of gluing every string into one big string and measuring that.
- Consistent indentation and semicolons.
- The instructor's "Do not modify" footer had been accidentally indented by 16 spaces. It's restored exactly to the instructor's version.

**6. Made `npm test` work, updated Jest, added GitHub Actions**

*Why:* the `test` script in `package.json` was npm's placeholder ("Error: no test specified"). The package description was an `<img>` tag copied from the README, and Jest 26 was a regular dependency with no lock file. Now `npm test` runs the tests in watch mode, `npm run test:ci` runs them once, and Jest 29 is a development dependency with a lock file (`npm audit` reports 0 vulnerabilities). The workflow behind the badge runs the tests on every push.

**7. This README**

*Why:* to tell the story of the exam, explain each problem, and record the fixes. The instructor's text below is unchanged, including the motivation GIF.

---

## Original assignment (from the instructor)

# Term 1 - Midterm Exam

<img src='./motivation.gif' />

> Welcome to the Term 1 midterm exam. This test will begin at 10:40am (or earlier) and end at 3:00pm. **Please take a one hour break** from 1:00pm - 2:00pm to eat lunch, rest your brain, and come back to the exam with a fresh set of eyes. As usual, you can run the tests with the `jest` command.

## Tips

* You may use the internet to look up anything you want (string methods, array methods, etc.)
* If you're feeling stuck, skip it!
* It's okay if you don't finish
* You can go in any order
* It's better to show a little work on each problem than a lot of work on one problem
* Relax and have fun!

## Problems

### Problem 1: `ageToAbilities`

Write a function, `ageToAbilities` that takes a person's age and returns a message of their abilities according to the table below:

```
┌──────────┬────────────────────────────────────┐
│ age      │ message                            │
├──────────┼────────────────────────────────────┤
│ under 16 │ 'You can't drive.'                 │
│ 16 to 17 │ 'You can drive but not vote.'      │
│ 18 to 24 │ 'You can vote but not rent a car.' │
│ 25 plus  │ 'You can do pretty much anything.' │
└──────────┴────────────────────────────────────┘
```

**Examples**
```
ageToAbilities(10) => 'You can't drive.'
ageToAbilities(25) => 'You can do pretty much anything.'
```

---

### Problem 2: `oddIndices`

Write a function, `oddIndices`, that takes in an array of numbers and returns only the ones that are located at odd indices (indices is plural of index). Recall that the index of the first value in an array (or string) is 0.

**Examples**
```
oddIndices([0, 2, 4, 6, 8, 10]) => [2, 6, 10]
oddIndices([1]) => []
oddIndices([100, 101, 102]) => [101]
```

---

### Problem 3: `numOddValues`

Write a function, `numOddValues`, that takes in an array of numbers and returns the quantity of odd values in that array.

**Examples**
```
numOddValues([0, 1, 2, 3]) => 2
numOddValues([5, 5, 5, 5]) => 4
numOddValues([]) => 0
```

---

### Problem 4: `averageStringLength`

Write a function, `averageStringLength`, that takes in an array of strings and returns the average length of the strings. An average is calculated by first summing X values, then dividing the sum by X.

**Examples**
```
averageStringLength(['oh', 'hello']) => 3.5
averageStringLength([]) => 0
averageStringLength(['a', 'pleasant', 'string']) => 5
```

---

### Problem 5: `firstPunctuationIndex`

Write a function, `firstPunctuationIndex`, that returns the index of the first appearance of a period, question mark, or exclamation mark in the given string. If none are found, return `-1`.

**Examples**
```
firstPunctuationIndex('wow! goodness me.') => 3
firstPunctuationIndex('I love taking tests?') => 19
firstPunctuationIndex('...hello?') => 0
firstPunctuationIndex('alright alright alright') => -1
```

---

### Problem 6: `getPlace`

Write a function, `getPlace`, that takes in two parameters, a **sorted** list of high scores (highest first, lowest last)
and a new `score`. The function should return a human readable string indicating which 
place the new score fits into the given list of high scores.

> Note 1: You are not required to insert `score` into the `highScores` array 

> Note 2: We will assume that the new score is not already in the high scores array
so that we don't have to handle ties

**Examples**
```
getPlace([60, 30, 10], 90)     => '1st place'
getPlace([60, 30, 10], 50)     => '2nd place'
getPlace([60, 30, 10], 15)     => '3rd place'
getPlace([500, 300, 200], 100) => '4th place'
```
