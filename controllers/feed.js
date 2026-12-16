exports.getPosts = (req, res, next) => {
  res.status(200).json({
    posts: [{ title: "Post 1", description: "test post description" }],
  });
};

exports.createPost = (req, res, next) => {
  const title = req.body.title;
  const description = req.body.description;
  res.status(201).json({
    message: "Post created successfully!",
    post: {
      id: new Date().toISOString(),
      title,
      description,
    },
  });
};
