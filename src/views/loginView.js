import { loginController } from "@/controllers/login.controller";

export default function loginView() {
  setTimeout(() => {
    loginController();
  });

  return `
    <div class="min-h-screen flex justify-center items-center bg-slate-100">
      <div class="bg-white p-8 rounded-lg shadow w-96 border border-slate-200">
        <h1 class="text-3xl font-bold mb-1 text-slate-800">Sign In</h1>
        <p class="text-sm text-slate-500 mb-6">Workspace Reservation System SPA</p>

        <form id="loginForm" class="space-y-4">
          <div>
            <label class="block text-xs font-semibold text-slate-600 uppercase mb-1">Email Address</label>
            <input type="email" name="email" required placeholder="name@company.com" class="border border-slate-300 w-full p-2.5 rounded focus:outline-none focus:ring-2 focus:ring-blue-500">
          </div>

          <div>
            <label class="block text-xs font-semibold text-slate-600 uppercase mb-1">Account Password</label>
            <input type="password" name="password" required placeholder="••••••••" class="border border-slate-300 w-full p-2.5 rounded focus:outline-none focus:ring-2 focus:ring-blue-500">
          </div>

          <button class="bg-blue-600 hover:bg-blue-700 font-semibold text-white w-full py-2.5 rounded transition cursor-pointer mt-2">
            Log In
          </button>
        </form>
      </div>
    </div>
  `;
}