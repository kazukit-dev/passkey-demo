import { Link } from "react-router";
import type { Route } from "./+types/home";

export function meta(_: Route.MetaArgs) {
	return [
		{ title: "Passkey demo" },
		{ name: "description", content: "passkey demo app" },
	];
}

export default function Home() {
	return (
		<div>
			<h1>Home</h1>
			<Link to="/passkey-registration">Register Passkey</Link>
		</div>
	);
}
