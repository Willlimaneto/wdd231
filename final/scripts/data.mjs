// Loads a JSON file from the data folder.
// Returns the data, or null if something goes wrong.
export async function getData(file) {
    try {
        const response = await fetch(`data/${file}`);
        if (!response.ok) {
            throw new Error(`Could not load ${file} (status ${response.status})`);
        }
        return await response.json();
    } catch (error) {
        console.error(error);
        return null;
    }
}
