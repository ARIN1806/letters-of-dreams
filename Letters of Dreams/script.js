<script>
const form = document.getElementById('submitDream');
const dreamList = document.getElementById('dreams');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const dream = document.getElementById('dream').value.trim();

    if(!name || !dream) return; // cek kosong

    // Buat item mimpi
    const li = document.createElement('li');
    li.innerHTML = `
        <strong>${name}:</strong> ${dream}
        <div class="actions">
            <button class="like">❤️ 0</button>
            <textarea placeholder="Write a comment..." class="comment-input" rows="2"></textarea>
            <button class="add-comment">Add</button>
            <ul class="comments-list"></ul>
        </div>
    `;

    // Like button
    const likeBtn = li.querySelector('.like');
    let likes = 0;
    likeBtn.addEventListener('click', () => {
        likes++;
        likeBtn.textContent = `❤️ ${likes}`;
    });

    // Add comment
    const addCommentBtn = li.querySelector('.add-comment');
    const commentInput = li.querySelector('.comment-input');
    const commentsList = li.querySelector('.comments-list');

    addCommentBtn.addEventListener('click', () => {
        const commentText = commentInput.value.trim();
        if(commentText) {
            const commentLi = document.createElement('li');
            commentLi.textContent = commentText;
            commentsList.appendChild(commentLi);
            commentInput.value = '';
        }
    });

    // Tambahkan mimpi ke daftar
    dreamList.appendChild(li);

    // Reset form
    form.reset();
});
</script>
