import type {
	AuthenticatorTransportFuture,
	CredentialDeviceType,
	PublicKeyCredentialRequestOptionsJSON,
} from "@simplewebauthn/server";

let registrationOptions: PublicKeyCredentialCreationOptionsJSON | null = null;

export const getRegistrationOptions = () => {
	return registrationOptions;
};

export const setRegistrationOptions = (
	options: PublicKeyCredentialCreationOptionsJSON,
) => {
	registrationOptions = options;
};

export type User = {
	id: string;
	name: string;
};

const _user: User = {
	id: "user-id",
	name: "taro",
};

export const getUser = () => {
	return _user;
};

export type Passkey = {
	// SQL: Store as `TEXT`. Index this column
	id: Base64URLString;
	// SQL: Store raw bytes as `BYTEA`/`BLOB`/etc...
	//      Caution: Node ORM's may map this to a Buffer on retrieval,
	//      convert to Uint8Array as necessary
	publicKey: Uint8Array<ArrayBuffer>;
	// SQL: Foreign Key to an instance of your internal user model
	user: User;
	// SQL: Store as `TEXT`. Index this column. A UNIQUE constraint on
	//      (webAuthnUserID + user) also achieves maximum user privacy
	webauthnUserID: Base64URLString;
	// SQL: Consider `BIGINT` since some authenticators return atomic timestamps as counters
	counter: number;
	// SQL: `VARCHAR(32)` or similar, longest possible value is currently 12 characters
	// Ex: 'singleDevice' | 'multiDevice'
	deviceType: CredentialDeviceType;
	// SQL: `BOOL` or whatever similar type is supported
	backedUp: boolean;
	// SQL: `VARCHAR(255)` and store string array as a CSV string
	// Ex: ['ble' | 'cable' | 'hybrid' | 'internal' | 'nfc' | 'smart-card' | 'usb']
	transports?: AuthenticatorTransportFuture[];
};

let _passkey: Passkey | null = null;

export const getPasskey = (_passkeyId: string): Passkey | null => {
	return _passkey;
};

export const getPasskeys = (): Passkey[] => {
	return [_passkey as Passkey];
};

export const setPasskey = (key: Passkey) => {
	_passkey = key;
};

let _authenticationOptions: PublicKeyCredentialRequestOptionsJSON | null = null;

export const getAuthenticationOptions = () => {
	return _authenticationOptions;
};

export const setAuthenticationOptions = (
	options: PublicKeyCredentialRequestOptionsJSON,
) => {
	_authenticationOptions = options;
};
