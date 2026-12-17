module.exports = {

  //CREATE
  newPost: function(req, res) {
    return res.view('pages/new-post', {
      today: new Date().toISOString().slice(0, 10)
    });
  },

  createPost: async function(req, res) {
    const { title, author, date, description, content } = req.body;

    if (!title || !author || !date || !description || !content) {
      return res.badRequest('Please fill out all fields.');
    }

    const post = await BlogPost.create({
      title, author, date, description, content
    }).fetch();

    return res.redirect('/blog/' + post.id);
  },

  //READ
  index: async function(req, res) {
    const posts = await BlogPost.find().sort('date DESC');

    return res.view('pages/blog', { posts });
  },

  viewPost: async function(req, res) {
    const post = await BlogPost.findOne({ id: req.params.id });

    if (!post) return res.notFound();

    return res.view('pages/view-post', { post });
  },

  //UPDATE
  editPosts: async function(req, res) {
    const posts = await BlogPost.find().sort('date DESC');

    return res.view('pages/edit-posts', { posts });
  },

  editPost: async function(req, res) {
    const post = await BlogPost.findOne({ id: req.params.id });

    if (!post) return res.notFound();

    return res.view('pages/edit-post', { post });
  },

  updatePost: async function(req, res) {
    const { title, author, date, description, content } = req.body;

    if (!title || !author || !date || !description || !content) {
      return res.badRequest('Please fill out all fields.');
    }

    const post = await BlogPost.updateOne({
      id: req.params.id
    }).set({
      title, author, date, description, content
    });

    if (!post) return res.notFound();

    return res.redirect('/blog/' + post.id);
  },

  //DELETE
  deletePost: async function(req, res) {
    await BlogPost.destroyOne({ id: req.params.id });

    return res.redirect('/edit-posts');
  }

};