import './sidebar.css'
export default function SideOption({icon,name}) {
    
    return(
        
        <>
        <div className="side-option">
            {icon}
            <p>{name}</p>
        </div>
        </>
    )
}