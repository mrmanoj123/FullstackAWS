interface employee {
    id: string,
    name: string,
    role: string,
    departement: string
}

interface GetEmployee {
    information: employee
}

const GetEmployee = ({ information }: GetEmployee) => {
    return (
        <>
            <div>
                <h1>Employee Found</h1>
                <li>{information.id}</li>
                <li>{information.name}</li>
                <li>{information.role}</li>
                <li>{information.departement}</li>
            </div>
        </>
    )
}

export default GetEmployee