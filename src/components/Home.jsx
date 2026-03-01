import React from 'react'

const Home = () => {
    const datasets = [
        {
            id: "DV-101",
            name: "Customer Feedback Q3",
            source: "SurveyMonkey",
            rows: 14502,
            createdBy: "Jane Doe",
            status: "Completed",
            lastUpdated: "Oct 24, 2023"
        },
        {
            id: "DV-102",
            name: "Sales Q4 Forecast",
            source: "Salesforce API",
            rows: 29788,
            createdBy: "Mark Evans",
            status: "In Progress",
            lastUpdated: "Oct 22, 2023"
        },
        {
            id: "DV-103",
            name: "Website Traffic Data",
            source: "Google Analytics",
            rows: 110456,
            createdBy: "Jane Doe",
            status: "Completed",
            lastUpdated: "Oct 20, 2023"
        },
        {
            id: "DV-104",
            name: "Marketing Campaign A/B",
            source: "HubSpot",
            rows: 8210,
            createdBy: "Mark Evans",
            status: "Pending",
            lastUpdated: "Oct 18, 2023"
        }
    ];

    return <>
        <div className='container-fluid shadow p-3 mb-5 bg-white rounded border'>
            <div className="container-fluid d-flex justify-content-between">
                <div>
                    <h2>Project Dataset Overview</h2>
                    <p>Managed datasets for active projects</p>
                </div>
                <div>
                    <button className="btn btn-success">Add New Dataset</button>
                </div>
            </div>
            <div className='container-fluid'>
                <table className='table table-striped'>
                    <thead>
                        <tr>
                            <th scope='col'>#ID</th>
                            <th scope='col'>Dataset Name</th>
                            <th scope='col'>Source</th>
                            <th scope='col'>Rows</th>
                            <th scope='col'>Created By</th>
                            <th scope='col'>Status</th>
                            <th scope='col'>Last Updated</th>
                            <th scope='col'>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {datasets.map(x => (
                            <tr key={x.id}>
                                <td>{x.id}</td>
                                <td>{x.name}</td>
                                <td>{x.source}</td>
                                <td>{x.rows}</td>
                                <td>{x.createdBy}</td>
                                <td>{x.status}</td>
                                <td>{x.lastUpdated}</td>
                                <td className='d-flex gap-1'>
                                    <button className='btn btn-primary'>Edit</button>
                                    <button className='btn btn-secondary'>View</button>
                                    <button className='btn btn-danger'>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </>
}

export default Home