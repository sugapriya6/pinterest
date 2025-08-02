document.addEventListener('DOMContentLoaded', () => {
    const defaultImages = [
        { title: 'Beautiful Landscape', src: '1.webp' },
        { title: 'Modern Art', src: '2.webp' },
        { title: 'Vintage Style', src: '3.avif' },
        { title: 'Eye Liner', src: '4.avif' },
        { title: 'Make Up', src: '5.webp' },
        { title: 'WaterFall', src: '6.webp' },
        { title: 'Air Balloon', src: '7.webp' },
        { title: 'Swimming Pool', src: '8.webp' },
        { title: 'Walking', src: '9.webp' },
        { title: 'Football Stadium', src: '10.webp' },
        { title: 'Cycle Race', src: '11.webp' },
        { title: 'Tennis', src: '12.webp' }
    ];

    const userImages = JSON.parse(localStorage.getItem('userImages') || '[]');
    const imageData = defaultImages.concat(userImages);

    let currentIndex = 0;
    const batchSize = 6;
    const imageCardsContainer = document.querySelector('.row');
    let isSearching = false;

    function renderImages(images) {
        imageCardsContainer.innerHTML = '';
        images.forEach(image => {
            const card = document.createElement('div');
            card.classList.add('col-md-4', 'mb-4');
            card.innerHTML = `
                <div class="card image-card">
                    <img src="${image.src}" class="card-img-top" alt="${image.title}" height="250px">
                    <div class="card-body">
                        <h5 class="card-title">${image.title}</h5>
                        <button class="btn btn-danger like-btn">${isLiked(image.title) ? '💖 Liked' : '❤️ Like'}</button>
                        <button class="btn btn-success save-btn">${isSaved(image.title) ? '✅ Saved' : '📌 Save'}</button>
                    </div>
                </div>
            `;
            imageCardsContainer.appendChild(card);
        });
    }

    function loadImages(batch = batchSize) {
        const slice = imageData.slice(currentIndex, currentIndex + batch);
        slice.forEach(image => {
            const card = document.createElement('div');
            card.classList.add('col-md-4', 'mb-4');
            card.innerHTML = `
                <div class="card image-card">
                    <img src="${image.src}" class="card-img-top" alt="${image.title}" height="250px">
                    <div class="card-body">
                        <h5 class="card-title">${image.title}</h5>
                        <button class="btn btn-danger like-btn">${isLiked(image.title) ? '💖 Liked' : '❤️ Like'}</button>
                        <button class="btn btn-success save-btn">${isSaved(image.title) ? '✅ Saved' : '📌 Save'}</button>
                    </div>
                </div>
            `;
            imageCardsContainer.appendChild(card);
        });
        currentIndex += batch;
    }

    loadImages();

    // Infinite Scroll
    window.addEventListener('scroll', () => {
        if (!isSearching && window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
            loadImages();
        }
    });

    // Like and Save Event Delegation
    imageCardsContainer.addEventListener('click', (e) => {
        const card = e.target.closest('.card');
        if (!card) return;

        const title = card.querySelector('.card-title')?.innerText;

        if (e.target.classList.contains('like-btn')) {
            toggleLike(title, e.target);
        }

        if (e.target.classList.contains('save-btn')) {
            toggleSave(title, e.target);
        }
    });

    // Search / Filter Functionality
    document.getElementById('searchInput').addEventListener('input', (e) => {
        const searchValue = e.target.value.toLowerCase();
        isSearching = searchValue !== '';
        currentIndex = 0;

        if (searchValue === '') {
            imageCardsContainer.innerHTML = '';
            loadImages();
        } else {
            const filtered = imageData.filter(image => image.title.toLowerCase().includes(searchValue));
            renderImages(filtered);
        }
    });

    function isLiked(title) {
        const liked = JSON.parse(localStorage.getItem('likedImages') || '[]');
        return liked.includes(title);
    }

    function isSaved(title) {
        const saved = JSON.parse(localStorage.getItem('savedImages') || '[]');
        return saved.includes(title);
    }

    function toggleLike(title, btn) {
        let liked = JSON.parse(localStorage.getItem('likedImages') || '[]');
        if (liked.includes(title)) {
            liked = liked.filter(item => item !== title);
            btn.innerText = '❤️ Like';
        } else {
            liked.push(title);
            btn.innerText = '💖 Liked';
        }
        localStorage.setItem('likedImages', JSON.stringify(liked));
    }

    function toggleSave(title, btn) {
        let saved = JSON.parse(localStorage.getItem('savedImages') || '[]');
        if (saved.includes(title)) {
            saved = saved.filter(item => item !== title);
            btn.innerText = '📌 Save';
        } else {
            saved.push(title);
            btn.innerText = '✅ Saved';
        }
        localStorage.setItem('savedImages', JSON.stringify(saved));
    }
});
