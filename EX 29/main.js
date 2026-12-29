
async function fetchData() {
    console.log("Start fetching data...");

    try {
        const response = await fetch("data.json");

        if (!response.ok) {
            throw new Error("Failed to fetch JSON data");
        }

        const data = await response.json();

        console.log("Fetched Data:", data);
        console.log("Data fetching complete.");
    } catch (error) {
        console.log("Error:", error.message);
    }
}

fetchData();

console.log("This message runs immediately and is not blocked.");
