const posts = require("../data/posts.js");

// GET all posts
const index = (req, res) => {
    res.json(posts);
};

//SHOW single post by id

const show = (req, res) => {
    const postId = parseInt(req.params.id);
    console.log(postId);

    const post = posts.find((post) => post.id === postId);

    if (!post) {
        return res.status(404).json({ error: true, message: "post not found" })
            ;
    }
    res.json(post);
}


module.exports = {
    index,
    show
};