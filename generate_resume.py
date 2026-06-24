import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT, TA_JUSTIFY

def build_resume(filename):
    # Set margins to 0.4 inches (approx 30 pt) to make sure everything fits on one page
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=30,
        rightMargin=30,
        topMargin=30,
        bottomMargin=30
    )
    
    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=20,
        alignment=TA_CENTER,
        textColor=colors.HexColor('#111111')
    )
    
    contact_style = ParagraphStyle(
        'DocContact',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11,
        alignment=TA_CENTER,
        textColor=colors.HexColor('#444444')
    )
    
    section_heading = ParagraphStyle(
        'SectionHeading',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10.5,
        leading=12,
        textColor=colors.HexColor('#111111')
    )
    
    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=12,
        textColor=colors.HexColor('#333333')
    )
    
    bullet_style = ParagraphStyle(
        'BulletText',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11,
        textColor=colors.HexColor('#333333')
    )
    
    item_title_style = ParagraphStyle(
        'ItemTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=12,
        textColor=colors.HexColor('#222222')
    )
    
    item_subtitle_style = ParagraphStyle(
        'ItemSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=11,
        textColor=colors.HexColor('#444444')
    )
    
    date_style = ParagraphStyle(
        'DateStyle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=11,
        alignment=TA_RIGHT,
        textColor=colors.HexColor('#222222')
    )
    
    grade_style = ParagraphStyle(
        'GradeStyle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.5,
        leading=11,
        alignment=TA_RIGHT,
        textColor=colors.HexColor('#444444')
    )

    story = []
    
    # 1. Header
    story.append(Paragraph("NUTHAKKI CHAITRAN SAI", title_style))
    story.append(Spacer(1, 3))
    contact_text = (
        "Phone: 8639462003  &bull;  "
        "Email: <u><a href='mailto:nuthakkichaitrans@gmail.com'><font color='#1a5f7a'>nuthakkichaitrans@gmail.com</font></a></u>  &bull;  "
        "Hyderabad  &bull;  "
        "<u><a href='https://www.linkedin.com/in/nuthakki-chaitran-sai-315818296'><font color='#1a5f7a'>LinkedIn</font></a></u>  &bull;  "
        "<u><a href='https://github.com/NChaitransai'><font color='#1a5f7a'>GitHub</font></a></u>"
    )
    story.append(Paragraph(contact_text, contact_style))
    story.append(Spacer(1, 4))
    
    def add_section_divider(title):
        # Create a section title with a thin bottom border
        t = Table(
            [[Paragraph(title, section_heading)]],
            colWidths=[552],
            rowHeights=[14]
        )
        t.setStyle(TableStyle([
            ('LINEBELOW', (0,0), (-1,-1), 0.75, colors.HexColor('#222222')),
            ('BOTTOMPADDING', (0,0), (-1,-1), 1),
            ('TOPPADDING', (0,0), (-1,-1), 1),
            ('LEFTPADDING', (0,0), (-1,-1), 0),
            ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ]))
        story.append(t)
        story.append(Spacer(1, 4))

    # 2. Professional Summary
    add_section_divider("Professional Summary")
    summary_text = (
        "Aspiring AI/ML Engineer with hands-on experience in Generative AI, LLMs, and RAG-based applications. "
        "Skilled in Python, FastAPI, LangChain, and backend development. Passionate about building scalable "
        "AI-driven systems and automation solutions."
    )
    story.append(Paragraph(summary_text, body_style))
    story.append(Spacer(1, 5))
    
    # 3. Education
    add_section_divider("Education")
    
    edu_data = [
        ("Sreenidhi Institute of Science & Technology", "2022 &ndash; 2026", 
         "B.Tech &ndash; Artificial Intelligence & Machine Learning", "CGPA: 7.75/10"),
        ("New Vision Junior College", "2020 &ndash; 2022", 
         "Intermediate (MPC)", "795/1000"),
        ("New Vision School, Khammam", "2019 &ndash; 2020", 
         "SSC", "CGPA: 10/10")
    ]
    
    for inst, dates, degree, grade in edu_data:
        t_data = [
            [Paragraph(inst, item_title_style), Paragraph(dates, date_style)],
            [Paragraph(degree, item_subtitle_style), Paragraph(grade, grade_style)]
        ]
        t = Table(t_data, colWidths=[400, 152])
        t.setStyle(TableStyle([
            ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
            ('TOPPADDING', (0,0), (-1,-1), 0.5),
            ('LEFTPADDING', (0,0), (-1,-1), 0),
            ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ]))
        story.append(t)
        story.append(Spacer(1, 3))
    story.append(Spacer(1, 2))

    # 4. Skills
    add_section_divider("Skills")
    skills_data = [
        ("Languages:", "Python"),
        ("Web Technologies:", "HTML, CSS, React, Fast API, Flask"),
        ("AI/ML:", "Generative AI, RAG, LangChain, LLM Applications"),
        ("Databases:", "MongoDB, MySQL"),
        ("Tools:", "Docker, Kafka, REST APIs, VS Code, GitHub")
    ]
    
    t_skills_data = []
    for category, items in skills_data:
        t_skills_data.append([
            Paragraph(f"<b>{category}</b>", body_style),
            Paragraph(items, body_style)
        ])
    t_skills = Table(t_skills_data, colWidths=[120, 432])
    t_skills.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 1.5),
        ('TOPPADDING', (0,0), (-1,-1), 1.5),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(t_skills)
    story.append(Spacer(1, 5))

    # 5. Projects
    add_section_divider("Projects")
    
    projects = [
        {
            "title": "Predictive Security Framework for Anticipating and Preventing Major Cyber Threats",
            "tech": "Python, ML, FastAPI, MySQL",
            "date": "Dec 2025 &ndash; Apr 2026",
            "bullets": [
                "Developed an AI-driven framework to predict and mitigate cyber threats using machine learning techniques.",
                "Built scalable FastAPI backend services with real-time threat monitoring and risk analysis modules.",
                "Improved security intelligence using automated data processing and predictive analytics workflows."
            ]
        },
        {
            "title": "CartCrafters &ndash; AI Product Description Generator",
            "tech": "Python, Streamlit, BERT, Gemini",
            "date": "Jan 2025 &ndash; Apr 2025",
            "bullets": [
                "Built an AI-powered platform to generate SEO-optimized product descriptions.",
                "Integrated multiple LLMs for marketing-focused content generation.",
                "Designed a Streamlit interface for real-time AI-assisted content creation."
            ]
        },
        {
            "title": "Kafka Real-Time Inventory System",
            "tech": "Python, Kafka, Docker",
            "date": "Aug 2024 &ndash; Dec 2024",
            "bullets": [
                "Designed an event-driven system for real-time inventory monitoring.",
                "Implemented Kafka producers and consumers for event streaming.",
                "Containerized services using Docker for scalable deployment."
            ]
        }
    ]
    
    for proj in projects:
        title_text = f"<b>{proj['title']}</b> &nbsp;&nbsp;<font color='#555555' size='7.5'><i>({proj['tech']})</i></font>"
        t_data = [
            [Paragraph(title_text, item_title_style), Paragraph(proj['date'], date_style)]
        ]
        t = Table(t_data, colWidths=[430, 122])
        t.setStyle(TableStyle([
            ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
            ('TOPPADDING', (0,0), (-1,-1), 0.5),
            ('LEFTPADDING', (0,0), (-1,-1), 0),
            ('RIGHTPADDING', (0,0), (-1,-1), 0),
        ]))
        story.append(t)
        
        for bullet in proj['bullets']:
            bullet_text = f"&bull; &nbsp;{bullet}"
            story.append(Paragraph(bullet_text, bullet_style))
        story.append(Spacer(1, 3))
    story.append(Spacer(1, 2))

    # 6. Experience
    add_section_divider("Experience")
    
    exp = {
        "role": "FULL STACK PYTHON DEVELOPER INTERN",
        "company": "Gen AI Lakes",
        "date": "Jul 2025 &ndash; Feb 2026",
        "bullets": [
            "Contributed to AI automation systems using LLM-powered workflows.",
            "Developed REST APIs using FastAPI and integrated LangChain pipelines.",
            "Built scalable AI services connected with MySQL databases.",
            "Collaborated with teams to optimize backend performance and deployment."
        ]
    }
    
    title_text = f"<b>{exp['company']}</b> &ndash; <font size='8.5'><b>{exp['role']}</b></font>"
    t_data = [
        [Paragraph(title_text, item_title_style), Paragraph(exp['date'], date_style)]
    ]
    t = Table(t_data, colWidths=[430, 122])
    t.setStyle(TableStyle([
        ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
        ('TOPPADDING', (0,0), (-1,-1), 0.5),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(t)
    
    for bullet in exp['bullets']:
        bullet_text = f"&bull; &nbsp;{bullet}"
        story.append(Paragraph(bullet_text, bullet_style))
    story.append(Spacer(1, 5))

    # 7. Certifications
    add_section_divider("Certifications")
    certs = [
        "AI-ML Virtual Internship &ndash; NEAT, AICTE (2024)",
        "Data Engineering Internship &ndash; AWS Academy, AICTE (2024)",
        "Generative AI for Executives &ndash; IBM Coursera (2024)"
    ]
    
    for cert in certs:
        bullet_text = f"&bull; &nbsp;{cert}"
        story.append(Paragraph(bullet_text, bullet_style))
        
    doc.build(story)
    print(f"PDF successfully generated: {filename}")

if __name__ == '__main__':
    # Ensure public directory exists
    os.makedirs('public', exist_ok=True)
    build_resume('public/resume.pdf')
    build_resume('public/NUTHAKKICHAITRANSAI.pdf')
