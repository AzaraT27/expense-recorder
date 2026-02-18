import { Link, Outlet } from 'react-router-dom';
export default function AfterLoginWrapper(){
    return(
        <>
            <ul>
                <Link to={"/profile"}><li>Profile</li></Link>
                <Link to={"/expenses"}><li>Expenses</li></Link>
                <Link to={"/categories"}><li>Categories</li></Link>
                <li>Logout</li>
            </ul>
            <div>
                <Outlet/>
            </div>
            
        </>
    )
}