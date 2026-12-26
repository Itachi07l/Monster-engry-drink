import Login from ".//Pages/login";
import Home from ".//Pages/Home";
import Mainroutes from "./routes/Mainroutes"
import { ToastContainer } from 'react-toastify';
import "./Style.css"
function App() {

  return (
    <>
     <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
     <Mainroutes />
    </>
  )
}

export default App
