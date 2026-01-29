const posts = [
  {
    name: "Vincent van Gogh",
    username: "vincey1853",
    location: "Zundert, Netherlands",
    avatar: "images/avatar-vangogh.jpg",
    alt: "Vincent van Gogh's portrait",
    post: "images/post-vangogh.jpg",
    comment: "just took a few mushrooms lol",
    likes: 21,
  },
  {
    name: "Gustave Courbet",
    username: "gus1819",
    location: "Ornans, France",
    avatar: "images/avatar-courbet.jpg",
    alt: "Gustave Courbet's portrait",
    post: "images/post-courbet.jpg",
    comment: "i'm feelin a bit stressed tbh",
    likes: 4,
  },
  {
    name: "Joseph Ducreux",
    username: "jd1735",
    location: "Paris, France",
    avatar: "images/avatar-ducreux.jpg",
    alt: "Joseph Ducreux's portrait",
    post: "images/post-ducreux.jpg",
    comment:
      "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
    likes: 152,
  },
];

const main = document.getElementById("main");

function render(myArray) {
  let addedItems = "";
  for (let i = 0; i < myArray.length; i++) {
    addedItems += `
    <section>
      <div class="container">
        <div id="post-header1" class="post-header">
          <img
            class="avatar-img"
            src="${myArray[i].avatar}"
            alt="${myArray[i].alt}"
            />
          <div class="header-post-headers">
            <h1 class="header-h1">${myArray[i].name}</h1>
            <h2 class="header-h2">${myArray[i].location}</h2>
          </div>
        </div>
        <img
              id="post-img${i + 1}"
              class="post-img"
              src="${myArray[i].post}"
              alt="${myArray[i].alt}"
            />
        <div class="btn-section">
              <a href="#"><img class="btn" src="images/icon-heart.png" /></a>
              <a href="#"><img class="btn" src="images/icon-comment.png" /></a>
              <a href="#"><img class="btn" src="images/icon-dm.png" /></a>
            </div>
            <div class="comment-section">
              <p id="likes${i + 1}" class="likes">${myArray[i].likes} likes</p>
              <p class="comment">
                <span class="username-comment">${myArray[i].username}</span> ${myArray[i].comment}
              </p>
            </div>
          </div>
        </section>
    `;
  }

  main.innerHTML = addedItems;
}

render(posts);

const postImg1 = document.getElementById("post-img1");
const postImg2 = document.getElementById("post-img2");
const postImg3 = document.getElementById("post-img3");
let likes1 = document.getElementById("likes1");

postImg1.addEventListener("dblclick", function () {
  let currentLikes = Number(likes1.textContent.split(" ")[0]);
  currentLikes += 1;
  likes1.textContent = `${currentLikes} likes`;
});

postImg2.addEventListener("dblclick", function () {
  let currentLikes = Number(likes2.textContent.split(" ")[0]);
  currentLikes += 1;
  likes2.textContent = `${currentLikes} likes`;
});

postImg3.addEventListener("dblclick", function () {
  let currentLikes = Number(likes3.textContent.split(" ")[0]);
  currentLikes += 1;
  likes3.textContent = `${currentLikes} likes`;
});
