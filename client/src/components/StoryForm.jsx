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
                travelEndDate: endDate || null
            })
        } catch (err) {
            setError(err.message)
            setSubmitting(false);

        }

    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="title">Title</label>
            <input id="title" required maxLength={120} value={title} onChange={(e) => setTitle(e.target.value)} />

            <label htmlFor="destination">Destination</label>
            <input id="destination" required maxLength={100} value={destination}
                onChange={(e) => setDestination(e.target.value)} />

            <label htmlFor="country">Country</label>
            <input id="country" maxLength={100} value={country}
                onChange={(e) => setCountry(e.target.value)} />

            <label htmlFor="start">Trip start</label>
            <input id="start" type="date" value={startDate}
                onChange={(e) => setStartDate(e.target.value)} />

            <label htmlFor="end">Trip end</label>
            <input id="end" type="date" value={endDate}
                onChange={(e) => setEndDate(e.target.value)} />

            <label htmlFor="tags">Tags (comma separated)</label>
            <input id="tags" placeholder="temples, food, solo travel" value={tagsText}
                onChange={(e) => setTagsText(e.target.value)} />


            <label htmlFor="content">Your story</label>
            <textarea id="content" required rows={12} maxLength={20000} value={content}
                onChange={(e) => setContent(e.target.value)} />

            {error && <p role="alert">{error}</p>}

            <button type="submit" disabled={submitting}>
                {submitting ? "Saving..." : submitLabel}
            </button>
        </form>
    )

}