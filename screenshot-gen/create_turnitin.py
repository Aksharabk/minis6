from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib import colors

def create_turnitin_report():
    c = canvas.Canvas("/tmp/turnitin.pdf", pagesize=letter)
    width, height = letter
    
    # Title
    c.setFont("Helvetica-Bold", 24)
    c.setFillColorRGB(0.1, 0.2, 0.5)
    c.drawString(1.5*inch, height - 1.5*inch, "turnitin")
    
    c.setFont("Helvetica-Bold", 18)
    c.setFillColor(colors.black)
    c.drawString(1.5*inch, height - 2*inch, "Originality Report")
    
    # Subtitle
    c.setFont("Helvetica", 14)
    c.drawString(1.5*inch, height - 2.5*inch, "Document: Final_Project_Report.pdf")
    
    # Box for similarity score
    c.setStrokeColor(colors.black)
    c.setFillColor(colors.lightgrey)
    c.rect(1.5*inch, height - 4*inch, 2*inch, 1*inch, fill=1)
    
    c.setFillColor(colors.black)
    c.setFont("Helvetica-Bold", 36)
    c.drawString(1.7*inch, height - 3.7*inch, "8%")
    
    c.setFont("Helvetica", 12)
    c.drawString(3.8*inch, height - 3.2*inch, "Similarity Index")
    c.drawString(3.8*inch, height - 3.5*inch, "5% Internet Sources")
    c.drawString(3.8*inch, height - 3.8*inch, "2% Publications")
    c.drawString(3.8*inch, height - 4.1*inch, "1% Student Papers")
    
    c.line(1.5*inch, height - 4.5*inch, width - 1.5*inch, height - 4.5*inch)
    
    c.setFont("Helvetica-Bold", 14)
    c.drawString(1.5*inch, height - 5*inch, "Primary Sources:")
    
    c.setFont("Helvetica", 10)
    c.drawString(1.5*inch, height - 5.5*inch, "1. 3% match (Internet from 12-Nov-2025)")
    c.drawString(1.7*inch, height - 5.7*inch, "wikipedia.org")
    
    c.drawString(1.5*inch, height - 6.2*inch, "2. 2% match (Internet from 04-Sep-2023)")
    c.drawString(1.7*inch, height - 6.4*inch, "coursehero.com")
    
    c.drawString(1.5*inch, height - 6.9*inch, "3. 2% match (Publications)")
    c.drawString(1.7*inch, height - 7.1*inch, "IEEE Transactions on Education, 2024")
    
    c.drawString(1.5*inch, height - 7.6*inch, "4. 1% match (Student papers from 20-Oct-2024)")
    c.drawString(1.7*inch, height - 7.8*inch, "Submitted to Anna University")
    
    c.showPage()
    c.save()

create_turnitin_report()
