import sys

try:
    import fitz
    doc = fitz.open("report.pdf")
    for page in doc:
        print(page.get_text())
    sys.exit(0)
except ImportError:
    pass

try:
    import PyPDF2
    with open("report.pdf", "rb") as f:
        reader = PyPDF2.PdfReader(f)
        for page in reader.pages:
            print(page.extract_text())
    sys.exit(0)
except ImportError:
    pass

print("No PDF extraction libraries found. Please install PyPDF2 or PyMuPDF.")
sys.exit(1)
