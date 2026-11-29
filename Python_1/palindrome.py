class Solution:
    def isPalindrome(self, x):
        if x<0 or (x%10==0 and x!=0):
            return False

        rev_num=0

        while x>rev_num:
         rev_num=rev_num*10+x%10
         x//=10
        return x==rev_num or x==rev_num//10 

    # Testcase
solution = Solution()
print(solution.isPalindrome(121))  # True
print(solution.isPalindrome(-121))  # False
print(solution.isPalindrome(10))  # False