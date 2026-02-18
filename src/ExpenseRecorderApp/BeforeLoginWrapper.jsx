import { Link, Outlet } from 'react-router-dom';
export default function BeforeLoginWrapper(){
    return(
        <>
            <ul>
                <Link to={"/login"}><li>Login</li></Link>
                <Link to={"/signup"}><li>Signup</li></Link>
            </ul>
            <div>
                <Outlet/>
            </div>
            
        </>
    )
}