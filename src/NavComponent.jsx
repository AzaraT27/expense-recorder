export default function NavComponent({mv, setmv, title}){
    return (
        <>
            <h1>{title}</h1>
            <div style={{display:mv? "block" : "none"}}>NAVIGATION BAR
            <button onClick={()=>setmv(false)}>CLOSE!</button>
            <ul>
                <li>Home</li>
                <li>Contact</li>
            </ul>
            </div>
    </>
    )
}