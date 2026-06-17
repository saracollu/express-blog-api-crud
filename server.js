const express = require('express');
const app = express();
const port = 3000;

const postRouter = require('./routers/posts.js');

app.use(express.json());

app.use(express.static('public'));

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})

app.use('/posts', postRouter);