import { useState } from "react"
import NavComponent from './NavComponent'

function Hookfn(){
    let [mv, setmv] = useState(false)
    return(
        <>
            <button onClick={()=>setmv(true)}>Show Menu</button>
            <NavComponent mv={mv} setmv={setmv} title={"This is NAV"}/>
        </>
    )
}

export default Hookfn