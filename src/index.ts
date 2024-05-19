import { Hono, Context } from 'hono';
import { poweredBy } from 'hono/powered-by';
import { cors } from 'hono/cors';

import * as UsersV1 from './handlers/users';
import * as UsersV2 from './handlers/users.v2';
import * as NotificationsV1 from './handlers/notifications';
import * as NotificationsV2 from './handlers/notifications.v2';

const app = new Hono<{
	Bindings: {
		AUTHORIZATION: string;
		Notifications: D1Database;
		// AIRTABLE_API_KEY: string;
		// AIRTABLE_BASE_URL: string;
		// AIRTABLE_BASE_ID: string;
		// AIRTABLE_TABLE_USERS: string;
		// AIRTABLE_TABLE_NOTIFICATIONS: string;
		// NOTIFICATIONS_API_KEY: string;
		// NOTIFICATIONS_API_URL: string;
	};
}>();

app.use('*', poweredBy());

app.use('*', cors());

app.use('*', async (c: Context, next) => {
	if (c.req.header('Authorization') === c.env.AUTHORIZATION) {
		await next();
	} else {
		return c.text('Authorization Failed', 401);
	}
});

app.get('/', (c) => {
	return c.text('Hello IXO!');
});

// [START] user routes
app.get('/v1/users', UsersV1.getUsers);

app.get('/v1/users/:did', UsersV1.getUserByDid);

app.post('/v1/users', UsersV1.saveUser);

app.put('/v1/users/:did', UsersV1.updateUser);

app.delete('/v1/users/:did', UsersV1.deleteUser);
// [END] user routes

// [START] notification routes
app.get('/v1/notifications', NotificationsV1.getNotifications);

app.get('/v1/notifications/did/:did', NotificationsV1.getNotificationsByDid);

app.get('/v1/notifications/id/:id', NotificationsV1.getNotificationById);

app.post('/v1/notifications/:userDid', NotificationsV1.saveNotification);

app.get('/v1/notifications/receipts', NotificationsV1.fetchNotificationReceipts);

app.patch('/v1/notifications/status/:id', NotificationsV1.updateNotificationStatus);

app.delete('/v1/notifications/:deleteId', NotificationsV1.deleteNotification);
// [END] notification routes

// [START] user routes (v2)
app.get('/v2/users', UsersV2.getUsers);

app.get('/v2/users/:network/:did', UsersV2.getUserByDidAndNetwork);

app.post('/v2/users', UsersV2.saveUser);

app.put('/v2/users/:network/:did', UsersV2.updateUser);

app.delete('/v2/users/:network/:did', UsersV2.deleteUser);
// [END] user routes (v2)

// [START] notification routes (v2)
app.get('/v2/notifications/templates', NotificationsV2.getNotificationTemplates);

app.get('/v2/notifications/templates/:id', NotificationsV2.getNotificationTemplateById);

app.post('/v2/notifications/templates', NotificationsV2.saveNotificationTemplate);

app.get('/v2/notifications', NotificationsV2.getNotifications);

app.get('/v2/notifications/id/:id', NotificationsV2.getNotificationById);

app.get('/v2/notifications/:network/:did', NotificationsV2.getNotificationByNetworkAndDid);

app.post('/v2/notifications/:network/:did', NotificationsV2.saveNotification);

app.get('/v2/notifications/receipts', NotificationsV2.fetchNotificationReceipts);

app.get('/v2/notifications/receipts/:ticket', NotificationsV2.fetchNotificationReceiptForTicket);

app.patch('/v2/notifications/status/:id', NotificationsV2.updateNotificationStatusById);

app.delete('/v2/notifications/:deleteId', NotificationsV2.deleteNotification);
// [END] notification routes

export default app;
