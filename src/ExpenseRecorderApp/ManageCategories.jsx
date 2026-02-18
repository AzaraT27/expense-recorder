export default function ManageCategories(){
    return(
        <div className="container mt-4">
        <h1>Manage Categories</h1>
        <div className="list-group mt-3">
            <div className="list-group-item d-flex justify-content-between align-items-center">
            Food
            <button className="btn btn-danger btn-sm">Delete</button>
            </div>
            <div className="list-group-item d-flex justify-content-between align-items-center">
            Rent
            <button className="btn btn-danger btn-sm">Delete</button>
            </div>
        </div>
        </div>
    )
}