import csv
import json
import os
import re
import hashlib

csv_file = r'D:\GOOGLE  Antigravity\WebsitePosts_temp.csv'
json_dir = 'src/data'
json_file = os.path.join(json_dir, 'newsData.json')

if not os.path.exists(json_dir):
    os.makedirs(json_dir)

# 40+ unique Unsplash images for diversity — business, marketing, technology themes
image_pool = [
    "1460925895917-afdab827c52f", "1432882326389-736584282255", "1542744173-8e7e53415bb0",
    "1504868584819-f818b45ce00f", "1454165804606-c3d57bc86b40", "1551288049-bebda4e38f71",
    "1467232004584-a241de8bcf5d", "1497215728101-856f4ea42174", "1556761175-5973dc0f32e7",
    "1516321318423-f06f85e504b3", "1552581234-26160f608093", "1486312338219-ce68d2c6f44d",
    "1553877522-435f05690096", "1531482615713-2afd69097998", "1556761175-4bce6a458ce8",
    "1557804506-669a67965ba0", "1559136555-9303baea8ebd", "1498050108023-c5249f4df085",
    "1519389950473-47ba0277781c", "1557838923-2985c318be48", "1533750349088-cd871a92f312",
    "1611162617213-7d7a39e9b1d7", "1563986768494-4dee2763ff3f", "1557425493-6f90ae4659fc",
    "1551836022-d5d88e9218df", "1573497161161-c3e73707e25c", "1523348837708-15d4a09cfac2",
    "1556740758-90de374c12ad", "1560472355-536de3962603", "1559526324-4b87b5e36e44",
    "1611532736597-de2d4265fba3", "1504639725590-34d0984388bd", "1556761175-b84b35ee1326",
    "1600880292203-757bb62b4baf", "1559526323-cb2f2fe2591b", "1551434678-e076c223a692",
    "1507679799987-c73779587ccf", "1560179707-f14e90ef3623", "1518186285589-2f7649de83e0",
    "1553028826-f4804a6dba3b"
]

def get_image_url(seed, index=0):
    """Generate a unique Unsplash image URL based on a seed and index."""
    # Use hash to get consistent but unique image per article per position
    h = hashlib.md5(f"{seed}-{index}".encode()).hexdigest()
    img_idx = int(h, 16) % len(image_pool)
    img_id = image_pool[img_idx]
    return f"https://images.unsplash.com/photo-{img_id}?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"

articles = []
try:
    with open(csv_file, 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for idx, row in enumerate(reader):
            if row.get('Trang thai') == 'đã đăng draft' or row.get('cần duyệt') == 'đã duyệt' or row.get('STT'): 
                title = row.get('SEO Title', '')
                slug = row.get('Slug', '')
                desc = row.get('Meta Description', '')
                content = row.get('Noi dung HTML', '')
                category = row.get('Category', 'Tin Tức')
                date = row.get('Tao luc', '2026-05-30')
                if not date:
                    date = '2026-05-30'
                
                if not title or not slug:
                    continue

                # Thumbnail image (unique per article)
                thumb_url = get_image_url(slug, 0)
                
                # Count H2 tags in content to determine how many images to inject
                h2_matches = list(re.finditer(r'</h2>', content))
                num_h2 = len(h2_matches)
                
                # Determine 3-5 images based on content length
                content_len = len(content)
                if content_len > 5000:
                    num_images = 5
                elif content_len > 3000:
                    num_images = 4
                else:
                    num_images = 3
                
                # Only inject if no existing images
                if '<img' not in content:
                    # Inject images after different H2 tags
                    injection_count = 0
                    offset = 0  # Track offset due to inserted text
                    
                    for i, match in enumerate(h2_matches):
                        if injection_count >= num_images:
                            break
                        
                        # Get unique image for this position (different from thumbnail)
                        img_url = get_image_url(slug, injection_count + 1)
                        
                        # Alt text based on surrounding context
                        alt_text = f"{title} - Hình minh họa {injection_count + 1}"
                        
                        img_tag = f'\n<img src="{img_url}" alt="{alt_text}" />\n'
                        
                        insert_pos = match.end() + offset
                        content = content[:insert_pos] + img_tag + content[insert_pos:]
                        offset += len(img_tag)
                        injection_count += 1
                    
                    # If we still need more images and have paragraphs to inject after
                    while injection_count < num_images:
                        img_url = get_image_url(slug, injection_count + 1)
                        alt_text = f"{title} - Hình minh họa {injection_count + 1}"
                        img_tag = f'\n<img src="{img_url}" alt="{alt_text}" />\n'
                        
                        # Find nth </p> tag to inject after (spread images evenly)
                        p_matches = list(re.finditer(r'</p>', content))
                        if p_matches:
                            # Pick a position roughly evenly spaced
                            target_idx = min(
                                (injection_count * len(p_matches)) // num_images,
                                len(p_matches) - 1
                            )
                            insert_pos = p_matches[target_idx].end()
                            content = content[:insert_pos] + img_tag + content[insert_pos:]
                        else:
                            content += img_tag
                        
                        injection_count += 1

                articles.append({
                    'title': title,
                    'slug': slug,
                    'desc': desc,
                    'content': content,
                    'category': category,
                    'date': date.split(' ')[0],
                    'img': thumb_url
                })
                    
        # Limit to 30 articles
        articles = articles[:30]
        
    with open(json_file, 'w', encoding='utf-8') as jf:
        json.dump(articles, jf, ensure_ascii=False, indent=2)
        
    print(f"Successfully processed {len(articles)} articles and saved to {json_file}")
    # Show image count per article
    for a in articles[:5]:
        img_count = a['content'].count('<img')
        print(f"  - {a['slug'][:50]}: {img_count} images")
except Exception as e:
    print(f"Error parsing CSV: {e}")
    import traceback
    traceback.print_exc()
