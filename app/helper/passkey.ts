const isWebAuthnApiEnable = () => {
	return (
		"PublicKeyCredential" in window &&
		"isUserVerifyingPlatformAuthenticatorAvailable" in PublicKeyCredential &&
		"isConditionalMediationAvailable" in PublicKeyCredential
	);
};

export const checkWebAuthnSupport = async (): Promise<boolean> => {
	if (!isWebAuthnApiEnable()) return false;

	try {
		const result = await Promise.all([
			PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable(),
			PublicKeyCredential.isConditionalMediationAvailable(),
		]);
		return result.every((r) => r === true);
	} catch (err: unknown) {
		return false;
	}
};
