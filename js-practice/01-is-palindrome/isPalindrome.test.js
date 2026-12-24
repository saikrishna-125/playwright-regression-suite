const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { isPalindrome } = require("./isPalindrome");

describe("isPalindrome", () => {
  it("returns true for a simple palindrome", () => {
    assert.equal(isPalindrome("racecar"), true);
  });

  it("returns false for a non-palindrome", () => {
    assert.equal(isPalindrome("hello"), false);
  });

  it("ignores letter case", () => {
    assert.equal(isPalindrome("RaceCar"), true);
  });

  it("ignores spaces and punctuation", () => {
    assert.equal(isPalindrome("A man, a plan, a canal: Panama"), true);
  });

  it("treats an empty string as a palindrome", () => {
    assert.equal(isPalindrome(""), true);
  });

  it("treats a string with no letters or digits as a palindrome", () => {
    assert.equal(isPalindrome(".,!"), true);
  });

  it("handles a single character", () => {
    assert.equal(isPalindrome("a"), true);
  });

  it("compares digits as well as letters", () => {
    assert.equal(isPalindrome("1a2 2a1"), true);
    assert.equal(isPalindrome("1a2"), false);
  });

  it("handles classic phrase palindromes and a clear non-palindrome", () => {
    assert.equal(isPalindrome("No lemon, no melon!"), true);
    assert.equal(isPalindrome("Was it a car or a cat I saw?"), true);
    assert.equal(isPalindrome("palindrome"), false);
  });
});
