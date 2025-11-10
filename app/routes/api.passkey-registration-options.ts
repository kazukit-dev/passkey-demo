import { generateRegistrationOptions } from "@simplewebauthn/server";
import { getUser, setRegistrationOptions } from "~/db.server";
import type { Route } from "../+types/root";

const RP_NAME = "sample";
const RP_ID = "localhost";

export const generateCredentialOptions = async () => {
	const user = getUser();

	const options = await generateRegistrationOptions({
		rpName: RP_NAME,
		rpID: RP_ID,
		userName: user.name,
		attestationType: "none",
		excludeCredentials: [],
		authenticatorSelection: {
			authenticatorAttachment: "platform",
			requireResidentKey: true,
		},
	});

	setRegistrationOptions(options);
	return options;
};

export const loader = async (_: Route.ActionArgs) => {
	const options = generateCredentialOptions();
	return options;
};
