var SHEET_ID = '1L9vz2Ey4hJQO_Dt6gHDocRzX4jXfPZyz_TQsTraqG4w';
var SHEET_NAME_KHACH = 'Khách Hàng';
var SHEET_NAME_DANH_GIA = 'Đánh Giá';
var GMAIL_NHAN_DON = 'landao899@gmail.com';
var HEADERS_KHACH = ['Ngày đặt','Họ tên','Số điện thoại','Điểm đón','Điểm trả','Ngày đi','Giờ đi','Ngày về','Số người','Loại xe','Ghi chú','Địa chỉ đón/trả','Nguồn','Trạng thái','Điểm thưởng','SĐT Giới thiệu','Tổng tiền','Gmail'];
var HEADERS_DANH_GIA = ['Ngày đánh giá','SĐT','Tên','Tuyến','Ngày đi','Loại xe','Số sao','Nội dung','Ảnh'];

function doPost(e) {
  try {
    var data = {};
    if (e && e.postData && e.postData.contents) {
      try { data = JSON.parse(e.postData.contents); }
      catch (err) { data = e.parameter || {}; }
    } else { data = (e && e.parameter) ? e.parameter : {}; }
    var ss = SpreadsheetApp.openById(SHEET_ID);
    var type = data.type || 'dat_ve';
    if (type === 'danh_gia') {
      var sheetDG = ss.getSheetByName(SHEET_NAME_DANH_GIA) || ss.insertSheet(SHEET_NAME_DANH_GIA);
      if (sheetDG.getLastRow() === 0) sheetDG.getRange(1, 1, 1, HEADERS_DANH_GIA.length).setValues([HEADERS_DANH_GIA]);
      sheetDG.appendRow([new Date(), data.sdt || '', data.hoTen || '', data.tuyen || '', data.ngayDi || '', data.loaiXe || '', data.soSao || 5, data.noiDung || '', data.anh || '']);
      return ContentService.createTextOutput(JSON.stringify({result:'success'})).setMimeType(ContentService.MimeType.JSON);
    }
    var sheet = ss.getSheetByName(SHEET_NAME_KHACH) || ss.getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.getRange(1, 1, 1, HEADERS_KHACH.length).setValues([HEADERS_KHACH]);
    var hoTen = data.hoTen || '', sdt = data.sdt || '', diemDon = data.diemDon || '', diemTra = data.diemTra || '';
    var ngayDi = data.ngayDi || '', gioDi = data.gioDi || '', soNguoi = data.soNguoi || '', loaiXe = data.loaiXe || '';
    var ghiChu = data.ghiChu || '', donTra = data.donTra || '', diemThuong = data.diemThuong || 0;
    if (!diemThuong) { if (String(loaiXe).includes('16')) diemThuong = 10; else if (String(loaiXe).includes('7')) diemThuong = 15; else diemThuong = 20; }
    var sdtGT = data.sdtGioiThieu || '', tongTien = data.tongTien || '';
    sheet.appendRow([new Date(), hoTen, sdt, diemDon, diemTra, ngayDi, gioDi, '', soNguoi, loaiXe, ghiChu, donTra, 'Website', 'Mới', diemThuong, sdtGT, tongTien, GMAIL_NHAN_DON]);
    try {
      MailApp.sendEmail({to:GMAIL_NHAN_DON, subject:'[LAN ĐẠO] Đơn mới ' + diemDon + '->' + diemTra + ' ' + sdt,
        htmlBody:'<b>Tên:</b> ' + hoTen + '<br><b>SĐT:</b> ' + sdt + '<br><b>Tuyến:</b> ' + diemDon + ' -> ' + diemTra + '<br><b>Ngày giờ:</b> ' + ngayDi + ' ' + gioDi + '<br><b>Xe:</b> ' + loaiXe + '<br><b>Ghế:</b> ' + soNguoi + '<br><b>Tiền:</b> ' + tongTien + '<br><b>Điểm:</b> ' + diemThuong + ' (1đ=1000đ)<br><b>GT:</b> ' + sdtGT + '<br><b>Ghi chú:</b> ' + ghiChu});
    } catch (mailError) {}
    return ContentService.createTextOutput(JSON.stringify({result:'success'})).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({result:'error', message:err.message})).setMimeType(ContentService.MimeType.JSON);
  }
}
function doGet() { return ContentService.createTextOutput('OK - Xe Ghep Lan Dao').setMimeType(ContentService.MimeType.TEXT); }
