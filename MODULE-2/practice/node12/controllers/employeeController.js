const employees = [
    {
        id: 1,
        name: "Ankan",
        department: "Software Development",
        salary: 50000
    },
    {
        id: 2,
        name: "Rahul",
        department: "Human Resources",
        salary: 35000
    },
    {
        id: 3,
        name: "Priya",
        department: "Marketing",
        salary: 42000
    },
    {
        id: 4,
        name: "Sourav",
        department: "Finance",
        salary: 47000
    },
    {
        id: 5,
        name: "Neha",
        department: "UI/UX Design",
        salary: 45000
    }
];


const getAllEmployees = (req, res) => {
    res.json(employees)
}

const getEmployee = (req, res) => {
    const emp = employees.find(
        (employee) => employee.id === Number(req.params.id)
    )

    res.json(emp)
}

module.exports = {
    getAllEmployees,
    getEmployee
}