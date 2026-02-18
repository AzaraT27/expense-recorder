import { useEffect } from "react"
import { useState } from "react"

function DataBinding(){
            let url = "https://jsonplaceholder.typicode.com/users"

            let [users, setUsers] = useState([])

            function getUsers(){
                fetch(url)
                .then(res=>res.json())
                .then(resdata=>setUsers(resdata))
            }

            useEffect(()=>{getUsers()}, [])

            return(
                <>
                  <table border={1}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Username</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    
                    {
                        users.map((user)=>{
                            return (
                                <tr>
                                    <td>{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>{user.username}</td>
                                    <td>{user.email}</td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>  

                </>
            )
        }

export default DataBinding;