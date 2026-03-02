import fs from 'fs';
import path from 'path';

const queries = {
    19: "Sanguthurai Beach",
    24: "Thengapattinam",
    26: "Colachel"
};

async function fetchWikiImage(query) {
    const url = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrlimit=1&prop=pageimages&format=json&piprop=original`;

    try {
        const response = await fetch(url, { headers: { 'User-Agent': 'KanyakumariApp/1.0 (test@example.com)' } });
        const data = await response.json();
        const pages = data?.query?.pages;
        if (pages) {
            const pageId = Object.keys(pages)[0];
            const original = pages[pageId].original;
            if (original && original.source) {
                return original.source;
            }
        }
    } catch (e) {
        console.error("Error fetching", query, e.message);
    }
    return null;
}

async function downloadImage(url, destPath) {
    if (!url) return false;
    try {
        const response = await fetch(url, { headers: { 'User-Agent': 'KanyakumariApp/1.0 (test@example.com)' } });
        if (!response.ok) return false;
        const arrayBuffer = await response.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        fs.writeFileSync(destPath, buffer);
        return true;
    } catch (e) {
        console.error("Error downloading", url, e.message);
        return false;
    }
}

async function main() {
    for (const [id, query] of Object.entries(queries)) {
        let imageUrl = await fetchWikiImage(query);
        if (!imageUrl) {
            imageUrl = await fetchWikiImage(query + " Kanyakumari");
        }

        if (imageUrl) {
            const ext = imageUrl.split('.').pop().split('?')[0].toLowerCase();
            const safeExt = ['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(ext) ? ext : 'jpg';
            const fileName = `dest_${id}.${safeExt}`;
            const destPath = path.join(process.cwd(), 'public', 'assets', fileName);

            console.log(`Downloading ${id}: ${query}...`);
            await downloadImage(imageUrl, destPath);
        } else {
            console.log(`Failed finding image for ${query}`);
        }
    }
    console.log("DONE!");
}

main();
