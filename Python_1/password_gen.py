import random 
import string
def password(length):
    charset=string.ascii_letters + string.digits + string.punctuation
    return ''.join(random.choice(charset) for _ in range(length))


input_length = int(input("Enter the length of the password: "))
generated_password = password(input_length)
print("Generated Password:", generated_password)
