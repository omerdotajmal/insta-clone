const posts = [
  {
    name: "Vincent van Gogh",
    username: "vincey1853",
    location: "Zundert, Netherlands",
    avatar: "images/avatar-vangogh.jpg",
    post: "images/post-vangogh.jpg",
    comments: ["just took a few mushrooms lol"],
    likes: 21,
  },
  {
    name: "Gustave Courbet",
    username: "gus1819",
    location: "Ornans, France",
    avatar: "images/avatar-courbet.jpg",
    post: "images/post-courbet.jpg",
    comments: ["i'm feelin a bit stressed tbh"],
    likes: 4,
  },
  {
    name: "Joseph Ducreux",
    username: "jd1735",
    location: "Paris, France",
    avatar: "images/avatar-ducreux.jpg",
    post: "images/post-ducreux.jpg",
    comments: [
      "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
    ],
    likes: 152,
  },
];

const postsSection = document.getElementById("posts-section");
posts.forEach((p) => {
  const postEl = document.createElement("article");
  postEl.className = "post";

  // Post Header
  const postHeadEl = document.createElement("section");
  postHeadEl.className = "post-header";

  const postAvatarEl = document.createElement("img");
  postAvatarEl.className = "post-avatar";
  postAvatarEl.setAttribute("src", p.avatar);
  postAvatarEl.setAttribute("alt", p.username + " avatar");
  postAvatarEl.setAttribute("title", p.username + " avatar");
  postHeadEl.appendChild(postAvatarEl);

  const postHeadTextEl = document.createElement("span");
  postHeadTextEl.className = "post-header-text";
  postHeadTextEl.innerHTML = `<h1>${p.name}</h1> <h2>${p.location}</h2>`;
  postHeadEl.appendChild(postHeadTextEl);

  postEl.appendChild(postHeadEl);

  // Post Main Image
  const postImage = document.createElement("section");
  postImage.className = "post-img";
  postImage.innerHTML = ` <img src="${p.post}" />`;
  postEl.appendChild(postImage);

  //   Post Icons
  const postIconsEl = document.createElement("section");
  postIconsEl.className = "post-icons";
  postIconsEl.innerHTML = `<a href="#" title="send a heart"
              ><img src="./images/icon-heart.png"
            /></a>
            <a href="#" title="comment"
              ><img src="./images/icon-comment.png"
            /></a>
            <a href="#" title="send message"
              ><img src="./images/icon-dm.png"
            /></a>`;
  postEl.appendChild(postIconsEl);

  // Likes Display
  const postLikesDisplayEl = document.createElement("section");
  postLikesDisplayEl.className = "post-likes";
  postLikesDisplayEl.innerHTML = `<h1>${p.likes} likes</h1>`;
  postEl.appendChild(postLikesDisplayEl);

  //Post Comments
  const postCommentsContainerEl = document.createElement("section");
  postCommentsContainerEl.className = "post-comments";
  p.comments.forEach((comment) => {
    const commentEl = document.createElement("span");
    commentEl.className = "post-comment-line";
    commentEl.innerHTML = `<span class="comment-user">${p.username}</span>
              <span class="comment-text">${comment}</span>`;

    postCommentsContainerEl.appendChild(commentEl);
  });

  postEl.appendChild(postCommentsContainerEl);
  postsSection.appendChild(postEl);
});
