// ┌─────────────────┐
// │ Your code here! │	
// └─────────────────┘

//==========ageToAbilities==========

// Check from youngest up: each branch only runs if the ones before it didn't,
// so "under 18" here already means "16 or more but under 18".
function ageToAbilities(age) {
  if (typeof age !== 'number' || Number.isNaN(age) || age < 0) {
    return 'Please provide a valid age.';
  }
  if (age < 16) {
    return "You can't drive.";
  }
  if (age < 18) {
    return 'You can drive but not vote.';
  }
  if (age < 25) {
    return 'You can vote but not rent a car.';
  }
  return 'You can do pretty much anything.';
}

//==========oddIndices==========

// Start at index 1 and step by 2: 1, 3, 5...
function oddIndices(nums) {
  const result = [];
  for (let i = 1; i < nums.length; i += 2) {
    result.push(nums[i]);
  }
  return result;
}

//==========numOddValues==========

// % 2 !== 0 (not === 1) so negative odd numbers count too: -3 % 2 is -1.
function numOddValues(nums) {
  let count = 0;
  for (const num of nums) {
    if (num % 2 !== 0) {
      count++;
    }
  }
  return count;
}

//==========averageStringLength==========

function averageStringLength(strings) {
  if (strings.length === 0) {
    return 0; // avoid 0 / 0, which is NaN
  }
  let totalLength = 0;
  for (const str of strings) {
    totalLength += str.length;
  }
  return totalLength / strings.length;
}

//==========firstPunctuationIndex==========

function firstPunctuationIndex(str) {
  for (let i = 0; i < str.length; i++) {
    if (str[i] === '.' || str[i] === '!' || str[i] === '?') {
      return i;
    }
  }
  return -1;
}

//==========getPlace==========

// The new score's place is 1 + how many scores beat it.
// Counting (instead of pushing and sorting) leaves the caller's array untouched.
function getPlace(sortedListOfScores, newScore) {
  let place = 1;
  for (const score of sortedListOfScores) {
    if (score > newScore) {
      place++;
    }
  }
  return `${place}${ordinalSuffix(place)} place`;
}

// 1st, 2nd, 3rd, 4th... but 11th, 12th, 13th (and 111th, 112th...) are exceptions,
// so check the last two digits first, then the last digit.
function ordinalSuffix(n) {
  const lastTwo = n % 100;
  if (lastTwo >= 11 && lastTwo <= 13) {
    return 'th';
  }
  const last = n % 10;
  if (last === 1) {
    return 'st';
  }
  if (last === 2) {
    return 'nd';
  }
  if (last === 3) {
    return 'rd';
  }
  return 'th';
}


// ┌─────────────────────────────────────┐
// │ Do not modify code below this line. │
// └─────────────────────────────────────┘

if (typeof ageToAbilities === 'undefined') {
    ageToAbilities = undefined;
}
if (typeof oddIndices === 'undefined') {
    oddIndices = undefined;
}
if (typeof numOddValues === 'undefined') {
    numOddValues = undefined;
}
if (typeof averageStringLength === 'undefined') {
    averageStringLength = undefined;
}
if (typeof firstPunctuationIndex === 'undefined') {
    firstPunctuationIndex = undefined;
}
if (typeof getPlace === 'undefined') {
    getPlace = undefined;
}

module.exports = {
    ageToAbilities,
    oddIndices,
    numOddValues,
    averageStringLength,
    firstPunctuationIndex,
    getPlace
};
