import fs from 'fs';
import path from 'path';
import https from 'https';
import http from 'http';

const tracks = [
  {
    name: 'piano1.mp3',
    title: 'Romantic Piano',
    wikimedia: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Beethoven_-_Moonlight_Sonata_-_1st_Movement.mp3',
    urls: [
      'https://upload.wikimedia.org/wikipedia/commons/c/c3/Beethoven_-_Moonlight_Sonata_-_1st_Movement.mp3',
      'https://pictures.freepd.com/kb/Romantic%20Piano.mp3',
      'https://freepd.com/music/Romantic%20Piano.mp3'
    ]
  },
  {
    name: 'piano2.mp3',
    title: 'The Snow Queen',
    wikimedia: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/G_Satie_gymnopedie_1.mp3',
    urls: [
      'https://upload.wikimedia.org/wikipedia/commons/c/c9/G_Satie_gymnopedie_1.mp3',
      'https://pictures.freepd.com/kb/The%20Snow%20Queen.mp3',
      'https://freepd.com/music/The%20Snow%20Queen.mp3'
    ]
  },
  {
    name: 'piano3.mp3',
    title: 'In the Garden',
    wikimedia: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Chopin_Nocturne_Op._9_No._2_by_Florian_Noack.mp3',
    urls: [
      'https://upload.wikimedia.org/wikipedia/commons/3/33/Chopin_Nocturne_Op._9_No._2_by_Florian_Noack.mp3',
      'https://pictures.freepd.com/kb/In%20the%20Garden.mp3',
      'https://freepd.com/music/In%20the%20Garden.mp3'
    ]
  },
  {
    name: 'piano4.mp3',
    title: 'Wistful Rain',
    wikimedia: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Debussy_-_clair_de_lune.mp3',
    urls: [
      'https://upload.wikimedia.org/wikipedia/commons/e/ea/Debussy_-_clair_de_lune.mp3',
      'https://pictures.freepd.com/kb/Wistful%20Rain.mp3',
      'https://freepd.com/music/Wistful%20Rain.mp3'
    ]
  },
  {
    name: 'piano5.mp3',
    title: 'Morning Snowflake',
    wikimedia: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Ludwig_van_Beethoven_-_Moonlight_Sonata_-_1st_movement.mp3',
    urls: [
      'https://upload.wikimedia.org/wikipedia/commons/1/15/Ludwig_van_Beethoven_-_Moonlight_Sonata_-_1st_movement.mp3',
      'https://pictures.freepd.com/kb/Morning%20Snowflake.mp3',
      'https://freepd.com/music/Morning%20Snowflake.mp3'
    ]
  },
  {
    name: 'piano6.mp3',
    title: 'Deep Blue',
    wikimedia: 'https://upload.wikimedia.org/wikipedia/commons/6/6c/Schumann_-_Kinderszenen_Op.15_-_Tr%C3%A4umerei.mp3',
    urls: [
      'https://upload.wikimedia.org/wikipedia/commons/6/6c/Schumann_-_Kinderszenen_Op.15_-_Tr%C3%A4umerei.mp3',
      'https://pictures.freepd.com/kb/Deep%20Blue.mp3',
      'https://freepd.com/music/Deep%20Blue.mp3'
    ]
  },
  {
    name: 'piano7.mp3',
    title: 'Quiet Time',
    wikimedia: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Brahms-lullaby.mp3',
    urls: [
      'https://upload.wikimedia.org/wikipedia/commons/5/5b/Brahms-lullaby.mp3',
      'https://pictures.freepd.com/kb/Quiet%20Time.mp3',
      'https://freepd.com/music/Quiet%20Time.mp3'
    ]
  }
];

const destDir = path.resolve('./public/audio');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const request = protocol.get(url, {
      rejectUnauthorized: false,
      headers: {
        'User-Agent': 'ValentineTributeApp/1.0 (contact: brrodrigo.bueno@gmail.com; developer) Node/18'
      }
    }, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        // Handle redirect
        const redirectUrl = response.headers.location.startsWith('http') 
          ? response.headers.location 
          : new URL(response.headers.location, url).href;
        console.log(`Redirecting to: ${redirectUrl}`);
        resolve(downloadFile(redirectUrl, dest));
        return;
      }

      if (response.statusCode !== 200) {
        reject(new Error(`Failed to get '${url}' with status code: ${response.statusCode}`));
        return;
      }

      const fileStream = fs.createWriteStream(dest);
      response.pipe(fileStream);

      fileStream.on('finish', () => {
        fileStream.close();
        console.log(`Downloaded successfully: ${path.basename(dest)}`);
        resolve();
      });

      fileStream.on('error', (err) => {
        fs.unlink(dest, () => {});
        reject(err);
      });
    });

    request.on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

function getCandidates(t) {
  const encTitle = encodeURIComponent(t.title);
  const snakeTitle = encodeURIComponent(t.title.replace(/ /g, '_'));
  
  const cats = ['relaxed', 'romantic', 'epic', 'upbeat', 'kb'];
  const urls = [];
  
  if (t.urls) {
    urls.push(...t.urls);
  }
  
  // 1. Try freepd categories subfolder with encTitle
  for (const cat of cats) {
    urls.push(`https://pictures.freepd.com/${cat}/${encTitle}.mp3`);
    urls.push(`https://pictures.freepd.com/${cat}/${snakeTitle}.mp3`);
  }
  
  // 2. Try freepd root music folder
  urls.push(`https://freepd.com/music/${encTitle}.mp3`);
  urls.push(`https://freepd.com/music/${snakeTitle}.mp3`);
  
  // 3. Try wikimedia
  urls.push(t.wikimedia);
  
  return urls;
}

async function run() {
  console.log('Starting downloading classical music assets with multiple fallback candidates...');
  let logContent = 'Log started:\n';
  
  for (const t of tracks) {
    const destPath = path.join(destDir, t.name);
    let downloaded = false;
    const urls = getCandidates(t);
    
    for (const url of urls) {
      console.log(`Attempting to download ${t.name} from: ${url}`);
      try {
        await downloadFile(url, destPath);
        logContent += `SUCCESSFUL: ${t.name} from ${url}\n`;
        downloaded = true;
        break; // break candidates loop on success
      } catch (err) {
        console.error(`Failed candidate ${url}: ${err.message}`);
        logContent += `FAILED: Candidate ${url} error: ${err.message}\n`;
      }
    }
    
    if (!downloaded) {
      logContent += `CRITICAL ERROR: All candidates failed for ${t.name}\n`;
    }
  }
  
  fs.writeFileSync('download-error.txt', logContent, 'utf8');
  console.log('All downloads attempt finished!');
  process.exit(0);
}

run();
