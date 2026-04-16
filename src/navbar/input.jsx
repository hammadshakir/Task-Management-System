import "./navbar.css"

export default function Input(){
    return(
        <>
        <div className="search">
                <input type="search" placeholder="Search..." />
            <button><i className="fa-solid fa-search"></i></button>
            </div>
        </>
    )
}