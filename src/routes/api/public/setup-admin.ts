import { createFileRoute } from "@tanstack/react-router";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const ADMIN_EMAIL = "sureshmoulya32@gmail.com";

export const Route = createFileRoute("/api/public/setup-admin")({
  server: {
    handlers: {
      GET: async () => {
        const password = process.env.ADMIN_INITIAL_PASSWORD;
        if (!password) {
          return Response.json({ error: "ADMIN_INITIAL_PASSWORD not set" }, { status: 500 });
        }

        // Check if user already exists
        const { data: list, error: listErr } = await supabaseAdmin.auth.admin.listUsers();
        if (listErr) return Response.json({ error: listErr.message }, { status: 500 });

        const existing = list.users.find((u) => u.email === ADMIN_EMAIL);
        let userId: string;

        if (existing) {
          // Update password + confirm email
          const { error: updErr } = await supabaseAdmin.auth.admin.updateUserById(existing.id, {
            password,
            email_confirm: true,
          });
          if (updErr) return Response.json({ error: updErr.message }, { status: 500 });
          userId = existing.id;
        } else {
          // Create new admin user (auto-confirmed)
          const { data: created, error: createErr } = await supabaseAdmin.auth.admin.createUser({
            email: ADMIN_EMAIL,
            password,
            email_confirm: true,
          });
          if (createErr) return Response.json({ error: createErr.message }, { status: 500 });
          userId = created.user!.id;
        }

        // Ensure admin role assigned
        await supabaseAdmin.from("user_roles").insert({ user_id: userId, role: "admin" });

        return Response.json({
          success: true,
          message: `Admin account ready. Sign in at /admin-login with ${ADMIN_EMAIL} and your password.`,
        });
      },
    },
  },
});
