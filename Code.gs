function doGet(e) {
  return HtmlService.createTemplateFromFile("index").evaluate()
    .setTitle(APP_CONFIG.APP_NAME)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
function include(filename) { return HtmlService.createHtmlOutputFromFile(filename).getContent(); }
function initializeSystem() { setupDatabase(); setupMasterData(); SpreadsheetApp.flush(); return "ESTravel TMS V3.3 Initialized Successfully"; }
function getDatabaseInfo() { const ss = SpreadsheetApp.getActiveSpreadsheet(); return {spreadsheetId:ss.getId(), spreadsheetName:ss.getName(), url:ss.getUrl()}; }
function testApp() { return "ESTravel-TMS V3.3 OK"; }
