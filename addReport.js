// reportsApp.js
import { db, collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from './firebaseConfig.js';

const reportsCol = collection(db, "ReportsApp");
const tableBody = document.getElementById("reportsBody");

// المودال وعناصر الفورم
const modal = document.getElementById("addReportModal");
const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const reportForm = document.getElementById("reportForm");

// متغير لتحديد إذا كان تعديل أو إضافة جديد
let currentEditId = null;

// ✅ تحميل وعرض الأعطال
export async function loadReports() {
  tableBody.innerHTML = "";
  const snapshot = await getDocs(reportsCol);
  let index = 1;

  snapshot.forEach(d => {
    const r = d.data();
    const row = `
      <tr>
        <td>${index++}</td>
        <td>${r.employee || ""}</td>
        <td>${r.name || ""}</td>
        <td>${r.date || ""}</td>
        <td>${r.issueType || ""}</td>
        <td>${r.phone || ""}</td>
        <td>${r.area || ""}</td>
        <td>${r.location || ""}</td>
        <td>${r.direction || ""}</td>
        <td>${r.description || ""}</td>
        <td>${r.note || ""}</td>
        <td>${r.finalReport || ""}</td>
        <td>${r.amount || ""}</td>
        <td>${r.sendReport || ""}</td>
        <td>${r.status || ""}</td>
        <td>
  <button class="edit-btn" onclick="editReport('${d.id}')">تعديل</button>
  <button class="delete-btn ghost" onclick="deleteReport('${d.id}')">حذف</button>
</td>

      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

// استدعاء العرض عند تحميل الصفحة
loadReports();

// ✅ فتح وإغلاق المودال
openModalBtn.addEventListener("click", () => {
  currentEditId = null; // إضافة جديدة
  reportForm.reset();
  modal.classList.remove("hidden");
});

closeModalBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

window.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});

// ✅ إضافة أو تعديل العطل
reportForm.addEventListener("submit", async e => {
  e.preventDefault();

  const reportData = {
    employee: document.getElementById("employee").value,
    name: document.getElementById("name").value,
    date: document.getElementById("reportDate").value,
    issueType: document.getElementById("issueType").value,
    phone: document.getElementById("phone").value,
    area: document.getElementById("area").value,
    location: document.getElementById("location").value,
    direction: document.getElementById("direction").value,
    description: document.getElementById("description").value,
    note: document.getElementById("note").value,
    finalReport: document.getElementById("finalReport").value,
    amount: document.getElementById("amount").value,
    sendReport: document.getElementById("sendReport").value,
    status: document.getElementById("status").value
  };

  if (currentEditId) {
    // تعديل
    await updateDoc(doc(db, "ReportsApp", currentEditId), reportData);
    
  } else {
    // إضافة جديد
    await addDoc(reportsCol, reportData);
   
  }

  modal.classList.add("hidden");
  reportForm.reset();
  loadReports();
});

// ✅ تعديل العطل - تعبئة المودال بالقيم القديمة
window.editReport = async id => {
  const snapshot = await getDocs(reportsCol);
  const docData = snapshot.docs.find(d => d.id === id);
  if (!docData) return alert("العطل غير موجود!");

  const r = docData.data();
  currentEditId = id;

  // تعبئة القيم في الفورم
  document.getElementById("employee").value = r.employee || "";
  document.getElementById("name").value = r.name || "";
  document.getElementById("reportDate").value = r.date || "";
  document.getElementById("issueType").value = r.issueType || "طلب جديد";
  document.getElementById("phone").value = r.phone || "";
  document.getElementById("area").value = r.area || "";
  document.getElementById("location").value = r.location || "";
  document.getElementById("direction").value = r.direction || "شرق";
  document.getElementById("description").value = r.description || "";
  document.getElementById("note").value = r.note || "";
  document.getElementById("finalReport").value = r.finalReport || "";
  document.getElementById("amount").value = r.amount || "";
  document.getElementById("sendReport").value = r.sendReport || "نعم";
  document.getElementById("status").value = r.status || "قيد الإنتظار";

  modal.classList.remove("hidden");
};

// ✅ حذف العطل
window.deleteReport = async id => {
  if (!confirm("هل أنت متأكد من الحذف؟")) return;
  await deleteDoc(doc(db, "ReportsApp", id));
 
  loadReports();
};
