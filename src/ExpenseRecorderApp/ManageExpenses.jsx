export default function ManageExpenses() {
    return (
        <div className="container-fluid vh-100 vw-100  justify-content-center align-items-center bg-light">

            <div className="row justify-content-center">

                <div className="col-md-10 ">

                    <h4 className="mb-4 text-center">ManageExpenses</h4>

                    {/* Filters */}
                    <div className="mb-4">
                        <h6>Filters</h6>

                        <input
                            type="text"
                            className="form-control mb-3 rounded-3"
                            placeholder="Select Category"
                        />

                        <div className="d-flex gap-2">
                            <input type="text" className="form-control rounded-3" placeholder="From" />
                            <input type="text" className="form-control rounded-3" placeholder="To" />
                            <button className="btn btn-outline-dark rounded-3">F</button>
                        </div>
                    </div>

                    <h6 className="mb-3">Expenses</h6>

                    <div className="border rounded-4 p-3 mb-3 bg-white shadow-sm">
                        <div className="d-flex justify-content-between">
                            <h5>₹ 500</h5>
                            <small>19 Feb 2026</small>
                        </div>
                        <div>Food</div>
                        <div className="d-flex justify-content-between align-items-center">
                            <div>Sat Night Dinner</div>

                            <div className="d-flex gap-2">
                                <button className="btn btn-warning btn-sm rounded-3">E</button>
                                <button className="btn btn-danger btn-sm rounded-3">D</button>
                            </div>
                        </div>
                    </div>

                    <div className="border rounded-4 p-3 bg-white shadow-sm">
                        <div className="d-flex justify-content-between">
                            <h5>₹ 500</h5>
                            <small>19 Feb 2026</small>
                        </div>
                        <div>Food</div>
                        <div className="d-flex justify-content-between align-items-center">
                            <div>Sat Night Dinner</div>

                            <div className="d-flex gap-2">
                                <button className="btn btn-warning btn-sm rounded-3">E</button>
                                <button className="btn btn-danger btn-sm rounded-3">D</button>
                            </div>
                        </div>
                    </div>

                    <button
                        className="btn btn-primary rounded-circle position-absolute"
                        style={{
                            bottom: "20px",
                            right: "20px",
                            width: "50px",
                            height: "50px"
                        }}
                    >
                        +
                    </button>

                </div>
            </div>
        </div>
    );
}