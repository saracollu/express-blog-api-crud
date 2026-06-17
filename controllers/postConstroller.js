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


//STORE new post

const store = (req, res) => {
    console.log(posts)
    res.send("store new post");
}


//MODIFY

const update = (req, res) => {
    res.send("update post");
};

//DELETE

const destroy = (req, res) => {
    const postId = parseInt(req.params.id);
    console.log(postId);

    const post = posts.find((post) => post.id === postId);

    if (!post) {
        return res.status(404).json({ eroor: true, message: "404 post not found" })
    }
    const index = posts.indexOf(post);

    posts.splice(index, 1);

    console.log(posts);

    res.sendStatus(204);


};



module.exports = {
    index,
    show,
    store,
    update,
    destroy
};