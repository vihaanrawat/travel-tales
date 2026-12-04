import { useState } from "react";

const toDateInput = (iso) => (iso ? iso.slice(0, 10) : "")

export default function StoryForm({ initial = {}, submitLabel, onSubmit }) {
    const [title, setTitle] = useState(initial.title ?? "")
    const [destination, setDestination] = useState(initial.destination ?? "")
    const [country, setCountry] = useState(initial.country ?? "");
    const [content, setContent] = useState(initial.content ?? "");
    const [startDate, setStartDate] = useState(toDateInput(initial.travelStartDate));
    const [endDate, setEndDate] = useState(toDateInput(initial.travelEndDate));
    const [tagsText, setTagsText] = useState((initial.tags ?? []).join(", "))
    const [error, setError] = useState("")
    const [submitting, setSubmitting] = useState(false)

    async function handleSubmit(e) {
        e.preventDefault()
        setError("")

        if (startDate && endDate && endDate < startDate) {
            setError("End date cannot be before start date")
            return;
        }

        const tags = tagsText.split(",").map((t) => t.trim()).filter(Boolean).slice(0, 10)

        setSubmitting(true)
        try {
            await onSubmit({
                title,
                destination,
                country,
                content,
                tags,
                travelStartDate: startDate || null,
                travelEndDate : endDate || null
            })
        } catch (err) {
            setError(err.message)
            setSubmitting(false);
            
        }

    }

    return(
        <form>
            <label htmlFor="title">Title</label>
            <input id="title" required maxLength={120} value={title} onChange={(e)=>setTitle(e.target.value)}/>
            
        </form>
    )

}