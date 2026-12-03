const servicelayer = require("../services/employeeservice")

const getAllEmployee = (req, res) => {
    try {
        const allemployee = servicelayer.getEmployess();
        return res.status(200).json({
            success: true,
            data: allemployee
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

const employeebyid = (req, res) => {
    try {

        const result = servicelayer.getemployeebyid(req.params.id);
        if (!result) {
            return res.status(404).json({
                success: false,
                data: "Employee Not Found"
            })
        }
        return res.status(200).json({
            success: true,
            data: result
        })
    }
    catch (error) {
        return res.status(404).json({
            success: false,
            data: error.message
        })
    }
}

module.exports = { getAllEmployee, employeebyid }