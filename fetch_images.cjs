const fs = require('fs');
const https = require('https');
const path = require('path');

const destinations = [
    { id: 13, query: 'Muttom' },
    { id: 14, query: 'Chitharal_Jain_Monuments' },
    { id: 15, query: 'Our_Lady_of_Ransom_Church,_Kanyakumari' },
    { id: 16, query: 'Wax_museum' },
    { id: 17, query: 'tsunami_memorial_kanyakumari' },
    { id: 18, query: 'St._Xavier%27s_Church,_Kottar' },
    { id: 19, query: 'Sanguthurai_Beach' },
    { id: 20, query: 'Udayagiri_Fort' },
    { id: 21, query: 'Kamadhenu' },
    { id: 22, query: 'Muppandal' },
    { id: 23, query: 'Kumari_Amman_Temple' },
    { id: 24, query: 'Thengapattinam_Beach' },
    { id: 25, query: 'Kanyakumari' }
];

async function fetchWikiImageInfo(title) {
    const url = `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&pithumbsize=800&titles=${title}`;
    return new Promise((resolve) => {
        https.get(url, { headers: { 'User-Agent': 'Bot-Kanyakumari/1.0' } }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    const pages = json.query.pages;
                    const pageId = Object.keys(pages)[0];
                    if (pageId !== '-1' && pages[pageId].thumbnail) {
                        resolve(pages[pageId].thumbnail.source);
                    } else {
                        resolve(null);
                    }
                } catch (e) {
                    resolve(null);
                }
            });
        }).on('error', () => resolve(null));
    });
}

async function downloadImage(url, dest) {
    return new Promise((resolve) => {
        const file = fs.createWriteStream(dest);
        https.get(url, (response) => {
            response.pipe(file);
            file.on('finish', () => {
                file.close(() => resolve(true));
            });
        }).on('error', () => {
            fs.unlink(dest, () => resolve(false));
        });
    });
}

(async () => {
    for (const dest of destinations) {
        console.log(`Searching for ${dest.query}...`);
        const imgUrl = await fetchWikiImageInfo(dest.query);
        if (imgUrl) {
            console.log(`Found: ${imgUrl}`);
            const filePath = path.join(__dirname, 'public', 'assets', `dest_${dest.id}.jpg`);
            await downloadImage(imgUrl, filePath);
        } else {
            console.log(`Not found for ${dest.query}`);
        }
    }
    console.log('Done mapping existing imagery.');
})();
