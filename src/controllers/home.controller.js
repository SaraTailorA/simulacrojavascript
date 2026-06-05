import ReservationCard from "../components/ReservationCard.js";
import * as reservationService from "../services/reservation.service.js";
import { http } from "../api/http.js";
import { getSession } from "../utils.js";

export const homeController = async () => {
  const container = document.querySelector("#reservationsContainer");
  const form = document.querySelector("#reservationForm");
  const user = getSession();

  if (!user) {
    console.error("Authentication Error: User session is missing.");
    return;
  }
  
  if (!container) {
    console.error("DOM Error: #reservationsContainer not found.");
    return;
  }

  const loadAndRender = async () => {
    try {
      // Uso estricto de la capa de servicios del profesor
      let reservations = [];
      if (reservationService.getReservations) {
        reservations = await reservationService.getReservations();
      } else {
        // Fallback nativo de seguridad si el archivo del profesor está dañado
        const res = await fetch("http://localhost:3000/reservations");
        reservations = await res.json();
      }

      const filtered = user.role === "admin"
        ? reservations
        : reservations.filter((res) => String(res.userId) === String(user.id));

      if (filtered.length > 0) {
        container.innerHTML = filtered.map((res) => ReservationCard(res, user)).join("");
      } else {
        container.innerHTML = `<p class="text-slate-500 col-span-2 text-center py-4">No active reservations.</p>`;
      }
    } catch (error) {
      console.error(error);
      container.innerHTML = `<p class="text-red-500 col-span-2 text-center py-4">API connection failed.</p>`;
    }
  };

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const payload = {
        userId: Number(user.id),
        workspace: form.workspace.value,
        date: form.date.value,
        startHour: form.startHour.value,
        endHour: form.endHour.value,
        reason: form.reason.value,
        status: "pending"
      };

      try {
        if (reservationService.createReservation) {
          await reservationService.createReservation(payload);
        } else {
          await fetch("http://localhost:3000/reservations", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
        }
        form.reset();
        await loadAndRender();
      } catch (error) {
        console.error("Failed to create reservation", error);
      }
    });
  }

  container.addEventListener("click", async (e) => {
    const targetButton = e.target.closest("button[data-action]");
    if (!targetButton) return;

    const id = targetButton.dataset.id;
    const action = targetButton.dataset.action;

    try {
      if (action === "approve") {
        await http.patch(`/reservations/${id}`, { status: "approved" });
      } else if (action === "reject") {
        await http.patch(`/reservations/${id}`, { status: "rejected" });
      } else if (action === "delete") {
        if (!confirm("Confirm cancellation?")) return;
        await http.delete(`/reservations/${id}`);
      }
      await loadAndRender();
    } catch (error) {
      console.error("Action failed", error);
    }
  });

  await loadAndRender();
};