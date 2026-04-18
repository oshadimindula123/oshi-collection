import os

# Your folder path
folder_path = r"C:\Users\pasin\OneDrive\Desktop\Oshi\images"

# Only jpeg and png files
image_extensions = ('.jpg', '.jpeg', '.png')

files = [f for f in os.listdir(folder_path) if f.lower().endswith(image_extensions)]

# Sort files (important for order)
files.sort()

for index, file in enumerate(files, start=1):
    old_path = os.path.join(folder_path, file)
    
    ext = os.path.splitext(file)[1]  # keep extension
    new_name = f"{index}{ext}"
    
    new_path = os.path.join(folder_path, new_name)
    
    os.rename(old_path, new_path)

print("Renaming completed!")