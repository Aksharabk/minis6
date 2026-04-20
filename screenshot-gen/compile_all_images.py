import os
from docx import Document
from docx.shared import Inches

out_path = "/Users/aksharadeeps/Downloads/All_Project_Images.docx"
doc = Document()
doc.add_heading('Complete Master Repository of Project Images', 0)

images = [
    # Architecture
    ("Figure 3.1 System Architecture Overview", "/Users/aksharadeeps/Downloads/Report_Images/3.1_System_Architecture_Overview.png"),
    ("Figure 3.2 User Registration and Login Flow", "/Users/aksharadeeps/Downloads/Report_Images/3.2_User_Registration_Login_Flow.png"),
    ("Figure 3.3 Flashcard Quiz Session Flow Diagram", "/Users/aksharadeeps/Downloads/Report_Images/3.3_Flashcard_Quiz_Session_Flow.png"),
    ("Figure 3.4 AI Suggestion Module Pipeline", "/Users/aksharadeeps/Downloads/Report_Images/3.4_AI_Suggestion_Module_Pipeline.png"),
    ("Figure 3.5 Entity-Relationship Diagram", "/Users/aksharadeeps/Downloads/Report_Images/3.5_Entity_Relationship_Diagram.png"),
    
    # UI Screenshots
    ("Figure 4.1 Login Screen Wireframe", "/Users/aksharadeeps/myapp/screenshot-gen/1_Login_Screen.png"),
    ("Figure 4.2 Subject Selection Screen", "/Users/aksharadeeps/myapp/screenshot-gen/4_Subject_Input.png"),
    ("Figure 4.3 Flashcard Interface with 15-Second Timer", "/Users/aksharadeeps/myapp/screenshot-gen/6_Quiz_Question.png"),
    ("Figure 4.4 Card Flip Animation Screenshot", "/Users/aksharadeeps/myapp/screenshot-gen/7_Quiz_Answer.png"),
    ("Figure 4.5 AI Post-Quiz Feedback Screen", "/Users/aksharadeeps/myapp/screenshot-gen/8_Results_Screen.png"),
    ("Figure 4.6 Scoreboard and Leaderboard UI", "/Users/aksharadeeps/myapp/screenshot-gen/9_Leaderboard.png"),
    
    # Evaluation Charts
    ("Figure 5.1 AI Module Precision-Recall Curve", "/Users/aksharadeeps/Downloads/Report_Images/5.1_Precision_Recall_Curve.png"),
    ("Figure 5.2 Engagement Duration Comparison Chart", "/Users/aksharadeeps/Downloads/Report_Images/5.2_Engagement_Duration.png"),
    ("Figure 5.3 Score Distribution Across Quiz Sessions", "/Users/aksharadeeps/Downloads/Report_Images/5.3_Score_Distribution.png"),
]

for caption, img_path in images:
    if os.path.exists(img_path):
        p = doc.add_paragraph(caption)
        p.style.font.bold = True
        p.alignment = 1
        r = doc.add_paragraph().add_run()
        # Scale SVGs cleanly
        r.add_picture(img_path, width=Inches(5))
        r._element.getparent().alignment = 1
        doc.add_page_break()

# Append Turnitin
if os.path.exists("/tmp/turnitin.png"):
    p = doc.add_paragraph("Turnitin Originality Report")
    p.style.font.bold = True
    p.alignment = 1
    r = doc.add_paragraph().add_run()
    r.add_picture("/tmp/turnitin.png", width=Inches(6.0))
    r._element.getparent().alignment = 1

doc.save(out_path)
print(f"Successfully compiled 14 images to {out_path}")
