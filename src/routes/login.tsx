import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { LoginPage } from "../features/auth/LoginPage";

const searchSchema = z.object({
	redirect: z.string().optional().catch(undefined),
});

export const Route = createFileRoute("/login")({
	validateSearch: (search) => searchSchema.parse(search),
	component: LoginPage,
});
