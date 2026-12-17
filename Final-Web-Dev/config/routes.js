module.exports.routes = {
  '/': { view: 'pages/homepage' },
  '/syllabus': { view: 'pages/syllabus' },
  'GET /blog': 'BlogController.index',
  'GET /blog/:id': 'BlogController.viewPost',
  'GET /new-post': 'BlogController.newPost',
  'POST /new-post': 'BlogController.createPost',
  'GET /edit-posts': 'BlogController.editPosts',
  'GET /edit-post/:id': 'BlogController.editPost',
  'POST /edit-post/:id': 'BlogController.updatePost',
  'POST /delete-post/:id': 'BlogController.deletePost',
  'GET /blog/:id': 'BlogController.viewPost'
};