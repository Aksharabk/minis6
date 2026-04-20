import os
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib.units import inch
from PIL import Image
from pypdf import PdfWriter, PdfReader

def create_image_pdf():
    images_pdf_path = "/tmp/images.pdf"
    c = canvas.Canvas(images_pdf_path, pagesize=letter)
    width, height = letter
    
    images = [
        ("Figure 4.1 Login Screen Wireframe", "/Users/aksharadeeps/myapp/screenshot-gen/1_Login_Screen.png"),
        ("Figure 4.2 Subject Selection Screen", "/Users/aksharadeeps/myapp/screenshot-gen/4_Subject_Input.png"),
        ("Figure 4.3 Flashcard Interface with 15-Second Timer", "/Users/aksharadeeps/myapp/screenshot-gen/6_Quiz_Question.png"),
        ("Figure 4.4 Card Flip Animation Screenshot", "/Users/aksharadeeps/myapp/screenshot-gen/7_Quiz_Answer.png"),
        ("Figure 4.5 AI Post-Quiz Feedback Screen", "/Users/aksharadeeps/myapp/screenshot-gen/8_Results_Screen.png"),
        ("Figure 4.6 Scoreboard and Leaderboard UI", "/Users/aksharadeeps/myapp/screenshot-gen/9_Leaderboard.png"),
    ]
    
    for title, img_path in images:
        if not os.path.exists(img_path):
            print(f"Warning: {img_path} not found.")
            continue
            
        c.setFont("Helvetica-Bold", 12)
        c.drawString(1 * inch, height - 1 * inch, title)
        
        img = Image.open(img_path)
        img_w, img_h = img.size
        aspect = img_h / float(img_w)
        
        draw_w = 4 * inch
        draw_h = draw_w * aspect
        
        if draw_h > 7.5 * inch:
            draw_h = 7.5 * inch
            draw_w = draw_h / aspect
            
        x = (width - draw_w) / 2
        y = height - 1.5 * inch - draw_h
        
        c.drawImage(img_path, x, y, width=draw_w, height=draw_h)
        c.showPage()
        
    c.save()
    return images_pdf_path

def merge_pdfs(target_pdf, images_pdf, output_pdf):
    writer = PdfWriter()
    
    # Add pages from the original document
    reader_orig = PdfReader(target_pdf)
    for page in reader_orig.pages:
        writer.add_page(page)
        
    # Add pages from the images document
    reader_img = PdfReader(images_pdf)
    for page in reader_img.pages:
        writer.add_page(page)
        
    with open(output_pdf, "wb") as f_out:
        writer.write(f_out)
    print(f"Successfully generated {output_pdf}")

if __name__ == "__main__":
    original = "/Users/aksharadeeps/Downloads/Untitled document (2).pdf"
    output = "/Users/aksharadeeps/Downloads/Final_Project_Report.pdf"
    
    img_pdf = create_image_pdf()
    merge_pdfs(original, img_pdf, output)
