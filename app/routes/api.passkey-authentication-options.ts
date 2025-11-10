import { generateAuthenticationOptions } from "@simplewebauthn/server";
import { getPasskeys, setAuthenticationOptions } from "~/db.server";
import { RP_ID } from "~/env.server";
import type { Route } from "../+types/root";

export const loader = async (_: Route.ClientLoaderArgs) => {
	const passkeys = getPasskeys();

	const options = await generateAuthenticationOptions({
		rpID: RP_ID,
		allowCredentials: passkeys.map((key) => {
			return {
				id: key.id,
				transports: key.transports,
			};
		}),
	});

	setAuthenticationOptions(options);

	return options;
};
