import { Route,Routes } from "react-router-dom"
import Login from "./pages/Login"
import Layout from "./components/Layout"
import SignUp from "./pages/SignUp"
import ErrorPage from "./pages/ErrorPage"
import Home from "./pages/Home"
import MyBlogs from "./pages/MyBlogs"
import CreateNewBlog from "./pages/CreateNewBlog"
import UpdateBlog from "./pages/UpdateBlog"
import SingleBlog from "./pages/SingleBlog"

function App() {
  

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route index element={<Home/>}/>
          <Route path="single-blog/:slug" element={<SingleBlog/>}/>
          <Route path="update-blog/:slug" element={<UpdateBlog/>}/>
          <Route path="my-blogs" element={<MyBlogs/>}/>
          <Route path="create-blog" element={<CreateNewBlog/>}/>
          <Route path="login" element={<Login/>}/>
          <Route path="signup" element={<SignUp/>}/>
          <Route path="*" element={<ErrorPage/>}/>
        </Route>
      </Routes>
    </>
  )
}

export default App
