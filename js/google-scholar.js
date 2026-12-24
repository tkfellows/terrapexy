// Google Scholar Publication Metrics
// Retrieve and display the most recently saved publication metrics.

async function updateScholarMetrics() {

    try {

        // Retrieve the saved Google Scholar table
        const response = await fetch("python/googleScholarTable.html", {
            cache: "no-store"
        });

        // Verify that the request was successful
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        // Convert the response into an HTML document
        const html = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, "text/html");

        // Locate the Google Scholar metrics table
        const table = doc.querySelector("#gsc_rsb_st");

        if (!table) {
            throw new Error("Google Scholar table not found.");
        }

        // Extract the lifetime publication metrics
        const rows = table.querySelectorAll("tbody tr");

        if (rows.length < 3) {
            throw new Error("Incomplete Google Scholar metrics.");
        }

        const citations = rows[0].cells[1]?.textContent.trim();
        const hIndex = rows[1].cells[1]?.textContent.trim();
        const i10Index = rows[2].cells[1]?.textContent.trim();

        // Validate all metrics before updating the webpage
        const metrics = [citations, hIndex, i10Index];

        if (!metrics.every(value => /^\d+$/.test(value))) {
            throw new Error("Invalid Google Scholar metrics.");
        }

        // Update the publications table
        document.getElementById("gs-citation").textContent = citations;
        document.getElementById("gs-h-index").textContent = hIndex;
        document.getElementById("gs-i10-index").textContent = i10Index;

        // Confirm successful execution
        console.log("Google Scholar metrics loaded successfully.");

        console.table({
            "Citations": citations,
            "h-index": hIndex,
            "i10-index": i10Index
        });

    } catch (error) {

        // Report errors in the browser console
        console.error("Google Scholar update failed:", error.message);

    }
}

// Execute when the script loads
updateScholarMetrics();
