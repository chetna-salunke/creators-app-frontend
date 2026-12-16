import {useState} from 'react';import {createRoot} from 'react-dom/client';
import Auth from './Auth';import Bookings from './Bookings';import './s.css';
function App(){const [d,set]=useState(location.hash==='#bookings');return d?<Bookings/>:<Auth done={()=>set(true)}/>}
createRoot(document.getElementById('root')).render(<App/>)
