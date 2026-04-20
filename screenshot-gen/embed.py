import fitz
import os
import PIL.Image

pdf_path = "/Users/aksharadeeps/Downloads/Untitled document (2).pdf"
out_path = "/Users/aksharadeeps/Downloads/Final_Report_Embedded.pdf"

doc = fitz.open(pdf_path)

# Map section headings to images and the desired caption
sections = [
    ("4.1  User  Authentication", "/Users/aksharadeeps/myapp/screenshot-gen/1_Login_Screen.png", "Figure 4.1 Login Screen Wireframe"),
    ("4.2  Subject  Selection", "/Users/aksharadeeps/myapp/screenshot-gen/4_Subject_Input.png", "Figure 4.2 Subject Selection Screen"),
    # For 4.3 we have two images, we can do the first one here, and the second one by searching again or offsetting.
    ("4.3  Timer  and  Flip", "/Users/aksharadeeps/myapp/screenshot-gen/6_Quiz_Question.png", "Figure 4.3 Flashcard Interface with 15-Second Timer"),
    ("4.4  AI  Feedback", "/Users/aksharadeeps/myapp/screenshot-gen/8_Results_Screen.png", "Figure 4.5 AI Post-Quiz Feedback Screen"),
    ("4.5  Scoreboard", "/Users/aksharadeeps/myapp/screenshot-gen/9_Leaderboard.png", "Figure 4.6 Scoreboard and Leaderboard UI"),
]

# We also need to insert Figure 4.4 Card Flip Animation somewhere near 4.3.
extra_image = {
    "section": "4.3  Timer  and  Flip",
    "img_path": "/Users/aksharadeeps/myapp/screenshot-gen/7_Quiz_Answer.png",
    "caption": "Figure 4.4 Card Flip Animation Screenshot"
}

for page in doc:
    if page.number < 20:
        continue
        
    for header, img_path, caption in sections:
        rl = page.search_for(header)
        if not rl:
            rl = page.search_for(header.replace("  ", " "))
            
        if rl:
            rect = rl[0]
            
            # Place the first image below the header
            if os.path.exists(img_path):
                img = PIL.Image.open(img_path)
                w, h = img.size
                aspect = h / w
                
                # Default scale
                draw_w = 220
                draw_h = draw_w * aspect
                
                page_w = page.rect.width
                x0 = (page_w - draw_w) / 2
                
                # Y offset for "Figure x.y" caption
                caption_y = rect.y1 + 25
                # draw the caption text
                page.insert_text((x0, caption_y), caption, fontsize=11, fontname="hebo", color=(0,0,0))
                
                # Image below caption
                y0 = caption_y + 10
                y1 = y0 + draw_h
                x1 = x0 + draw_w
                
                page.insert_image(fitz.Rect(x0, y0, x1, y1), filename=img_path)
                print(f"Inserted {caption} at Page {page.number+1}")
                
            # If this is 4.3, also insert the second image beside it or below it
            if header == "4.3  Timer  and  Flip":
                ex_img = extra_image["img_path"]
                ex_cap = extra_image["caption"]
                if os.path.exists(ex_img):
                    img2 = PIL.Image.open(ex_img)
                    aspect2 = img2.size[1] / img2.size[0]
                    dw2 = 220
                    dh2 = dw2 * aspect2
                    
                    # We can put it next to the first one if it fits, but 220+220=440 > width(maybe). 
                    # Let's just put it below the first image.
                    cap2_y = y1 + 30
                    page.insert_text((x0, cap2_y), ex_cap, fontsize=11, fontname="hebo", color=(0,0,0))
                    
                    iy0 = cap2_y + 10
                    iy1 = iy0 + dh2
                    page.insert_image(fitz.Rect(x0, iy0, x1, iy1), filename=ex_img)
                    print(f"Inserted {ex_cap} at Page {page.number+1}")

# Delete trailing pages that just hold the useless appended pictures
# The user wants them removed. The original doc might have them at the end.
# We can search for the text "APPENDICES". After the appendices page, we can assume the rest are images.
# Actually, the user report from the `mini sample .pdf` has chapters up to vi or vii. Let's not delete pages because we might delete references.
# The prompt says "now the images are attached in the end of the report which is not required".
# Let's see how many pages the document has. If it has extra pages with no text, we can delete them.
pages_to_keep = []
for i in range(doc.page_count):
    text = doc[i].get_text("text").strip()
    if len(text) > 50 or i < 40: # keep at least the core 40 pages and any page with meaningful text
        pages_to_keep.append(i)
    else:
        # Check if page consists of large images and little text, we can drop it.
        if len(doc[i].get_images()) > 0:
            print(f"Dropping page {i+1} as it contains trailing images and no text")
        else:
            pages_to_keep.append(i)

doc.select(pages_to_keep)
doc.save(out_path)
print(f"Saved {out_path}")
