import { index, type RouteConfig, route } from "@react-router/dev/routes";

export default [
	index("routes/home.tsx"),
	route("/passkey-registration", "routes/passkey-registration.tsx"),
	route(
		"/api/passkey-registration-options",
		"routes/api.passkey-registration-options.ts",
	),
	route("/api/passkey-verifications", "routes/api.passkey-verifications.ts"),
	route(
		"/api/passkey-authentication-options",
		"routes/api.passkey-authentication-options.ts",
	),
	route("/api/passkey-authentication", "routes/api.passkey-authentication.ts"),
	route("/signin", "routes/signin.tsx"),
] satisfies RouteConfig;
