import ReactDom from 'react-dom/client'
import './index.css'
import App from "./app/app"
import { AuthProvider } from './context/authcontext'

ReactDom.createRoot(document.getElementById('root')!).render(
    <AuthProvider>
        <App />
    </AuthProvider>

)
