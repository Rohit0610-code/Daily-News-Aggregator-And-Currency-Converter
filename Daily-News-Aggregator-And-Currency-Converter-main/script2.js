
// Select the button and add a click event listener
document.getElementById('saveNote').addEventListener('click', function() {
    // Get the value of the textarea
    const notes = document.getElementById('noteArea').value;
    
    // Log the notes or handle them as needed
    console.log('Notes:', notes);

    // Example: Save to localStorage
    localStorage.setItem('savedNotes', notes);

    // Confirmation message (optional)
    alert('Notes saved!');
});



 const TIMESBASE_URL=`https://gnews.io/api/v4/search?q=example&lang=en&country=au&max=10&apikey=595d6f4031566d93074ac9d5135ab507 `;
const GUARDIANAPI_URL = `https://gnews.io/api/v4/search?q=example&lang=hi&country=in&max=20&apikey=38ad746c0da4fe1901eabbd0744c78c8`;
const BHASKARAPI_URL = `https://gnews.io/api/v4/search?q=example&lang=hi&country=in&max=20&apikey=38ad746c0da4fe1901eabbd0744c78c8`;
const VIJAYAVANI_URL=`https://newsapi.org/v2/everything?q=kannada&apiKey=dbd99060800a413bbee56cd92d8b2e84`;
const clickContainer = document.getElementById("click-content");

// Utility function to fetch data from an API and apply an extractor
async function fetchHeadlines(url, extractor) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
        const data = await response.json();
        return extractor(data);
    } catch (error) {
        console.error("Error fetching headlines:", error);
        return [];
    }
    
}

// Extractors for APIs
const timesExtractor = data => data.articles.map(article => ({
    title: article.title,
    description: article.description || "No description available.",
    image: article.image || "https://via.placeholder.com/150",
    url: article.url,
}));

const guardianExtractor = data => data.articles.map(article => ({
    title: article.title,
    description: article.description || "No description available.",
    image: article.image || "https://via.placeholder.com/150",
    url: article.url,
}));

const bhaskarExtractor = data => data.articles.map(article => ({
    title: article.title,
    description: article.description || "कोई विवरण उपलब्ध नहीं है।",
    image: article.image || "https://via.placeholder.com/150",
    url: article.url,
}));
const vijayavaniExtractor = (data) =>
    data.articles.map((article) => ({
        title: article.title,
        description: article.description || "No description available.",
        image: article.urlToImage || "https://via.placeholder.com/150",
        url: article.url,
    }));
// Function to display articles
function displayInClickContainer(articles, title) {
    clickContainer.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = title;
    clickContainer.appendChild(heading);

    articles.forEach(article => {
        const articleCard = document.createElement("div");
        articleCard.classList.add("article-card");

        const img = document.createElement("img");
        img.src = article.image;
        img.alt = article.title || "Article Image";
        articleCard.appendChild(img);

        const titleElement = document.createElement("h3");
        titleElement.textContent = article.title || "No Title Available";
        articleCard.appendChild(titleElement);

        const description = document.createElement("p");
        description.textContent = article.description || "No description available.";
        articleCard.appendChild(description);

        const link = document.createElement("a");
        link.href = article.url;
        link.target = "_blank";
        link.textContent = "Read more";
        articleCard.appendChild(link);

        clickContainer.appendChild(articleCard);
    });

    clickContainer.style.display = "block";
}

// Event Listeners for buttons
document.getElementById("times").addEventListener("click", async () => {
    const headlines = await fetchHeadlines(TIMESBASE_URL, timesExtractor);
    displayInClickContainer(headlines, "The Times Headlines");
});

document.getElementById("guardian").addEventListener("click", async () => {
    const headlines = await fetchHeadlines(GUARDIANAPI_URL, guardianExtractor);
    displayInClickContainer(headlines, "The Guardian Headlines");
});

document.getElementById("dainik-bhaskar").addEventListener("click", async () => {
    const headlines = await fetchHeadlines(BHASKARAPI_URL, bhaskarExtractor);
    displayInClickContainer(headlines, "Dainik Bhaskar Headlines");
});
document.getElementById("vijayavani").addEventListener("click", async () => {
    const headlines = await fetchHeadlines(VIJAYAVANI_URL, vijayavaniExtractor);
    displayInClickContainer(headlines, "Vijaya vani Headlines");
});

// Close Click Container on Outside Click
document.addEventListener("click", event => {
    if (!clickContainer.contains(event.target) && !event.target.closest(".newspaper")) {
        clickContainer.style.display = "none";
    }
});
const clickContent = document.getElementById("click-content");
clickContent.style.display = "block"; // Ensure it's visible

// Sample data to populate #click-content
const newsItems = [
    {
        img: "https://via.placeholder.com/150",
        text: "Breaking news headline goes here.",
    },
    {
        img: "https://via.placeholder.com/150",
        text: "Another important news update.",
    },
    {
        img: "https://via.placeholder.com/150",
        text: "Short news update with an image.",
    },
];

// Populate #click-content dynamically
const ul = clickContent.querySelector("ul") || document.createElement("ul");
ul.innerHTML = "";
newsItems.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `<img src="${item.img}" alt="News Image">
                    <div class="content">${item.text}</div>`;
    ul.appendChild(li);
});
async function fetchNews() {
    try {
        const response = await fetch(VIJAYAVANI_URL);
        const data = await response.json();

        if (data.articles && data.articles.length > 0) {
            displayNews(data.articles);
        } else {
            document.getElementById("newsContainer").innerHTML = `<p>No news available.</p>`;
        }
    } catch (error) {
        console.error("Error fetching news:", error);
        document.getElementById("newsContainer").innerHTML = `<p>Error fetching news.</p>`;
    }
}

clickContent.appendChild(ul);
function displayNews(articles) {
    const newsContainer = document.getElementById("newsContainer");
    newsContainer.innerHTML = ""; // Clear previous content

    articles.forEach(article => {
        const newsItem = document.createElement("div");
        newsItem.className = "news-item";

        const imageUrl = article.urlToImage || "https://via.placeholder.com/300x200"; // Fallback image
        const title = article.title || "Untitled";
        const description = article.description || "No description available";

        newsItem.innerHTML = `
            <img src="${imageUrl}" alt="${title}">
            <h3>${title}</h3>
            <p>${description}</p>
        `;

        newsContainer.appendChild(newsItem);
    });
}

fetchNews();
