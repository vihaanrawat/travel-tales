import mongoose, { mongo } from "mongoose";
const storySchema = new mongoose.Schema(
    {
        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
            maxlength: [120, "Title must be 120 characters or fewer"],
        },
        destination: {
            type: String,
            required: [true, "Destination is required"],
            trim: true,
            maxlength: [100, "Destination must be 100 characters or fewer"],
        },
        country: {
            type: String,
            trim: true,
            maxlength: 100,
            default: "",
        },
        content: {
            type: String,
            required: [true, "Story content is required"],
            maxlength: [20000, "Story is too long"],
        },
        travelStartDate: { type: Date },
        travelEndDate: {
            type: Date,
            validate: {
                validator: function (value) {
                    return !value || !this.travelStartDate || value >= this.travelStartDate;
                },
                message: "End date cannot be before start date"
            },
        },
        coverImage: {
            url: { type: String },
            publicId: { type: String },
        },
        tags: {
            type: [{

                type: String,
                trim: true,
                lowercase: true
            }],
            default: []
        },
        status: {
            type: String,
            enum: ["draft", "published"],
            default: "published"
        },

    },
    { timestamps: true }
)

export default mongoose.model("Story", storySchema)