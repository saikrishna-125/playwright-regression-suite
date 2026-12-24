# Exercise 01: Is Palindrome

Implement `isPalindrome(str)` in `isPalindrome.js`.

A palindrome reads the same forwards and backwards. Ignore:

- letter case (`A` and `a` are the same)
- spaces and punctuation (`A man, a plan, a canal: Panama` is a palindrome)

Return `true` if the string is a palindrome, otherwise `false`.

## Examples

```js
isPalindrome("racecar"); // true
isPalindrome("hello"); // false
isPalindrome("A man, a plan, a canal: Panama"); // true
isPalindrome(""); // true
```

## Constraints

- `str` is always a string
- Compare only letters and digits
- Empty strings and strings with no letters or digits count as palindromes

## How to run tests

From the repo root:

```bash
node --test js-practice/01-is-palindrome/isPalindrome.test.js
```
