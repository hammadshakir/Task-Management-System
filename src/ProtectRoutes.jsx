import { useContext ,useEffect} from "react"
import { AuthContext } from "./context/Authentication"
import { useNavigate } from "react-router-dom"

export default function ProtectedRoute({children}){
    const navigate = useNavigate()
    const {user} = useContext(AuthContext)
    if(!user){
        return navigate('/login')
    }
    return children
}