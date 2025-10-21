document.addEventListener("DOMContentLoaded", function () {
    // Example: Fetch and display blog posts
    fetch('/api/posts')
      .then(response => response.json())
      .then(data => {
        const postsContainer = document.getElementById('posts');
        data.forEach(post => {
          const postElement = document.createElement('div');
          postElement.className = 'post';
          postElement.innerHTML = `
            <h2>${post.title}</h2>
            <p>${post.content}</p>
            <a href="/post/${post.id}">Read more</a>
          `;
          postsContainer.appendChild(postElement);
        });
      })
      .catch(error => console.log(error));
  });
  