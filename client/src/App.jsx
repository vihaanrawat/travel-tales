import { Routes, Route } from "react-router"
import ProtectedRoute from "./components/ProtectedRoute.jsx"
import Layout from "./components/Layout.jsx"
import Home from "./pages/Home.jsx"
import StoryDetail from "./pages/StoryDetail.jsx"
import NotFound from "./pages/NotFound.jsx"
import Login from "./pages/Login.jsx"
import Register from "./pages/Register.jsx"
import NewStory from "./pages/NewStory.jsx"
import EditStory from "./pages/EditStory.jsx"

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/" element={<Home />} />
                <Route path="/stories/:id" element={<StoryDetail />} />
                <Route element={<ProtectedRoute />}>
                    <Route path="/stories/new" element={<StoryDetail />} />
                    <Route path="/stories/:id/edit" element={<EditStory />} />
                </Route>
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    )
}