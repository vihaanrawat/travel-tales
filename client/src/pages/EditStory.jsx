import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {api} from "../api/client.js"
import { UseAuth } from "../context/useAuth";
import StoryForm from "../components/StoryForm.jsx";

export default function EditStory(){
    const {id} = useParams()
    const {user} = UseAuth()
    const navigate = useNavigate()

}