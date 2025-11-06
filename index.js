// reportsTable.js

import { db, collection, getDocs, doc, updateDoc, deleteDoc } from './firebaseConfig.js';

const reportsCol = collection(db, "ReportsApp");
const tableBody = document.getElementById("reportsTableBody");
const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const clearFilters = document.getElementById("clearFilters");

let reportsData = [];

// تحويل الحالة إلى عناصر HTML مع الألوان
function statusText(code) {
  if (!code) return "-";
  code = code.trim();

  switch (code) {
    case "قيد الإنتظار":
      return `<span class="status-open">قيد الإنتظار</span>`;
    case "قيد الإصلاح":
      return `<span class="status-inprogress">قيد الإصلاح</span>`;
    case "تم الإصلاح":
      return `<span class="status-done">تم الإصلاح</span>`;
    default:
      return code;
  }
}

// جلب جميع الأعطال
async function getReports() {
  const snapshot = await getDocs(reportsCol);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// عرض الأعطال
export async function renderReports() {
  reportsData = await getReports();
  displayReports();
}

// دالة عرض الجدول
function displayReports() {
  const search = searchInput.value.toLowerCase();
  const status = statusFilter.value;

  tableBody.innerHTML = "";

  const filtered = reportsData.filter(r => {
    const matchesSearch =
      r.name.toLowerCase().includes(search) ||
      r.phone.toLowerCase().includes(search) ||
      r.location.toLowerCase().includes(search);

    const matchesStatus = status === "all" || r.status === status;

    // ✅ عرض فقط الصفوف التي فيها sendReport = "نعم"
    const sendReportYes = r.sendReport && r.sendReport.trim() === "نعم";

    return matchesSearch && matchesStatus && sendReportYes;
  });

  filtered.forEach((r, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${r.employee}</td>
      <td>${r.name}</td>
      <td>${r.date}</td>
      <td>${r.issueType}</td>
      <td>${r.phone}</td>
      <td>${r.area}</td>
      <td>${r.location}</td>
      <td>${r.direction}</td>
      <td>${r.description}</td>
      <td>${r.note}</td>
      <td>${r.finalReport}</td>
      <td>${r.amount}</td>
      <td>${statusText(r.status)}</td>
      <td>
        <button class="edit-btn" onclick="editReport('${r.id}')">تعديل</button>
        <button class="delete-btn ghost" onclick="deleteReportConfirm('${r.id}')">حذف</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}


// البحث والفلاتر
searchInput.addEventListener("input", displayReports);
statusFilter.addEventListener("change", displayReports);

clearFilters.addEventListener("click", () => {
  searchInput.value = "";
  statusFilter.value = "all";
  displayReports();
});

// تعديل الحالة فقط
window.editReport = async id => {
  const r = reportsData.find(x => x.id === id);
  if (!r) return alert("العطل غير موجود!");

  window.currentEditId = id;

  // فقط عرض حالة العطل في المودال
  document.getElementById("newStatus").value = r.status;

  // تعبئة باقي الحقول (قراءة فقط)
  document.getElementById("editEmployee").value = r.employee;
  document.getElementById("editName").value = r.name;
  document.getElementById("editDate").value = r.date;
  document.getElementById("editIssueType").value = r.issueType;
  document.getElementById("editPhone").value = r.phone;
  document.getElementById("editArea").value = r.area;
  document.getElementById("editLocation").value = r.location;
  document.getElementById("editDirection").value = r.direction;
  document.getElementById("editDescription").value = r.description;
  document.getElementById("editNote").value = r.note;
  document.getElementById("editFinalReport").value = r.finalReport;
  document.getElementById("editAmount").value = r.amount;
  document.getElementById("editSendReport").value = r.sendReport;

  // جعل باقي الحقول readonly أو disabled
  const allFields = [
    "editEmployee",
    "editName",
    "editDate",
    "editIssueType",
    "editPhone",
    "editArea",
    "editLocation",
    "editDirection",
    "editDescription",
    "editNote",
    "editFinalReport",
    "editAmount",
    "editSendReport"
  ];

  allFields.forEach(id => {
    const el = document.getElementById(id);
    if (el.tagName === "SELECT") {
      el.setAttribute("disabled", "true");
    } else {
      el.setAttribute("readonly", "true");
    }
  });

  document.getElementById("modal").classList.remove("hidden");
};

// حفظ التعديل (الحالة فقط)
document.getElementById("saveStatus").addEventListener("click", async () => {
  const updatedReport = {
    status: document.getElementById("newStatus").value
  };

  await updateDoc(doc(db, "ReportsApp", window.currentEditId), updatedReport);
  document.getElementById("modal").classList.add("hidden");
  renderReports();
});

// إلغاء تعديل
document.getElementById("cancelModal").addEventListener("click", () => {
  document.getElementById("modal").classList.add("hidden");
});

// حذف البلاغ
window.deleteReportConfirm = async id => {
  if (!confirm("هل أنت متأكد من الحذف؟")) return;
  await deleteDoc(doc(db, "ReportsApp", id));
  renderReports();
};

// تحميل البيانات عند بدء الصفحة
renderReports();
