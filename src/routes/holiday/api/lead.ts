import { createFileRoute } from "@tanstack/react-router";
import { handleHolidayLead } from "@/lib/holiday-lead.server";

// A LP estática em public/holiday chama "api/lead" relativo à pasta dela.
export const Route = createFileRoute("/holiday/api/lead")({
  server: { handlers: { POST: ({ request }) => handleHolidayLead(request) } },
});
