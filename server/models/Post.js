const mongoose = require("mongoose");
const PostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
    },
    desc: {
      type: String,
      required: true,
      unique: true,
    },
    photo: {
      type: String,
      required: false,
    },
    username: {
      type: String,
      required: true,
    },
    userId: {
      type: String,
      required: true,
    },
    categories: {
      type: Array,
    },
    views: {
      type: Number,
      default: 0,
    },
    readingTime: {
      type: Number,
      default: 0,
    },
    prerequisites: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Post'
    }],
    glossary: [{
      term: String,
      definition: String
    }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", PostSchema);
