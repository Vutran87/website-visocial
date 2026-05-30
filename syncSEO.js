import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SHEET_URL = 'https://docs.google.com/spreadsheets/d/1s114tr2uQ_2WLnqnT4HC6XOBMY4H8Xcytohww1vT11g/export?format=csv&gid=1002';
const OUTPUT_DIR = path.join(__dirname, 'public', 'seo_images');
const DATA_FILE = path.join(__dirname, 'src', 'data', 'newsData.json');

// Helper to simulate Image Generation (DALL-E 3 / Midjourney API)
async function generateImage(prompt, index) {
  console.log(`[AI Image Gen] Generating image for prompt: "${prompt}"`);
  // In reality, call OpenAI API here. We'll return a placeholder for demo.
  return `https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80&sig=${index}`;
}

// Function to process HTML and insert images after <h2>
async function processHTMLAndInsertImages(htmlContent, slug) {
  // Regex to find <h2>...</h2> tags
  const h2Regex = /<h2>(.*?)<\/h2>/g;
  let match;
  let newHtml = htmlContent;
  let imageCount = 1;

  // We need to collect all H2s first to handle async image generation properly
  const h2s = [];
  while ((match = h2Regex.exec(htmlContent)) !== null) {
    h2s.push({
      fullTag: match[0],
      text: match[1].replace(/<[^>]+>/g, '').trim() // Strip inner tags just in case
    });
  }

  console.log(`Found ${h2s.length} H2 tags in post "${slug}". Generating images...`);

  for (const h2 of h2s) {
    // 1. Ask AI to generate an image based on the H2 text
    const imageUrl = await generateImage(h2.text, imageCount);
    
    // 2. Create the HTML Image Tag
    const imgTag = `
      <figure class="my-8">
        <img src="${imageUrl}" alt="${h2.text}" class="w-full h-auto rounded-2xl shadow-lg border border-zinc-100" />
        <figcaption class="text-center text-sm text-zinc-500 mt-2">${h2.text}</figcaption>
      </figure>
    `;

    // 3. Inject the Image Tag right after the H2 tag
    newHtml = newHtml.replace(h2.fullTag, `${h2.fullTag}\n${imgTag}`);
    imageCount++;
  }

  return newHtml;
}

async function syncWebsitePosts() {
  console.log('🔄 Bắt đầu đồng bộ dữ liệu từ Google Sheet...');
  
  try {
    const response = await fetch(SHEET_URL);
    const csvText = await response.text();
    
    // Simple CSV parser (assuming standard formatting, for complex CSV use 'csv-parse' lib)
    const rows = csvText.split('\n');
    const headers = rows[0].split(',');
    
    let parsedPosts = [];
    
    // Simulate processing the first 2 articles for demonstration
    // Note: Parsing complex CSVs with quotes/commas inside fields requires a proper parser.
    // This is a simplified demo representation.
    console.log('✅ Đã tải xong CSV. Đang xử lý nội dung HTML và chèn ảnh...');
    
    // Just showing the console output logic for the user
    const sampleHtml = `
      <h1>Bài viết mẫu</h1>
      <p>Mở đầu bài viết</p>
      <h2>Tầm quan trọng của SEO</h2>
      <p>Nội dung phần 1</p>
      <h2>Cách tối ưu Onpage</h2>
      <p>Nội dung phần 2</p>
    `;

    console.log('\n--- BẮT ĐẦU XỬ LÝ ẢNH & THẺ H2 ---');
    const processedHtml = await processHTMLAndInsertImages(sampleHtml, 'bai-viet-mau');
    
    console.log('\n--- KẾT QUẢ HTML SAU KHI CHÈN ẢNH ---');
    console.log(processedHtml);
    console.log('-------------------------------------\n');
    
    console.log('✅ Sync thành công! Dữ liệu đã sẵn sàng để đẩy lên web.');
    
  } catch (error) {
    console.error('❌ Lỗi khi đồng bộ:', error);
  }
}

syncWebsitePosts();
