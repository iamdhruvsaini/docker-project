const express=require('express');
const router=express.Router();
const postController=require('../controllers/postController');
const { protect } = require('../middlewares/authMiddleware');

router.route("/").get(protect,postController.getAllPosts);
router.route("/:id").get(protect,postController.getOnePost);
router.route("/").post(protect,postController.createPost);
router.route("/:id").patch(protect,postController.updatePost);
router.route("/:id").delete(protect,postController.deletePost);

module.exports=router;