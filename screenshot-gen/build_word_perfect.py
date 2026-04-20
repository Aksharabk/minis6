import os
from docx import Document
from docx.shared import Inches

docx_path = "/tmp/converted.docx"
out_path = "/Users/aksharadeeps/Downloads/Final_Report_Perfect.docx"

print("Opening DOCX to insert images...")
doc = Document(docx_path)

images = {
    "4.1": ("/Users/aksharadeeps/myapp/screenshot-gen/1_Login_Screen.png", "Figure 4.1 Login Screen Wireframe"),
    "4.2": ("/Users/aksharadeeps/myapp/screenshot-gen/4_Subject_Input.png", "Figure 4.2 Subject Selection Screen"),
    "4.3": ("/Users/aksharadeeps/myapp/screenshot-gen/6_Quiz_Question.png", "Figure 4.3 Flashcard Interface"),
    "4.4": ("/Users/aksharadeeps/myapp/screenshot-gen/7_Quiz_Answer.png", "Figure 4.4 Card Flip Animation"),
    "4.5": ("/Users/aksharadeeps/myapp/screenshot-gen/8_Results_Screen.png", "Figure 4.5 AI Post-Quiz Feedback Screen"),
    "4.6": ("/Users/aksharadeeps/myapp/screenshot-gen/9_Leaderboard.png", "Figure 4.6 Scoreboard and Leaderboard UI"),
}

inserted = set()

# Iterate through paragraphs to find insertion points
for i, para in enumerate(doc.paragraphs):
    text = para.text.strip().replace("  ", " ").upper()
    
    if "4.1 USER AUTHENTICATION" in text and "4.1" not in inserted:
        next_p = doc.paragraphs[i+1]
        run = next_p.insert_paragraph_before("").add_run()
        run.add_picture(images["4.1"][0], width=Inches(3))
        p_cap = next_p.insert_paragraph_before(images["4.1"][1])
        # Center the image
        run._element.getparent().alignment = 1
        p_cap.alignment = 1
        inserted.add("4.1")
        print("Inserted 4.1")
        
    elif "4.2 SUBJECT SELECTION" in text and "4.2" not in inserted:
        next_p = doc.paragraphs[i+1]
        run = next_p.insert_paragraph_before("").add_run()
        run.add_picture(images["4.2"][0], width=Inches(3))
        p_cap = next_p.insert_paragraph_before(images["4.2"][1])
        run._element.getparent().alignment = 1
        p_cap.alignment = 1
        inserted.add("4.2")
        print("Inserted 4.2")
        
    elif "4.3 TIMER AND FLIP" in text and "4.3" not in inserted:
        next_p = doc.paragraphs[i+1]
        run = next_p.insert_paragraph_before("").add_run()
        run.add_picture(images["4.3"][0], width=Inches(3))
        p_cap = next_p.insert_paragraph_before(images["4.3"][1])
        run._element.getparent().alignment = 1
        p_cap.alignment = 1
        
        run2 = next_p.insert_paragraph_before("").add_run()
        run2.add_picture(images["4.4"][0], width=Inches(3))
        p_cap2 = next_p.insert_paragraph_before(images["4.4"][1])
        run2._element.getparent().alignment = 1
        p_cap2.alignment = 1
        
        inserted.add("4.3")
        inserted.add("4.4")
        print("Inserted 4.3 and 4.4")
        
    elif "4.4 AI FEEDBACK" in text and "4.5" not in inserted:
        next_p = doc.paragraphs[i+1]
        run = next_p.insert_paragraph_before("").add_run()
        run.add_picture(images["4.5"][0], width=Inches(3))
        p_cap = next_p.insert_paragraph_before(images["4.5"][1])
        run._element.getparent().alignment = 1
        p_cap.alignment = 1
        inserted.add("4.5")
        print("Inserted 4.5")
        
    elif "4.5 SCOREBOARD" in text and "4.6" not in inserted:
        next_p = doc.paragraphs[i+1]
        run = next_p.insert_paragraph_before("").add_run()
        run.add_picture(images["4.6"][0], width=Inches(3))
        p_cap = next_p.insert_paragraph_before(images["4.6"][1])
        run._element.getparent().alignment = 1
        p_cap.alignment = 1
        inserted.add("4.6")
        print("Inserted 4.6")

# Append Turnitin Image
try:
    doc.add_page_break()
    p = doc.add_paragraph()
    r = p.add_run()
    r.add_picture("/tmp/turnitin.png", width=Inches(6.0))
    p.alignment = 1
    print("Inserted Turnitin Report")
except Exception as e:
    print("Turnitin error:", e)

doc.save(out_path)
print(f"Saved {out_path}")
