// Extra tests added during the 2026 cleanup (not part of the original exam).
// main.test.js is the instructor's and is unchanged.
const { getPlace, ageToAbilities } = require('./main.js');

describe('getPlace (extra cases)', () => {
  it('does not change the high-scores array it is given', () => {
    const scores = [60, 30, 10];
    getPlace(scores, 90);
    expect(scores).toEqual([60, 30, 10]);
  });

  it('gives the right answer when called twice with the same array', () => {
    const scores = [60, 30, 10];
    expect(getPlace(scores, 90)).toBe('1st place');
    expect(getPlace(scores, 50)).toBe('2nd place');
  });

  it('uses the right suffix for any place, including 11th-13th and 121st', () => {
    const scoresAbove = (n) => Array.from({ length: n }, (_, k) => 10000 - k); // n scores, all higher than 0
    expect(getPlace(scoresAbove(10), 0)).toBe('11th place');
    expect(getPlace(scoresAbove(11), 0)).toBe('12th place');
    expect(getPlace(scoresAbove(12), 0)).toBe('13th place');
    expect(getPlace(scoresAbove(20), 0)).toBe('21st place');
    expect(getPlace(scoresAbove(110), 0)).toBe('111th place');
    expect(getPlace(scoresAbove(120), 0)).toBe('121st place');
  });

  it('works with an empty list', () => {
    expect(getPlace([], 5)).toBe('1st place');
  });
});

describe('ageToAbilities (extra cases)', () => {
  it('handles ages between whole numbers', () => {
    expect(ageToAbilities(17.5)).toBe('You can drive but not vote.');
    expect(ageToAbilities(24.5)).toBe('You can vote but not rent a car.');
  });

  it('asks for a valid age instead of guessing', () => {
    expect(ageToAbilities('abc')).toBe('Please provide a valid age.');
    expect(ageToAbilities(NaN)).toBe('Please provide a valid age.');
    expect(ageToAbilities(-3)).toBe('Please provide a valid age.');
  });
});
