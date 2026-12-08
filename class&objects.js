//2) demonstrate use of class and objects

// Creating a class
class Student {


    constructor(name, age, course) {
        this.name = name;
        this.age = age;
        this.course = course;
    }

                                                                                                                                                                                                                                                                        
    displayDetails() {
        console.log("Student Name:", this.name);
        console.log("Student Age:", this.age);
        console.log("Student Course:", this.course);
    }
}
// Creating first object
let student1 = new Student("Rahul", 20, "JavaScript");

// Creating second object
let student2 = new Student("Priya", 21, "Python");

// Displaying first object details
console.log("First Student Details:");
student1.displayDetails();

// Displaying second object details
console.log("Second Student Details:");
student2.displayDetails();
