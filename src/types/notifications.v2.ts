export type NotificationRequest = {
	id: number;
	template: number;
	link?: string;
	expireAt?: string;
	status: string;
};

export type NotificationTemplate = {
	id: number;
	networks: Array<'mainnet' | 'testnet' | 'devnet'>;
	title: string;
	subtitle?: string;
	message?: string;
	image?: string; // url
	linkBaseUrl?: string;
	linkLabel?: string; // max length
	type: 'feedback' | 'purchase' | 'test';
	expireAt?: string; // ISO 8601
	status: 'active' | 'expired' | 'inactive' | 'draft';
	createdAt: string;
};

export type NotificationTemplateRequest = {
	id: number;
	networks: Array<'mainnet' | 'testnet' | 'devnet'>;
	title: string;
	subtitle?: string;
	message: string;
	image?: string;
	linkBaseUrl?: string;
	linkLabel?: string;
	type?: string;
	expireAt?: string;
	status?: string;
};

export type Notification = {
	id: number;
	title: string;
	message: string;
	status: string;
	createdAt: string;
	expireAt: string;
	did: string;
	type: string;
	ticket?: string;
	receipt?: string;
	error?: string;

	// id: number;
	// template: number;
	// user: number;
	// link?: string;
	// expireAt?: string;
	// status: string;
	// createdAt: string;
	// ticket?: string;
	// receipt?: string;
	// error?: string;
};
