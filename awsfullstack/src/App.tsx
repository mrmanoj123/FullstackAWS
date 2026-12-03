import { useState } from "react"

import './App.css'
const App = () => {
  interface employee {
    id: string,
    name: string,
    role: string,
    department: string
  }


  const [getall, setgetall] = useState(false);
  const [getunique, setgetunique] = useState(false)
  const [employees, setemployee] = useState<employee[]>()

  const makegetall = async () => {
    setgetall(true)
    setgetunique(false)
    const callapi = await fetch('http://localhost:5000/api/all')
    const res = await callapi.json()
    console.log(employees)
    setemployee(res.data)

  }
  const makesingle = async () => {
    setgetunique(true)
    setgetall(false)
    const callapi = await fetch('http://localhost:5000/api/all/2')
    const res = await callapi.json()
    setemployee(res.data)
  }


  return (
    <>
      <div style={{
        display: 'flex',
        gap: '40px',
        justifyContent: 'center',
        alignItems: 'center',
        margin: '20px'
      }}>
        <button style={{
          padding: '15px',
          background: 'darkblue',
          border: 'none',
          cursor: 'pointer'
        }}
          onClick={makegetall}>Get All Emplotyee</button>
        <button style={{
          padding: '15px',
          background: 'darkblue',
          border: 'none',
          cursor: 'pointer'
        }}
          onClick={makesingle}>Get Single Employee</button>
      </div >
      {
        getall && (
          <div className="employee-container">
            <h1>All Employees</h1>

            <div className="employee-table-wrapper">
              <table className="employee-table">
                <thead>
                  <tr>
                    <th>Employee ID</th>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Department</th>
                  </tr>
                </thead>

                <tbody>
                  {employees?.map((ele) => (
                    <tr key={ele.id}>
                      <td>{ele.id}</td>
                      <td>{ele.name}</td>
                      <td>{ele.role}</td>
                      <td>{ele.department}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      }

      {
        getunique && (
          <div className="employee-container">
            <h1>All Employees</h1>

            <div className="employee-table-wrapper">
              <table className="employee-table">
                <thead>
                  <tr>
                    <th>Employee ID</th>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Department</th>
                  </tr>
                </thead>

                <tbody>
                  {employees?.map((ele) => (
                    <tr key={ele.id}>
                      <td>{ele.id}</td>
                      <td>{ele.name}</td>
                      <td>{ele.role}</td>
                      <td>{ele.department}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      }

    </>
  )
}

export default App