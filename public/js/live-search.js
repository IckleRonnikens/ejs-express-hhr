let allContent = [];

const searchInput = document.getElementById('searchInput');
const resultsContainer = document.getElementById('results');
const resultCount = document.getElementById('resultCount');

function renderResults(items) {

    resultCount.textContent =
        `${items.length} result(s)`;

    resultsContainer.innerHTML = items.map(item => `

        <article class="mb-5">

            <div class="spec-row">
                <span>${item.title}</span>
                <span>${item.type}</span>
            </div>

            <p>
                ${item.description}
            </p>

            <a href="${item.url}">
                View →
            </a>

        </article>

    `).join('');

}

async function initialiseSearch() {

    try {

        const response =
            await fetch('/api/search');

        allContent =
            await response.json();

        renderResults(allContent);

    } catch(error) {

        console.error(error);

        resultsContainer.innerHTML =
            '<p>Failed to load content.</p>';

    }

}

searchInput.addEventListener('input', () => {

    const term =
        searchInput.value.toLowerCase().trim();

    if (!term) {

        renderResults(allContent);
        return;

    }

    const filtered = allContent.filter(item => {

        return (
            item.title.toLowerCase().includes(term) ||
            item.description.toLowerCase().includes(term) ||
            item.type.toLowerCase().includes(term)
        );

    });

    renderResults(filtered);

});

initialiseSearch();