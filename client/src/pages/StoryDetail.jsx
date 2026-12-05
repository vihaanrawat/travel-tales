import { useEffect,useState } from "react";
import {Link, useNavigate ,useParams} from "react-router"
import {api} from "../api/client.js"
import {UseAuth} from "../context/useAuth.js"

export default function StoryDetail(){
    const {user} = UseAuth()
    const navigate = useNavigate()
    const {id} = useParams();
    const[story,setStory] = useState(null);
    const[error,setError] = useState("");
    const [actionError, setActionError] = useState("")

    useEffect(()=>{
        let ignore = false;
        setStory(null);
        setError("")
        api(`/stories/${id}`).then((result)=>{
            if(!ignore) setStory(result);
        }).catch((err)=>{
            if(!ignore) setError(err.message);
        })

        return () =>{
            ignore = true
        }

    },[id]) // the effect runs when the component mounts and id changes

    if(error) return <p>{error}</p>
    if(!story) return <p>Loading...</p>

    const isOwner = Boolean(user && story.author && user.id === story.author._id)

    async function handleDelete() {
        if(!window.confirm("Delete this story ? This cannot be undone")) return 
        try {
            await api(`/stories/${id}`,{method:"DELETE"})
            navigate("/",{replace:true})
        } catch (err) {
            setActionError(err.message)
        }
    }

    return (
        <article>
            <h1>{story.title}</h1>
            <p>
                {story.destination}
                {story.country && `, ${story.country}`} · by {story.author?.name}
            </p>

            {isOwner &&(
                <p>
                    <Link to={`/stories/${id}/edit`}>Edit</Link>{" "}
                    <button onClick={handleDelete}>Delete</button>
                </p>
            )}
            {actionError && <p role="alert">{actionError}</p>}
            <p style={{whiteSpace:"pre-wrap"}}>{story.content}</p>
        </article>
    )

}