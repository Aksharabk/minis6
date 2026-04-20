import fitz
import os
import PIL.Image

pdf_path = "/Users/aksharadeeps/Downloads/Untitled document (2).pdf"
turnitin_path = "/tmp/turnitin.pdf"
out_path = "/Users/aksharadeeps/Downloads/Final_Report_Perfect.pdf"

doc = fitz.open(pdf_path)

sections = [
    ("4.1  User  Authentication", "/Users/aksharadeeps/myapp/screenshot-gen/1_Login_Screen.png", "Figure 4.1 Login Screen Wireframe"),
    ("4.2  Subject  Selection", "/Users/aksharadeeps/myapp/screenshot-gen/4_Subject_Input.png", "Figure 4.2 Subject Selection Screen"),
    ("4.3  Timer  and  Flip", "/Users/aksharadeeps/myapp/screenshot-gen/6_Quiz_Question.png", "Figure 4.3 Flashcard Interface with 15-Second Timer"),
    ("4.4  AI  Feedback", "/Users/aksharadeeps/myapp/screenshot-gen/8_Results_Screen.png", "Figure 4.5 AI Post-Quiz Feedback Screen"),
    ("4.5  Scoreboard", "/Users/aksharadeeps/myapp/screenshot-gen/9_Leaderboard.png", "Figure 4.6 Scoreboard and Leaderboard UI"),
]

extra_image = {
    "section": "4.3  Timer  and  Flip",
    "img_path": "/Users/aksharadeeps/myapp/screenshot-gen/7_Quiz_Answer.png",
    "caption": "Figure 4.4 Card Flip Animation Screenshot"
}

# We must insert pages in reverse or store offsets to avoid messing up page numbers as we iterate
insertions = []

for pno in range(doc.page_count):
    page = doc[pno]
    if page.number < 15:
        continue
        
    for header, img_path, caption in sections:
        rl = page.search_for(header)
        if not rl:
            rl = page.search_for(header.replace("  ", " "))
            
        if rl:
            insertions.append((pno, header, img_path, caption))

# Sort assertions descending so inserting pages doesn't shift remaining targets
insertions.sort(key=lambda x: x[0], reverse=True)

inserted_extras = set()

for pno, header, img_path, caption in insertions:
    # Insert a new blank page after 'pno'
    # Wait, the header is on pno. Insert after pno is pno+1
    new_pno = pno + 1
    doc.insert_page(new_pno, width=595, height=842) # standard A4 portrait approx
    
    new_page = doc[new_pno]
    page_w = new_page.rect.width
    
    if os.path.exists(img_path):
        img = PIL.Image.open(img_path)
        w, h = img.size
        aspect = h / w
        
        draw_w = 400 # large and fully visible
        draw_h = draw_w * aspect
        
        if draw_h > 650:
            draw_h = 650
            draw_w = draw_h / aspect
            
        x0 = (page_w - draw_w) / 2
        caption_y = 60
        new_page.insert_text((x0, caption_y), caption, fontsize=12, fontname="hebo", color=(0,0,0))
        
        y0 = caption_y + 20
        y1 = y0 + draw_h
        x1 = x0 + draw_w
        new_page.insert_image(fitz.Rect(x0, y0, x1, y1), filename=img_path)
        print(f"Inserted {caption} on new page {new_pno+1}")
        
    # Check if we need the extra image
    if header == "4.3  Timer  and  Flip" and header not in inserted_extras:
        ex_img = extra_image["img_path"]
        ex_cap = extra_image["caption"]
        inserted_extras.add(header)
        
        # Insert another new page below for the extra image
        ex_pno = new_pno + 1
        doc.insert_page(ex_pno, width=595, height=842)
        ex_page = doc[ex_pno]
        ex_page_w = ex_page.rect.width
        
        if os.path.exists(ex_img):
            img2 = PIL.Image.open(ex_img)
            aspect2 = img2.size[1] / img2.size[0]
            dw2 = 400
            dh2 = dw2 * aspect2
            if dh2 > 650:
                dh2 = 650
                dw2 = dh2 / aspect2
            
            ex_x0 = (ex_page_w - dw2) / 2
            ex_cy = 60
            ex_page.insert_text((ex_x0, ex_cy), ex_cap, fontsize=12, fontname="hebo", color=(0,0,0))
            ey0 = ex_cy + 20
            ey1 = ey0 + dh2
            ex_x1 = ex_x0 + dw2
            ex_page.insert_image(fitz.Rect(ex_x0, ey0, ex_x1, ey1), filename=ex_img)
            print(f"Inserted extra {ex_cap} on new page {ex_pno+1}")

# Finally, append the Turnitin report at the end!
if os.path.exists(turnitin_path):
    turnitin_doc = fitz.open(turnitin_path)
    doc.insert_pdf(turnitin_doc)
    print("Turnitin Originality Report appended successfully")

doc.save(out_path)
print(f"Saved {out_path}")
