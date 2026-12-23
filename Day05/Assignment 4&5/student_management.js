const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {
        id: 5,
        name: "Rohan Kulkarni",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 88,
        city: "Pune",
        isActive: true,
    },
    {
        id: 6,
        name: "Neha Patil",
        email: "neha@gmail.com",
        course: "Python",
        marks: 55,
        city: "Mumbai",
        isActive: false,
    },
];

// 1. Display all student records.
console.log("All students: ");
console.log(students);

// 2. Display only the name, email and course of each student using the map() method.
console.log("Student Details: ")

const studentDetails = students.map(student => {
    return{
        name: student.name,
        email: student.email,
        course: student.course
    };
});
console.log(studentDetails);

// 3. Display all students enrolled in the MERN Stack course using the filter() method.
console.log("Students enrolled in MERN Stack")

const mernStudents = students.filter(student => student.course == "MERN Stack");
console.log(mernStudents);

// 4. Display all students who have scored more than 75 marks using the filter() method.
console.log("Students who scored more than 75 marks")

const high_marks = students.filter(student => student.marks > 75);
console.log(high_marks);

// 5. Find the student whose ID is 3 using the find() method.
console.log("Student with id 3:")

const student = students.find(student => student.id == 3);
console.log(student);

// 6. Sort students by their marks in descending order using the sort() method.
console.log("Students in descending order by marks:")

const sortedStudents = students.sort((a,b) => (a.marks - b.marks));
console.log(sortedStudents);

// 7. Display the names of all students in uppercase using the map() method.
console.log("All students in uppercase: ")

const upperNames = students.map(student => student.name.toUpperCase());
console.log(upperNames);