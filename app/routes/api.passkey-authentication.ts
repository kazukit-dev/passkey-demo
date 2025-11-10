import { verifyAuthenticationResponse } from "@simplewebauthn/server";
import { getAuthenticationOptions, getPasskey } from "~/db.server";
import { ORIGIN, RP_ID } from "~/env.server";
import type { Route } from "../+types/root";

export const action = async ({ request }: Route.ActionArgs) => {
	const body = await request.json();

	const options = getAuthenticationOptions();
	if (!options) {
		throw new Error("Not found authentication options");
	}

	const passkey = getPasskey(body.id);
	if (!passkey) {
		throw new Error("Not found passkey");
	}

	const { verified } = await verifyAuthenticationResponse({
		response: body,
		expectedChallenge: options.challenge,
		expectedOrigin: ORIGIN,
		expectedRPID: RP_ID,
		credential: {
			id: passkey.id,
			publicKey: passkey.publicKey,
			counter: passkey.counter,
			transports: passkey.transports,
		},
	});

	return { verified };
};
