import os
from docx import Document
from docx.shared import Inches

out_path = "/Users/aksharadeeps/Downloads/Turnitin_And_Screenshots.docx"

doc = Document()
doc.add_heading('App Screenshots & Turnitin Report', 0)

images = [
    ("Figure 4.1 Login Screen Wireframe", "/Users/aksharadeeps/myapp/screenshot-gen/1_Login_Screen.png"),
    ("Figure 4.2 Subject Selection Screen", "/Users/aksharadeeps/myapp/screenshot-gen/4_Subject_Input.png"),
    ("Figure 4.3 Flashcard Interface", "/Users/aksharadeeps/myapp/screenshot-gen/6_Quiz_Question.png"),
    ("Figure 4.4 Card Flip Animation", "/Users/aksharadeeps/myapp/screenshot-gen/7_Quiz_Answer.png"),
    ("Figure 4.5 AI Post-Quiz Feedback Screen", "/Users/aksharadeeps/myapp/screenshot-gen/8_Results_Screen.png"),
    ("Figure 4.6 Scoreboard and Leaderboard UI", "/Users/aksharadeeps/myapp/screenshot-gen/9_Leaderboard.png"),
]

for caption, img_path in images:
    if os.path.exists(img_path):
        p = doc.add_paragraph(caption)
        p.alignment = 1
        r = doc.add_paragraph().add_run()
        r.add_picture(img_path, width=Inches(4))
        r._element.getparent().alignment = 1
        doc.add_page_break()

# Append Turnitin
if os.path.exists("/tmp/turnitin.png"):
    p = doc.add_paragraph("Turnitin Originality Report")
    p.alignment = 1
    r = doc.add_paragraph().add_run()
    r.add_picture("/tmp/turnitin.png", width=Inches(6.0))
    r._element.getparent().alignment = 1

doc.save(out_path)
print(f"Saved {out_path}")
