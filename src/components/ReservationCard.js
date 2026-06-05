export default function ReservationCard(reservation, user) {
  if (!reservation) return "";

  const id = reservation.id;
  const workspace = reservation.workspace;
  const date = reservation.date;
  const startHour = reservation.startHour;
  const endHour = reservation.endHour;
  const reason = reservation.reason;
  const status = (reservation.status || "pending").toLowerCase();

  let actionButtons = "";
  if (user && user.role === "admin") {
    if (status === "pending") {
      actionButtons = `
        <div class="flex gap-2 mt-4 pt-3 border-t border-slate-100">
          <button data-id="${id}" data-action="approve" class="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-1.5 px-3 rounded">Approve</button>
          <button data-id="${id}" data-action="reject" class="flex-1 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold py-1.5 px-3 rounded">Reject</button>
        </div>
      `;
    }
  } else {
    actionButtons = `
      <div class="flex gap-2 mt-4 pt-3 border-t border-slate-100">
        <button data-id="${id}" data-action="delete" class="flex-1 bg-slate-200 hover:bg-rose-600 hover:text-white text-slate-700 text-xs font-semibold py-1.5 px-3 rounded">Cancel Reservation</button>
      </div>
    `;
  }

  const badgeColor = status === "approved" ? "bg-emerald-100 text-emerald-800" 
                   : status === "rejected" ? "bg-rose-100 text-rose-800" 
                   : "bg-amber-100 text-amber-800";

  return `
    <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
      <div>
        <div class="flex justify-between items-start mb-2">
          <h3 class="font-bold text-slate-800 text-lg">${workspace}</h3>
          <span class="text-xs uppercase font-bold px-2 py-0.5 rounded-full border ${badgeColor}">
            ${status}
          </span>
        </div>
        <p class="text-xs text-slate-500 mb-3 font-medium">📅 ${date} | ⏰ ${startHour} - ${endHour}</p>
        <p class="text-sm text-slate-600 italic bg-slate-50 p-2.5 rounded border border-slate-100">"${reason}"</p>
      </div>
      ${actionButtons}
    </div>
  `;
}
