import Sidebar from "../components/Sidebar.js";
import { getSession } from "../utils.js";
import { homeController } from "../controllers/home.controller.js";

export default function homeView() {
  const user = getSession();

  // FIX: Le damos 100ms de gracia al navegador para asegurar que el HTML 
  // exista físicamente antes de que el controlador intente buscar el ID.
  setTimeout(() => {
    homeController();
  }, 100);

  const roleDisplay = user?.role === "admin" ? "Administrator" : "Standard User";

  return `
    <div class="flex min-h-screen bg-slate-100">
      ${Sidebar()}

      <main class="flex-1 p-6">
        <div class="mb-6">
          <h1 class="text-3xl font-bold text-slate-800">Welcome back, ${user?.name || "User"}</h1>
          <p class="text-slate-500">Current Role: <span class="font-semibold text-indigo-600 uppercase text-sm">${roleDisplay}</span></p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          
          <section class="bg-white p-5 rounded-lg shadow h-fit">
            <h2 class="font-bold text-xl mb-4 text-slate-800">Request New Reservation</h2>
            <form id="reservationForm" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Select Workspace</label>
                <select name="workspace" required class="w-full border border-slate-300 p-2 rounded">
                  <option value="">-- Choose an option --</option>
                  <option value="Meeting Room A">Meeting Room A</option>
                  <option value="Meeting Room B">Meeting Room B</option>
                  <option value="Private Office">Private Office</option>
                  <option value="Coworking Space">Coworking Space</option>
                  <option value="Auditorium">Auditorium</option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Date</label>
                <input type="date" name="date" required class="w-full border border-slate-300 p-2 rounded">
              </div>

              <div class="grid grid-cols-2 gap-2">
                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-1">Start Time</label>
                  <input type="time" name="startHour" required class="w-full border border-slate-300 p-2 rounded">
                </div>
                <div>
                  <label class="block text-sm font-medium text-slate-700 mb-1">End Time</label>
                  <input type="time" name="endHour" required class="w-full border border-slate-300 p-2 rounded">
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Purpose / Reason</label>
                <textarea name="reason" rows="2" required class="w-full border border-slate-300 p-2 rounded resize-none"></textarea>
              </div>

              <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded transition cursor-pointer">
                Confirm Reservation
              </button>
            </form>
          </section>

          <section class="lg:col-span-2 bg-white p-5 rounded-lg shadow">
            <div class="flex justify-between items-center mb-4 pb-2 border-b">
              <h2 class="font-bold text-xl text-slate-800">System Reservations</h2>
            </div>

            <div id="reservationsContainer" class="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
              <div class="w-full text-center py-8 col-span-2">
                <p class="text-slate-500">Fetching live data from API ...</p>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  `;
}