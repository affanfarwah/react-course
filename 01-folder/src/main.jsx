import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {App2} from './App.jsx'

createRoot(document.getElementById('root')).render(
    <>
      <App />
      <App2 />
    </>
)
// createRoot(document.getElementById('root')).render(
//     App()
// )