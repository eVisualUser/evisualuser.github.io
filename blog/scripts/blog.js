
async function load_blog(file) {
    fetch("content/" + file).then(response => response.text()).then(text => {
        let blog = document.getElementById("blog-content");
        blog.innerHTML = text;
    }).catch(error => {
        console.error("Error loading blog:", error);
    })
}

/// Load the blog index, and populate the blog list navigation menu.
async function load_index() {
    fetch("blog.json").then(response => response.json()).then(json => {
        console.log(json);
        let nav = document.getElementById("blog-nav");
        if (nav == null) {
            console.error("Blog navigation menu not found.");
            return;
        }

        for (let element of Object.entries(json)) {
            let btn = document.createElement("button");
            btn.textContent = json[element[0]].name;
            btn.setAttribute("id", element[0]);

            if (json[element[0]]["new"]) {
                btn.classList.add("new");
            }

            btn.addEventListener("click", async function() {
                await load_blog(json[element[0]]["content"]);
            });

            nav.appendChild(btn);
        }
    }).catch(error => {
        console.error("Error loading blog index:", error);
        // Open main page if blog index fails to load
        document.open("https://evisualuser.github.io/")
    })
}

document.addEventListener("DOMContentLoaded", async function(){
    await load_index();
});
