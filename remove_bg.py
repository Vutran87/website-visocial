from PIL import Image

def remove_background(image_path, output_path):
    img = Image.open(image_path).convert("RGBA")
    data = img.getdata()
    
    new_data = []
    for item in data:
        # Check if the pixel is close to white or light blue (#eff6ff is 239, 246, 255)
        # We will make any very light pixel transparent
        # R, G, B, A
        r, g, b, a = item
        if r > 230 and g > 235 and b > 240:
            # Change to transparent
            new_data.append((255, 255, 255, 0))
        else:
            new_data.append(item)
            
    img.putdata(new_data)
    img.save(output_path, "PNG")
    print("Background removed and saved as PNG")

remove_background(r"d:\GOOGLE  Antigravity\Landing Visocial\Visocial_Dich_Vu\public\hero_img.png", r"d:\GOOGLE  Antigravity\Landing Visocial\Visocial_Dich_Vu\public\hero_img_nobg.png")
