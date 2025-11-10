import {
	type PublicKeyCredentialCreationOptionsJSON,
	type RegistrationResponseJSON,
	startRegistration,
} from "@simplewebauthn/browser";
import { Form, redirect, useLoaderData } from "react-router";
import { checkWebAuthnSupport } from "~/helper/passkey";
import type { Route } from "../+types/root";

export const clientLoader = async (_: Route.ClientLoaderArgs) => {
	const isEnableWebAuthn = await checkWebAuthnSupport();
	return {
		isEnableWebAuthn,
	};
};

clientLoader.hydrate = true;

export default function RegisterPasskey() {
	const { isEnableWebAuthn } = useLoaderData<typeof clientLoader>();

	return (
		<>
			<h1>Register passkey</h1>
			{isEnableWebAuthn ? (
				<div>
					<h2>Passkey Support!!</h2>
					<Form method="post">
						<button type="submit">Register passkey</button>
					</Form>
				</div>
			) : (
				<>NotSupportedPasskey</>
			)}
		</>
	);
}

export const clientAction = async (_: Route.ClientActionArgs) => {
	let options: PublicKeyCredentialCreationOptionsJSON;
	try {
		const res = await fetch("/api/passkey-registration-options");
		options = await res.json();
	} catch (_err) {
		console.error("Failed to fetch passkey register options");
		return;
	}

	let registration: RegistrationResponseJSON;
	try {
		registration = await startRegistration({ optionsJSON: options });
	} catch (err) {
		console.error("Failed to register passkey", err);
		return;
	}

	let result: { verified: boolean };
	try {
		const res = await fetch("/api/passkey-verifications", {
			method: "POST",
			body: JSON.stringify(registration),
		});
		result = await res.json();
	} catch (err) {
		console.error("Failed to verify passkey", err);
		return;
	}

	if (!result.verified) {
		console.error("Failed to verify passkey");
		return;
	}

	return redirect("/signin");
};
