
import os

files_to_delete = [
    "social.css", 
    "social_section.html", 
    "auth_modal.html", 
    "social_logic.js", 
    "update_index.py", 
    "fix_js.py", 
    "append_js.py"
]

for file in files_to_delete:
    try:
        if os.path.exists(file):
            os.remove(file)
            print(f"Deleted {file}")
        else:
            print(f"{file} not found")
    except Exception as e:
        print(f"Error deleting {file}: {e}")
