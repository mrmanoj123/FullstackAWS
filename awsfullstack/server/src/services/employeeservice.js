const employees = require('../config/db')

const getEmployess = () => {
    return employees
}

const getemployeebyid = (id) => {
    return employees.filter((ele) => ele.id === Number(id))

}

module.exports = { getEmployess, getemployeebyid }