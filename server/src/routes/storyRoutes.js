import { Router } from "express";
import { createStory, getStories , getStoryById, updateStory ,deleteStory } from "../controllers/storyController.js";
import { protect } from "../middleware/auth.js";
import {uploadCover} from "../middleware/upload.js"

const router = Router();

router.get("/",getStories)
router.get("/:id",getStoryById)
router.post("/",protect,uploadCover, createStory)
router.patch("/:id",protect,uploadCover,updateStory)
router.delete("/:id",protect,deleteStory)

export default router
