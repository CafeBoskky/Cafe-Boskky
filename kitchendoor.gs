// Lets the GitHub kitchen screen talk to this script. The Kitchen PIN is still needed.
const earlierPost_ = doPost;
doPost = function (e) {
  let b = {};
  try { b = JSON.parse(e.postData.contents); } catch (err) {}
  if (!['list', 'status', 'redeem'].includes(b.action)) return earlierPost_(e);
  return ContentService.createTextOutput(JSON.stringify(api(b))).setMimeType(ContentService.MimeType.JSON);
};
