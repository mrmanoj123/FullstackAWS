interface employee {
    id: string,
    name: string,
    role: string,
    departement: string
}

interface GetEmployee {
    information: employee[]
}

const GetEmployees = ({ information }: GetEmployee) => {
    return (
        <>
            <div>
                <h1>Employee Found</h1>
                {
                    information.map((e) => {
                        return (
                            <li>{e.role}</li>
                        )
                    })
                }
            </div>
        </>
    )
}

export default GetEmployees