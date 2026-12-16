const fs = require("fs").promises;

async function readMultipleFiles() {
  try {
    const [data1, data2] = await Promise.all([
      fs.readFile("file1.txt", "utf8"),
      fs.readFile("file2.txt", "utf8")
    ]);

    console.log("File 1:", data1);
    console.log("File 2:", data2);
  } catch (error) {
    console.error("Unable to read files:", error.message);
  }
}

readMultipleFiles();
