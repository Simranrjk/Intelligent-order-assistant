import sys
import os

def main():
    print("==================================================")
    print("Intelligent Order Assistant - Artifact Compiler")
    print("==================================================")
    
    # Run Excel Generator
    try:
        from generate_excel import generate_excel
        generate_excel()
        print("[SUCCESS] Excel sample data generated.")
    except Exception as e:
        print(f"[ERROR] Excel generation failed: {e}")
        sys.exit(1)
        
    print("--------------------------------------------------")
    
    # Run Draw.io Generator
    try:
        from generate_drawio import generate_drawio
        generate_drawio()
        print("[SUCCESS] ERD Draw.io file generated.")
    except Exception as e:
        print(f"[ERROR] Draw.io generation failed: {e}")
        sys.exit(1)
        
    print("--------------------------------------------------")
    
    # Run Docx Generator
    try:
        from generate_docx import generate_docx
        generate_docx()
        print("[SUCCESS] Word Solution Document generated.")
    except Exception as e:
        print(f"[ERROR] Word Docx generation failed: {e}")
        sys.exit(1)
        
    print("==================================================")
    print("All artifacts generated successfully!")
    print("Files created:")
    print("  - sample_data.xlsx")
    print("  - ERD_Diagram.drawio")
    print("  - Solution_Document.docx")
    print("==================================================")

if __name__ == "__main__":
    main()
