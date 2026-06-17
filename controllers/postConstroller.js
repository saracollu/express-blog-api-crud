const posts = require("../data/imgs/posts/posts.js");

// GET all posts
const index = (req, res) => {
    res.json(posts);
};

//SHOW single post by id

const show = (req, res) => {
    const postId = parseInt(req.params.id);
    const post = posts.find((p) => p.id === postId);

    if (!post) {
        return res.stutus(404).json({ eroor: true, message: "post not found" })
            ;
    }
    res.json(post);
}