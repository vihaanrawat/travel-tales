import {useNavigate} from "react-router"
import {api} from "../api/client.js"
import StoryForm from "../components/StoryForm.jsx"

export default function NewStory(){
    const navigate = useNavigate()

    async function handleSubmit(payload) {
        const story = await api("/stories",{
            method:"POST",
            body:payload
        })
        navigate(`/stories/${story._id}`)
    }
}
