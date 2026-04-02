const BlogPost = require("../models/BlogPost");

// Trang chủ
exports.index = async (req, res) => {
    const posts = await BlogPost.find().sort({ createdAt: -1 });
    res.render("index", { posts });
};

// Tạo
exports.create = (req, res) => {
    res.render("create");
};

// Lưu
exports.store = async (req, res) => {
    await BlogPost.create(req.body);
    res.redirect("/");
};

// Chi tiết
exports.show = async (req, res) => {
    const post = await BlogPost.findById(req.params.id);
    res.render("detail", { post });
};

// Sửa
exports.edit = async (req, res) => {
    const post = await BlogPost.findById(req.params.id);
    res.render("edit", { post });
};

// Update
exports.update = async (req, res) => {
    await BlogPost.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/");
};

// Xóa
exports.delete = async (req, res) => {
    await BlogPost.findByIdAndDelete(req.params.id);
    res.redirect("/");
};

// Tìm kiếm
exports.search = async (req, res) => {
    const keyword = req.query.keyword;
    const posts = await BlogPost.find({
        title: { $regex: keyword, $options: "i" }
    });
    res.render("index", { posts });
};

// Like
exports.like = async (req, res) => {
    await BlogPost.findByIdAndUpdate(req.params.id, {
        $inc: { likes: 1 }
    });
    res.redirect("/");
};
