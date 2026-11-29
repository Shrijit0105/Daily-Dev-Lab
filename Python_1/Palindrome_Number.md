# Palindrome Number | LeetCode #9

## 1. Problem Statement

Given an integer `x`, return `True` if `x` is a palindrome; otherwise, return `False`.

A palindrome is a number that reads the same from left to right and right to left.

### Examples

| Input | Output | Explanation |
|---|---|---|
| `121` | `True` | Reads the same in both directions |
| `-121` | `False` | The negative sign changes its reverse |
| `10` | `False` | Its reverse is `01`, which is 1 |
| `0` | `True` | A single-digit number is a palindrome |
| `1221` | `True` | Both halves are identical |

---

## 2. Approach 1: String Reversal

The simplest approach is to convert the integer into a string and compare it with its reversed version.

### Code

```python
class Solution:
    def isPalindrome(self, x):
        if x < 0:
            return False

        return str(x) == str(x)[::-1]
```

### Explanation

- Negative numbers are immediately rejected.
- `str(x)` converts the integer into a string.
- `[::-1]` reverses the string.
- Both strings are compared.

### Complexity Analysis

- **Time Complexity:** O(n)
- **Space Complexity:** O(n)

Here, `n` represents the number of digits.

This approach is simple and readable, but it does not satisfy the follow-up requirement of avoiding string conversion.

---

## 3. Approach 2: Mathematical Number Reversal

Instead of converting the number into a string, we can reverse its digits mathematically.

### Important mathematical operators

| Operator | Function | Example |
|---|---|---|
| `%` | Returns the remainder | `123 % 10 = 3` |
| `//` | Integer division | `123 // 10 = 12` |
| `*` | Multiplication | `12 * 10 = 120` |
| `+` | Addition | `120 + 3 = 123` |

### Reversal Formula

To extract the last digit:

```python
digit = x % 10
```

To append the extracted digit:

```python
reversed_num = reversed_num * 10 + digit
```

To remove the last digit:

```python
x //= 10
```

### Code

```python
class Solution:
    def isPalindrome(self, x):
        if x < 0:
            return False

        original = x
        reversed_num = 0

        while x > 0:
            digit = x % 10
            reversed_num = reversed_num * 10 + digit
            x //= 10

        return original == reversed_num
```

### Example: Reverse 12321

| Iteration | Extracted digit | Reversed number |
|---|---:|---:|
| 1 | 1 | 1 |
| 2 | 2 | 12 |
| 3 | 3 | 123 |
| 4 | 2 | 1232 |
| 5 | 1 | 12321 |

The original number and reversed number are equal, so the result is `True`.

### Complexity Analysis

- **Time Complexity:** O(n)
- **Space Complexity:** O(1)

This approach avoids string conversion and uses constant auxiliary space.

---

## 4. Approach 3: Optimised Half Reversal

This is the most interesting approach because we don't need to reverse the entire number.

### Core Idea

A palindrome has symmetrical digits.

For example:

```text
1221

Left half:  12
Right half: 12 (reversed)
```

We can reverse the last half of the number and compare it with the remaining first half.

### Edge Cases

Before starting, we handle two important cases:

**Case 1: Negative numbers**

```python
if x < 0:
    return False
```

Negative numbers cannot be palindromes because of the minus sign.

**Case 2: Numbers ending in zero**

```python
if x % 10 == 0 and x != 0:
    return False
```

A number ending in zero cannot be a palindrome unless it is zero itself.

### Optimised Code

```python
class Solution:
    def isPalindrome(self, x):
        if x < 0 or (x % 10 == 0 and x != 0):
            return False

        rev_num = 0

        while x > rev_num:
            rev_num = rev_num * 10 + x % 10
            x //= 10

        return x == rev_num or x == rev_num // 10
```

### Understanding the Loop

```python
while x > rev_num:
```

The loop continues until the reversed half becomes equal to or greater than the remaining half.

Why?

Because we only need to process half the digits.

### Even Number of Digits: 1221

| Iteration | Remaining `x` | `rev_num` |
|---|---:|---:|
| Initial | 1221 | 0 |
| 1 | 122 | 1 |
| 2 | 12 | 12 |

The loop stops.

```python
12 == 12
```

Result: `True`.

### Odd Number of Digits: 12321

| Iteration | Remaining `x` | `rev_num` |
|---|---:|---:|
| Initial | 12321 | 0 |
| 1 | 1232 | 1 |
| 2 | 123 | 12 |
| 3 | 12 | 123 |

The loop stops.

The middle digit `3` is included in `rev_num`, so we remove it using integer division:

```python
12 == 123 // 10
```

Result: `True`.

### Why Two Return Conditions?

```python
return x == rev_num or x == rev_num // 10
```

- `x == rev_num`: Handles even-digit numbers.
- `x == rev_num // 10`: Handles odd-digit numbers by ignoring the middle digit.

---

## 5. Complexity Comparison

Let `n` represent the number of digits.

| Approach | Time Complexity | Auxiliary Space |
|---|---|---|
| String reversal | O(n) | O(n) |
| Full mathematical reversal | O(n) | O(1) |
| Half mathematical reversal | O(n) | O(1) |

The half-reversal approach performs approximately half as many iterations as full reversal.

Since the number of iterations is proportional to the number of digits, its asymptotic time complexity remains O(n).

---

## 6. Important Concepts Learned

This problem reinforces several fundamental programming concepts:

1. **Modulus (`%`)**: Extracting the last digit of a number.
2. **Integer Division (`//`)**: Removing the last digit.
3. **Loops**: Repeatedly processing digits.
4. **Conditional Logic**: Handling negative numbers and trailing zeros.
5. **Mathematical Optimisation**: Avoiding unnecessary operations.
6. **Time and Space Complexity**: Understanding algorithm efficiency.
7. **Edge Case Analysis**: Handling zero, negative numbers, and odd/even digit counts.

---

## 7. Key Takeaway

The biggest lesson from this problem is that a programming problem can often be solved more efficiently by understanding the mathematical structure behind the input.

Instead of reversing an entire number, we exploit the symmetry of a palindrome and compare only half of its digits.

**Problem-solving principle:**

> Before optimising code, understand what information you actually need to calculate.

