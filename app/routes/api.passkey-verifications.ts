import { verifyRegistrationResponse } from "@simplewebauthn/server";
import {
	getRegistrationOptions,
	getUser,
	type Passkey,
	setPasskey,
} from "~/db.server";
import { RP_ID } from "~/env.server";
import type { Route } from "../+types/root";

export const action = async ({ request }: Route.ActionArgs) => {
	const data = await request.json();
	const registrationOptions = getRegistrationOptions();
	if (!registrationOptions) {
		return { verified: false };
	}

	const verification = await verifyRegistrationResponse({
		response: data,
		expectedChallenge: registrationOptions.challenge,
		expectedRPID: RP_ID,
		expectedOrigin: "http://localhost:5173",
	});

	const { registrationInfo, verified } = verification;
	if (!verified) {
		return { verified };
	}

	const { credential, credentialDeviceType, credentialBackedUp } =
		registrationInfo;
	const currentUser = getUser();

	const newPasskey: Passkey = {
		// `user` here is from Step 2
		user: currentUser,
		// Created by `generateRegistrationOptions()` in Step 1
		webauthnUserID: registrationOptions.user.id,
		// A unique identifier for the credential
		id: credential.id,
		// The public key bytes, used for subsequent authentication signature verification
		publicKey: credential.publicKey,
		// The number of times the authenticator has been used on this site so far
		counter: credential.counter,
		// How the browser can talk with this credential's authenticator
		transports: credential.transports,
		// Whether the passkey is single-device or multi-device
		deviceType: credentialDeviceType,
		// Whether the passkey has been backed up in some way
		backedUp: credentialBackedUp,
	};

	setPasskey(newPasskey);

	return { verified };
};
