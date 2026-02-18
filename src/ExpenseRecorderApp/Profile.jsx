export default function Profile(){
    return(
        <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header text-center">
              <h3>Profile</h3>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <strong>Name:</strong> <span></span>
              </div>
              <div className="mb-3">
                <strong>Email:</strong> <span></span>
              </div>
              <div className="mb-3">
                <strong>Password:</strong> <span></span> 
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    )
}