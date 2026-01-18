# Command-Line File Organizer (Node.js)

## Problem Statement
Folders such as Downloads often become cluttered with different file types. Manually organizing them takes time. This command-line utility automatically sorts files into folders based on their extensions.

## How the Program Works
- Takes a folder path as input
- Reads all files in the folder
- Identifies file types using extensions
- Creates folders if they do not exist
- Moves files into appropriate folders

## How to Run the Program
1. Ensure Node.js is installed
2. Open terminal
3. Navigate to the project folder
4. Run the command:

```bash
node fileOrganizer.js <folder_path>

example : node fileOrganizer.js test_files 