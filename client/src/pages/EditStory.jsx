import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { api } from "../api/client.js"
import { UseAuth } from "../context/useAuth";
import StoryForm from "../components/StoryForm.jsx";

export default function EditStory() {
    const { id } = useParams()
    const { user } = UseAuth()
    const navigate = useNavigate()
    const [story, setStory] = useState(null)
    const [error, setError] = useState("")

    useEffect(() => {
        let ignore = false
        api(`/stories/${id}`).then((result) => {
            if (!ignore) setStory(result)
        }).catch((err) => {
            if (!ignore) setError(err.message)
        })

        return () =>{
            ignore = true
        }
    },[id]);

    if(error) return <p>{error}</p>
    if(!story) return <p>Loading...</p>

    if(story.author?._id !== user.id){
        return <p>You can only edit your own stories.</p>
    }

    async function handleSubmit(payload) {
        await api(`/stories/${id}`,{method:"PATCH", body:payload})
        navigate(`/stories/${id}`)
    }

    return(
        <section>
            <h1>Edit story</h1>
            <StoryForm key={story._id} initial={story} submitLabel="Save changes" onSubmit={handleSubmit}/>
        </section>
    )
}