export function validateNotificationLink(link: string, linkBaseUrl?: string): boolean {
	// if no link or linkBaseUrl, then no validation is needed
	if ((link === null || link === undefined) && (linkBaseUrl === null || linkBaseUrl === undefined)) {
		return true;
	}
	// if link is present but no linkBaseUrl, then validation fails
	if (link && (linkBaseUrl === null || linkBaseUrl === undefined)) {
		return false;
	}
	// check if template is '*' wildcard that allows anything (not recommended though)
	if (linkBaseUrl === '*') {
		return true;
	}
	// if link is not present but linkBaseUrl is present, then validation fails
	if ((link === null || link === undefined) && linkBaseUrl) {
		return false;
	}
	// validate link against linkBaseUrl
	if (!link.startsWith(linkBaseUrl)) {
		return false;
	}
	return true;
}
