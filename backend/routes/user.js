import { Router } from "express";
import { getalllusers } from "../controllers/getalluser";

const router=Router()



router.get('/getalluser',getalllusers)


