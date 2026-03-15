# Google Apps Script for Quantara Lead Capture

Follow these steps to set up your Google Sheets integration:

1. Create a new Google Sheet.
2. Name the first sheet (tab) as `Leads`.
3. Add headers in the first row: `Timestamp`, `Name`, `Email`, `Phone`, `Profession`, `Experience`, `CourseInterest`, `PreferredTime`, `Type` (Student/Corporate).
4. Go to `Extensions` > `Apps Script`.
5. Replace the code in `Code.gs` with the following:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads');
    var data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      new Date(),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.profession || '',
      data.experience || '',
      data.courseInterest || '',
      data.preferredTime || '',
      data.type || 'Student'
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ 'result': 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ 'result': 'error', 'error': error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

6. Click `Deploy` > `New Deployment`.
7. Select type `Web App`.
8. Set `Execute as` to `Me`.
9. Set `Who has access` to `Anyone`.
10. Click `Deploy`.
11. Copy the `Web App URL`.
12. Add this URL to your `.env` file as `GOOGLE_SHEETS_WEBHOOK_URL`.
