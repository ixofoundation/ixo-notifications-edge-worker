import { Context } from 'hono';

export async function getUsers(c: Context) {
	c.status(301);
	c.header('Location', 'https://notifications.ixo.earth/users');
	return c.json({ success: false, data: 'Deprecated endpoint' });
	// try {
	// 	const dump = !!c.req.query('dump');
	// 	const result = dump
	// 		? await c.env.Notifications.prepare('SELECT * FROM users').all()
	// 		: await c.env.Notifications.prepare('SELECT * FROM users WHERE status = ?1').bind('active').all();
	// 	if (!result?.results) {
	// 		throw new Error('No users found');
	// 	}
	// 	return c.json({ success: true, daa: result?.results ?? [] });
	// } catch (error) {
	// 	console.error('GET /v1/users', error);
	// 	return c.json({ success: false, data: (error as Error).message });
	// }
}

export async function getUserByDidAndNetwork(c: Context) {
	c.status(301);
	c.header('Location', 'https://notifications.ixo.earth/users/:network/:did');
	return c.json({ success: false, data: 'Deprecated endpoint' });
	// try {
	// 	const did = c.req.param('did');
	// 	const network = c.req.param('network');
	// 	const network_did = `${network}_${did}`;
	// 	const dump = !!c.req.query('dump');
	// 	const result = dump
	// 		? await c.env.Notifications.prepare('SELECT * FROM users WHERE network_did = ?1').bind(network_did).first()
	// 		: await c.env.Notifications.prepare('SELECT * FROM users WHERE network_did = ?1 AND status = ?2')
	// 				.bind(network_did, 'active')
	// 				.first();
	// 	if (!result) {
	// 		throw new Error('User not found');
	// 	}
	// 	return c.json({ success: true, data: result });
	// } catch (error) {
	// 	console.error('GET /v1/users/:network/:did', error);
	// 	return c.json({ success: false, data: (error as Error).message });
	// }
}

export async function saveUser(c: Context) {
	c.status(301);
	c.header('Location', 'https://notifications.ixo.earth/users');
	return c.json({ success: false, data: 'Deprecated endpoint' });
	// try {
	// 	const body: UserRequest = await c.req.json();
	// 	const network_did = `${body.network}_${body.did}`;
	// 	const user = await c.env.Notifications.prepare('SELECT * FROM users WHERE network_did = ?1')
	// 		.bind(network_did)
	// 		.first();
	// 	console.log({ did: body.did, network: body.network, token: body.token, status: body.status || 'active' });
	// 	const result = user
	// 		? await c.env.Notifications.prepare(
	// 				'UPDATE users SET token = ?2, status = ?3, updatedAt = DATETIME() WHERE network_did = ?1',
	// 		  )
	// 				.bind(network_did, body.token, body.status || 'active')
	// 				.all()
	// 		: await c.env.Notifications.prepare(
	// 				'INSERT INTO users (network_did, did, token, network, status, createdAt, updatedAt) VALUES (?1, ?2, ?4, ?3, ?5, DATETIME(), DATETIME())',
	// 		  )
	// 				.bind(network_did, body.did, body.network, body.token, body.status || 'active')
	// 				.all();
	// 	if (!result?.success) {
	// 		throw new Error('Failed to save user');
	// 	}
	// 	const userResult = await c.env.Notifications.prepare('SELECT * FROM users WHERE network_did = ?1')
	// 		.bind(network_did)
	// 		.first();
	// 	if (!userResult) {
	// 		throw new Error('User not found');
	// 	}
	// 	return c.json({ success: true, data: userResult });
	// } catch (error) {
	// 	console.error('POST /v1/users', error?.cause || error);
	// 	return c.json({ success: false, data: (error as Error).message });
	// }
}

export async function updateUser(c: Context) {
	c.status(301);
	c.header('Location', 'https://notifications.ixo.earth/users');
	return c.json({ success: false, data: 'Deprecated endpoint' });
	// try {
	// 	const did = c.req.param('did');
	// 	const network = c.req.param('network');
	// 	const network_did = `${network}_${did}`;
	// 	const body: UserRequest = await c.req.json();
	// 	const result = await c.env.Notifications.prepare(
	// 		'UPDATE users SET token = ?2, status = ?3, updatedAt = DATETIME() WHERE network_did = ?1',
	// 	)
	// 		.bind(network_did, body.token, body.status ?? 'active')
	// 		.all();
	// 	if (!result?.success) {
	// 		throw new Error('Failed to update user');
	// 	}
	// 	const userResult = await c.env.Notifications.prepare('SELECT * FROM users WHERE network_did = ?1')
	// 		.bind(network_did)
	// 		.first();
	// 	if (!userResult) {
	// 		throw new Error('User not found');
	// 	}
	// 	return c.json({ success: true, data: userResult });
	// } catch (error) {
	// 	console.error('put /v1/users/:did', error);
	// 	return c.json({ success: false, data: (error as Error).message });
	// }
}

export async function deleteUser(c: Context) {
	c.status(301);
	c.header('Location', 'https://notifications.ixo.earth/users');
	return c.json({ success: false, data: 'Deprecated endpoint' });
	// try {
	// 	const did = c.req.param('did');
	// 	const network = c.req.param('network');
	// 	const network_did = `${network}_${did}`;
	// 	const result = await c.env.Notifications.prepare('UPDATE users SET status = ?2 WHERE network_did = ?1')
	// 		.bind(network_did, 'inactive')
	// 		.all();
	// 	if (!result?.success) {
	// 		throw new Error('Failed to delete user');
	// 	}
	// 	return c.json({ success: result?.success, data: null });
	// } catch (error) {
	// 	console.error('DELETE /v1/users/:did', error);
	// 	return c.json({ success: false, data: (error as Error).message });
	// }
}
