const blogs = [
    {
        id: 1,
        image: "./assets/images/blog/blog-1.png",
        category: "News",
        title: "Crafting your personal fragrance identity.",
        date: "JULY 9, 2023 | 5 MIN READ"
    },
    {
        id: 2,
        image: "./assets/images/blog/blog-2.png",
        category: "Products",
        title: "Innovative ways to incorporate fragrance into your daily routine.",
        date: "JULY 9, 2023 | 5 MIN READ"
    },
    {
        id: 3,
        image: "./assets/images/blog/blog-3.png",
        category: "Products",
        title: "Exploring sustainable and ethical perfume choices.",
        date: "JULY 9, 2023 | 5 MIN READ"
    },
    {
        id: 4,
        image: "./assets/images/blog/blog-4.png",
        category: "Company",
        title: "Exploring sustainable and ethical perfume choices.",
        date: "JULY 9, 2023 | 5 MIN READ"
    },
    {
        id: 5,
        image: "./assets/images/blog/blog-5.png",
        category: "Products",
        title: "Exploring sustainable and ethical perfume choices.",
        date: "JULY 9, 2023 | 5 MIN READ"
    }
];

// BLOG LIST PAGE
const blogContainer = document.getElementById("blogContainer");

if (blogContainer) {
    blogContainer.innerHTML = blogs.map(blog => `
        <div class="col-md-6 col-lg-4">
            <div class="blog-card">
                <div class="blog-img overflow-hidden">
                    <img src="${blog.image}" class="img-fluid w-100" alt="${blog.title}">
                </div>

                <div class="blog-content">
                    <h6 class="sub-title fw-bold blog-badge news">
                        <i class="bi bi-circle-fill me-1"></i>
                        <span class="text-black">
                            ${blog.category}
                        </span>
                    </h6>

                    <div class="title mt-2 mb-3">
                        <a href="#" class="text-dark blog-link" data-id="${blog.id}">
                            <h4 class="fw-light lh-1 mb-0">
                                ${blog.title}
                            </h4>
                        </a>
                    </div>

                    <h6 class="sub-title fw-bold mb-0">
                        ${blog.date}
                    </h6>
                </div>
            </div>
        </div>
    `).join("");
}

// BLOG CLICK EVENT
document.addEventListener("click", function (e) {
    const blogLink = e.target.closest(".blog-link");

    if (!blogLink) return;

    e.preventDefault();

    const blogId = blogLink.dataset.id;

    window.location.href = `blogPost.html?id=${blogId}`;
});

// BLOG DETAIL PAGE
const blogTitle = document.getElementById("blogTitle");

if (blogTitle) {

    const params = new URLSearchParams(window.location.search);
    const blogId = Number(params.get("id"));

    const blog = blogs.find(item => item.id === blogId);

    if (blog) {
        document.getElementById("blogTitle").textContent = blog.title;
        document.getElementById("blogImage").src = blog.image;
        document.getElementById("blogImage").alt = blog.title;
        document.getElementById("blogCategory").textContent = blog.category;
        document.getElementById("blogDate").textContent = blog.date;
    } else {
        document.getElementById("blogTitle").textContent = "Blog not found";
    }
}