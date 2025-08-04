import "./App.css";
import { Route,Routes } from "react-router-dom";
import Home from "./pages/Home"
import Navbar from "./components/common/Navbar"
import OpenRoute from "./components/core/Auth/OpenRoute";
import Signup from "./pages/Signup"
import Login from "./pages/Login"
import ForgotPassword from "./pages/ForgotPassword";
import UpdatePassword from "./pages/UpdatePassword";
import VerifyEmail from "./pages/VerifyEmail";
import About from "./pages/About";
import ContactUs from "./pages/ContactUs";
import Dashboard from "./pages/Dashboard";
import MyProfile from "./components/core/Dashboard/MyProfile";
import Error from "./pages/Error"
import PrivateRoute from "./components/core/Auth/PrivateRoute";
import Main from "./components/core/Dashboard/Settings/Main" 
import EnrolledCourses from "./components/core/Dashboard/EnrolledCourses"
import Cart from "./components/core/Dashboard/Cart/index"     
import { ACCOUNT_TYPE } from "./utils/constants";
import { useSelector } from "react-redux";
import AddCourse from "./components/core/Dashboard/AddCourse/index.jsx";

function App() {

    const {user} = useSelector((state)=>state.profile);

  return (
    <div className= "w-screen min-h-screen bg-indigo flex flex-col font-inter">
      <Navbar/>
      <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about" element={ <About />} />
          <Route path="/contact" element={ <ContactUs /> }/>

        {/* Open Route is for Only Non Logged in User */}
          <Route path="/signup"
                  element={
                    <OpenRoute>
                      <Signup/>
                    </OpenRoute>
                  }
        />

          <Route path="/login"
                  element={
                    <OpenRoute>
                      <Login />
                    </OpenRoute>
                  }
            />

          <Route path="/forgot-password" element={  
                    <OpenRoute>
                       <ForgotPassword />
                    </OpenRoute>} 
          />

         <Route path="/update-password/:id" element={  
                    <OpenRoute>
                       <UpdatePassword />
                    </OpenRoute>} 
          />

          <Route path="/verify-email" element={  
                    <OpenRoute>
                       <VerifyEmail />
                    </OpenRoute>} 
          />

        {/* Private Route - for Only Logged in User */}  

          <Route element={<PrivateRoute> <Dashboard/> </PrivateRoute>}>

              <Route path="dashboard/my-profile" element = {<MyProfile />} />
              <Route path="dashboard/settings"  element = {<Main />} />

              {
                user?.accountType ===  ACCOUNT_TYPE.STUDENT && (
                  <>
                    <Route path="dashboard/cart"  element = {<Cart />} />
                    <Route path="dashboard/enrolled-courses" element={<EnrolledCourses />} />
                  </>
                )
              }

              {
                user?.accountType ===  ACCOUNT_TYPE.INSTRUCTOR && (
                  <>
                    <Route path="dashboard/add-course"  element = {<AddCourse />} />
                  </>
                )
              }

          </Route>

          <Route path="*" element = {<Error />} />       

      </Routes>
    </div>
  );
}

export default App;
