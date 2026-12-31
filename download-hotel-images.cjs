
const fs = require("fs");
const path = require("path");

const outputDir = path.join(__dirname, "src", "assets", "hotels");

const images = {
  "windsor": "https://windsor-city-center.hotels-in-casablanca.com/data/Pics/OriginalPhoto/15446/1544666/1544666785/windsor-hotel-city-center-casablanca-pic-3.JPEG",
  "four-seasons-casablanca": "https://www.fourseasons.com/alt/img-opt/~70.1530.0%2C0000-0%2C0000-1600%2C0000-900%2C0000/publish/content/dam/fourseasons/images/web/CBL/CBL_076_aspect16x9.jpg",
  "kenzi-tower": "https://image-tc.galaxy.tf/wijpeg-dynhjm18c3fd8nmpit9zgxn8k/file.jpg",
  "hyatt-regency-casablanca": "https://assets.hyatt.com/content/dam/hyatt/hyattdam/images/2021/11/23/0620/CASAB-P0412-Exterior.jpg/CASAB-P0412-Exterior.16x9.jpg?imwidth=1920",
  "barcelo-anfa": "https://bokun.s3.amazonaws.com/952abf3d-3ec9-47c5-aba7-b32b5199f86a.jpeg",

  "la-mamounia": "https://static.prod.r53.tablethotels.com/media/hotels/slideshow_images_staged/large/1567469.jpg",
  "sofitel-marrakech": "https://m.ahstatic.com/is/image/accorhotels/HCM_P_0001194:4by3?%241024_768%24",
  "movenpick-marrakech": "https://m.ahstatic.com/is/image/accorhotels/HCM_P_2232973%3A8by10?dpr=on%2C2.625&hei=495&icc=sRGB&iccEmbed=true&op_usm=0.5%2C0.3%2C2%2C0&qlt=75&resMode=sharp2&wid=396",
  "four-seasons-marrakech": "https://medias24.com/content/uploads/2024/08/28/IMG_5430-1050x700-1.jpg",
  "royal-mansour": "https://media.admagazine.fr/photos/65f2bb611f0759398cbcc398/master/w_1600%2Cc_limit/Capture%2520d%25E2%2580%2599e%25CC%2581cran%25202024-03-14%2520a%25CC%2580%252009.51.10.png",

  "sofitel-rabat": "https://m.ahstatic.com/is/image/accorhotels/HCM_P_1026797:4by3?%241024_768%24",
  "four-seasons-rabat": "https://www.fourseasons.com/alt/img-opt/~70.490.0%2C0000-40%2C6667-2189%2C0000-2918%2C6667/publish/content/dam/fourseasons/images/web/RRT/RRT_160_original.jpg",
  "le-diwan-rabat": "https://www.hotelscombined.com/himg/5b/bf/4f/expedia_group-58463-94095058-559562.jpg",
  "ibis-rabat": "https://www.ahstatic.com/photos/a0g2_rotwc_00_p_3000x2250.jpg",
  "rabat-marriott": "https://cache.marriott.com/content/dam/marriott-digital/mc/emea/hws/r/rbamc/en_us/photo/unlimited/assets/mc-rbamc-outdoor-pool---night-29013.jpg",

  "sofitel-agadir-thalassa": "https://thehealthyholidaycompany.co.uk/wp-content/uploads/2018/11/Entrance-at-Sofitel-Thalassa-Agadir-Morocco.jpg",
  "iberostar-agadir": "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800",
  "riu-palace-agadir": "https://content.skyscnr.com/available/2071915966/2071915966_WxH.jpg",
  "amadil-ocean-club": "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800",
  "sofitel-agadir-royal-bay": "https://pics.tui.com/pics/pics1600x1200/tui/5/5e8a21b4d6227caf970c5b8e91b1fabe_ocpprod.jpg",
};

async function downloadImage(name, url) {
  const extension = ".jpg";
  const filePath = path.join(outputDir, `${name}${extension}`);

  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(30000),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const contentType = response.headers.get("content-type") || "";

    if (!contentType.startsWith("image/")) {
      throw new Error(`Le serveur n'a pas renvoyé une image (${contentType})`);
    }

    const buffer = Buffer.from(await response.arrayBuffer());

    if (buffer.length < 10000) {
      throw new Error("Fichier trop petit ou invalide");
    }

    fs.writeFileSync(filePath, buffer);
    console.log(`OK  ${name} (${Math.round(buffer.length / 1024)} Ko)`);
  } catch (error) {
    console.log(`ECHEC  ${name} : ${error.message}`);
  }
}

async function main() {
  fs.mkdirSync(outputDir, { recursive: true });

  console.log("Téléchargement des photos des hôtels...\n");

  for (const [name, url] of Object.entries(images)) {
    await downloadImage(name, url);
  }

  console.log("\nTéléchargement terminé.");
  console.log(`Dossier : ${outputDir}`);
}

main();
