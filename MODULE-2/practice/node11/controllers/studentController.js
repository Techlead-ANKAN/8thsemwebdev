const students = [
    {
        id: 1,
        name: "Ankan",
        course: "B.Tech CSE"
    },
    {
        id: 2,
        name: "Rahul",
        course: "MCA"
    },
    {
        id: 3,
        name: "Priya",
        course: "BCA"
    },
    {
        id: 4,
        name: "Sourav",
        course: "B.Tech IT"
    },
    {
        id: 5,
        name: "Neha",
        course: "M.Tech CSE"
    }
];

// returning all students
const getAllStudents = (req, res) => {
    res.json(students)
}

// returning /student/:id
const getStudent = (req, res) => {
    const student = students.find(
        (student) => student.id === Number(req.params.id)
    )

    res.json(student)
}

module.exports = {
    getAllStudents,
    getStudent
}