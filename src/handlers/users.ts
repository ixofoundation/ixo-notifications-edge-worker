import { Context } from 'hono';

// import { UserRequest } from '../types/users';

export async function getUsers(c: Context) {
	c.status(301);
	c.header('Location', 'https://notifications.ixo.earth/users');
	return c.text('Deprecated endpoint');
	// try {
	// 	const dump = !!c.req.query('dump');
	// 	const result = dump
	// 		? await c.env.Notifications.prepare('SELECT * FROM users').all()
	// 		: await c.env.Notifications.prepare('SELECT * FROM users WHERE status = ?1').bind('active').all();
	// 	return c.json(result?.results ?? []);
	// } catch (error) {
	// 	console.error('GET /v1/users', error);
	// 	return c.text(error?.message ?? error, 500);
	// }
}

export async function getUserByDid(c: Context) {
	c.status(301);
	c.header('Location', 'https://notifications.ixo.earth/users/:network/:did');
	return c.text('Deprecated endpoint');
	// try {
	// 	const did = c.req.param('did');
	// 	const dump = !!c.req.query('dump');
	// 	const result = dump
	// 		? await c.env.Notifications.prepare('SELECT * FROM users WHERE did = ?1').bind(did).first()
	// 		: await c.env.Notifications.prepare('SELECT * FROM users WHERE did = ?1 AND status = ?2')
	// 				.bind(did, 'active')
	// 				.first();
	// 	return c.json(result);
	// } catch (error) {
	// 	console.error('GET /v1/users/:did', error);
	// 	return c.text(error?.message ?? error, 500);
	// }
}

export async function saveUser(c: Context) {
	c.status(301);
	c.header('Location', 'https://notifications.ixo.earth/users');
	return c.text('Deprecated endpoint');
	// try {
	// 	const body: UserRequest = await c.req.json();
	// 	const user = await c.env.Notifications.prepare('SELECT * FROM users WHERE did = ?1 and network = ?2')
	// 		.bind(body.did, body.network)
	// 		.first();
	// 	const result = await c.env.Notifications.prepare(
	// 		user
	// 			? 'UPDATE users SET token = ?3, status = ? 4, updatedAt = DATETIME() WHERE did = ?1 AND network = ?2 AND network_did = ?5'
	// 			: 'INSERT INTO users (network_did, did, token, network, status, updatedAt) VALUES (?5, ?1, ?3, ?2, ?4, DATETIME())',
	// 	)
	// 		.bind(body.did, body.network, body.token, body.status ?? 'active', `${body.network}_${body.did}`)
	// 		.all();
	// 	return c.json(result?.success);
	// } catch (error) {
	// 	console.error('POST /v1/users', error);
	// 	return c.text(error?.message ?? error, 500);
	// }
}

export async function updateUser(c: Context) {
	c.status(301);
	c.header('Location', 'https://notifications.ixo.earth/users');
	return c.text('Deprecated endpoint');
	// try {
	// 	const did = c.req.param('did');
	// 	const body: UserRequest = await c.req.json();
	// 	const result = await c.env.Notifications.prepare(
	// 		'UPDATE users SET token = ?2, status = ?4, updatedAt = DATETIME() WHERE did = ?1 AND network = ?3 AND network_did = ?5',
	// 	)
	// 		.bind(did, body.token, body.network, body.network ?? 'active', `${body.network}_${did}`)
	// 		.all();
	// 	return c.json(result?.success);
	// } catch (error) {
	// 	console.error('put /v1/users/:did', error);
	// 	return c.text(error?.message ?? error, 500);
	// }
}

export async function deleteUser(c: Context) {
	c.status(301);
	c.header('Location', 'https://notifications.ixo.earth/users');
	return c.text('Deprecated endpoint');
	// try {
	// 	const did = c.req.param('did');
	// 	const result = await c.env.Notifications.prepare('UPDATE users SET status = ?2 WHERE did = ?1')
	// 		.bind(did, 'inactive')
	// 		.all();
	// 	return c.json(result?.success);
	// } catch (error) {
	// 	console.error('DELETE /v1/users/:did', error);
	// 	return c.text(error?.message ?? error, 500);
	// }
}
