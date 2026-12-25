# Accept student information
name = input("Enter student name: ")
age = int(input("Enter student age: "))
grade = float(input("Enter student grade: "))

# Display student information
print("\nStudent Information:")
print("Name:", name)
print("Age:", age)
print("Grade:", grade)

def calculate_average_grade(grades):
    if not grades:
        return 0.0
    return sum(grades) / len(grades)