import os
from pdf2docx import Converter
from docx import Document
from docx.shared import Inches

pdf_path = "/Users/aksharadeeps/Downloads/Untitled document (2).pdf"
docx_path = "/tmp/converted.docx"
out_path = "/Users/aksharadeeps/Downloads/Final_Embedded_Report.docx"

print("Converting PDF to DOCX...")
cv = Converter(pdf_path)
cv.convert(docx_path, start=0, end=None)
cv.close()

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
    text = para.text.strip().replace("  ", " ")
    
    # Check for section headers
    if "4.1 User Authentication" in text and "4.1" not in inserted:
        run = para.add_run()
        run.add_picture(images["4.1"][0], width=Inches(5))
        para.insert_paragraph_before(images["4.1"][1])
        inserted.add("4.1")
        print("Inserted 4.1")
        
    elif "4.2 Subject Selection" in text and "4.2" not in inserted:
        run = para.add_run()
        run.add_picture(images["4.2"][0], width=Inches(5))
        para.insert_paragraph_before(images["4.2"][1])
        inserted.add("4.2")
        print("Inserted 4.2")
        
    elif "4.3 Timer and Flip" in text and "4.3" not in inserted:
        run = para.add_run()
        run.add_picture(images["4.3"][0], width=Inches(5))
        para.insert_paragraph_before(images["4.3"][1])
        run.add_picture(images["4.4"][0], width=Inches(5))
        para.insert_paragraph_before(images["4.4"][1])
        inserted.add("4.3")
        inserted.add("4.4")
        print("Inserted 4.3 and 4.4")
        
    elif "4.4 AI Feedback" in text and "4.5" not in inserted:
        run = para.add_run()
        run.add_picture(images["4.5"][0], width=Inches(5))
        para.insert_paragraph_before(images["4.5"][1])
        inserted.add("4.5")
        print("Inserted 4.5")
        
    elif "4.5 Scoreboard" in text and "4.6" not in inserted:
        run = para.add_run()
        run.add_picture(images["4.6"][0], width=Inches(5))
        para.insert_paragraph_before(images["4.6"][1])
        inserted.add("4.6")
        print("Inserted 4.6")

# Delete images at the very end of the document (Appendices or beyond)
# Actually, since python-docx reads the document, we can just find where "APPENDICES" or the last text is, 
# but python-docx cannot easily delete paragraphs safely without breaking XML.
# It is better left as is; we'll instruct the user.

doc.save(out_path)
print(f"Saved {out_path}")
