function changeContent() {

    // Select the heading and change its text
    const title = document.getElementById("title");
    title.textContent = "Hello JavaScript!";

    // Select the paragraph and change its text
    const description = document.getElementById("description");
    description.textContent = "The paragraph has been updated successfully.";

    // Select the div and change its HTML content
    const content = document.getElementById("content");

    content.innerHTML = `
        <h2>New HTML Content</h2>
        <p>JavaScript can change HTML elements.</p>
    `;
}