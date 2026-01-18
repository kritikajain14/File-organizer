const fs = require("fs");
const path = require("path");

// File categories and extensions
const FILE_TYPES = {
  Images: [".jpg", ".jpeg", ".png", ".gif"],
  Documents: [".pdf", ".docx", ".txt", ".pptx", ".xlsx"],
  Videos: [".mp4", ".mkv", ".avi"],
  Music: [".mp3", ".wav"],
  Archives: [".zip", ".rar"]
};

function organizeFiles(folderPath) {
  // Check if folder exists
  if (!fs.existsSync(folderPath)) {
    console.log("Error: Folder does not exist.");
    return;
  }

  // Read all items in the folder
  const files = fs.readdirSync(folderPath);

  files.forEach((file) => {
    const filePath = path.join(folderPath, file);

    // Skip directories
    if (fs.statSync(filePath).isDirectory()) return;

    const extension = path.extname(file).toLowerCase();
    let moved = false;

    // Find matching category
    for (const category in FILE_TYPES) {
      if (FILE_TYPES[category].includes(extension)) {
        const targetFolder = path.join(folderPath, category);

        // Create folder if not exists
        if (!fs.existsSync(targetFolder)) {
          fs.mkdirSync(targetFolder);
        }

        // Move file
        fs.renameSync(filePath, path.join(targetFolder, file));
        moved = true;
        break;
      }
    }

    // Move unknown files to Others
    if (!moved) {
      const otherFolder = path.join(folderPath, "Others");

      if (!fs.existsSync(otherFolder)) {
        fs.mkdirSync(otherFolder);
      }

      fs.renameSync(filePath, path.join(otherFolder, file));
    }
  });

  console.log("Files organized successfully!");
}

// Entry point
const folderPath = process.argv[2];

if (!folderPath) {
  console.log("Usage: node fileOrganizer.js <folder_path>");
} else {
  organizeFiles(folderPath);
}
