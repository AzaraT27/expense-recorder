export default function Signup(){
    return(
        <div className="container mt-5">
        <div className="row justify-content-center">
            <div className="col-md-4">
            <h2 className="text-center">Signup</h2>
            <form>
                <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="name" className="form-control" id="name" placeholder="Enter your name" />
                <label htmlFor="email">Email</label>
                <input type="email" className="form-control" id="email" placeholder="Enter your email" />
                <label htmlFor="password">Password</label>
                <input type="password" className="form-control" id="password" placeholder="Enter your password" />
                <button type="submit" className="btn btn-success btn-block">Signup</button>
                </div>

            </form>
            </div>
      </div>
    </div>
    )
}