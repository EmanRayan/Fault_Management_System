// stats.js (المعدّل ليستخدم حالات بالعربي)
import { db, collection, getDocs } from './firebaseConfig.js';

const reportsCol = collection(db, "ReportsApp");

export async function updateStats() {
  const snapshot = await getDocs(reportsCol);
  const reports = snapshot.docs.map(doc => doc.data());

  const total = reports.length;
  const open = reports.filter(r => r.status === "قيد الإنتظار").length;
  const inprogress = reports.filter(r => r.status === "قيد الإصلاح").length;
  const done = reports.filter(r => r.status === "تم الإصلاح").length;

  document.getElementById("total").textContent = total;
  document.getElementById("open").textContent = open;
  document.getElementById("inprogress").textContent = inprogress;
  document.getElementById("done").textContent = done;
}
