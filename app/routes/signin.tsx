import {
	type AuthenticationResponseJSON,
	type PublicKeyCredentialRequestOptionsJSON,
	startAuthentication,
} from "@simplewebauthn/browser";
import { Form, redirect, useLoaderData } from "react-router";
import { checkWebAuthnSupport } from "~/helper/passkey";

export const clientLoader = async () => {
	const isEnableWebAuthn = await checkWebAuthnSupport();
	return {
		isEnableWebAuthn,
	};
};

export default function SignIn() {
	const { isEnableWebAuthn } = useLoaderData<typeof clientLoader>();

	return (
		<>
			<h1>SignIn</h1>
			{isEnableWebAuthn ? (
				<Form method="post">
					<button type="submit">Signin with passkey</button>
				</Form>
			) : (
				<p>NotSupportedPasskey</p>
			)}
		</>
	);
}

export const clientAction = async () => {
	let options: PublicKeyCredentialRequestOptionsJSON;
	try {
		const res = await fetch("/api/passkey-authentication-options");
		options = await res.json();
	} catch (err) {
		console.error("Failed to load authentication options", err);
		return;
	}

	let authentication: AuthenticationResponseJSON;
	try {
		authentication = await startAuthentication({ optionsJSON: options });
	} catch (err) {
		console.log("Authentication error", err);
		return;
	}

	let result: { verified: boolean };
	try {
		const res = await fetch("/api/passkey-authentication", {
			method: "POST",
			body: JSON.stringify(authentication),
		});
		result = await res.json();
	} catch (err) {
		console.error("Verified network error", err);
		return;
	}

	if (!result.verified) {
		console.error("Verified error");
	}
	return redirect("/");
};
