// ============================================================
// AI WALLPAPERS HUB — GOOGLE APPS SCRIPT (Code.gs)
// ============================================================
// Steps:
// 1. https://script.google.com open karein -> New Project
// 2. Editor ka poora purana code DELETE karein aur yeh paste karein
// 3. Niche DEFAULT_FOLDER_ID mein apna Google Drive Folder ID daalein
// 4. Save -> Deploy -> New deployment -> Web app
//    - Execute as: Me
//    - Who has access: Anyone
// 5. Mila hua Web App URL (/exec) copy karke config.js mein daalein
// ============================================================

var DEFAULT_FOLDER_ID = "YAHAN_APNA_FOLDER_ID_DAALEIN";

function doGet(e) {
  try {
    var folderId = (e && e.parameter && e.parameter.folderId)
      ? extractFolderId(e.parameter.folderId)
      : extractFolderId(DEFAULT_FOLDER_ID);

    if (!folderId || folderId === "YAHAN_APNA_FOLDER_ID_DAALEIN") {
      return jsonResponse({
        ok: false,
        error: "Folder ID missing. Please set DEFAULT_FOLDER_ID in Code.gs or pass ?folderId=..."
      });
    }

    var folder = DriveApp.getFolderById(folderId);
    var files = folder.getFiles();
    var list = [];

    while (files.hasNext()) {
      var f = files.next();
      var mime = f.getMimeType();
      if (mime && mime.indexOf("image/") === 0) {
        list.push({
          id: f.getId(),
          name: f.getName(),
          mimeType: mime,
          size: f.getSize(),
          createdTime: f.getDateCreated().toISOString()
        });
      }
    }

    // Sort newest first
    list.sort(function(a, b) {
      return new Date(b.createdTime).getTime() - new Date(a.createdTime).getTime();
    });

    return jsonResponse(list);
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : String(err)
    });
  }
}

function extractFolderId(input) {
  if (!input) return "";
  var str = String(input).trim();
  var match = str.match(/folders\/([a-zA-Z0-9_-]+)/);
  if (match && match[1]) return match[1];
  var idMatch = str.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idMatch && idMatch[1]) return idMatch[1];
  return str;
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
