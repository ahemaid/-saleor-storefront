// Minimal script to test MenuGetBySlug query against Saleor API

const API_URL = process.env.NEXT_PUBLIC_SALEOR_API_URL;
const SALEOR_APP_TOKEN = process.env.SALEOR_APP_TOKEN;

if (!API_URL) {
	console.error("Missing NEXT_PUBLIC_SALEOR_API_URL env variable.");
	process.exit(1);
}

const slug = process.env.MENU_SLUG || "navbar";
const channel = process.env.MENU_CHANNEL || "default-channel";

const query = `
fragment MenuItem on MenuItem {
  id
  name
  level
  category { id slug name }
  collection { id name slug }
  page { id title slug }
  url
}

query MenuGetBySlug($slug: String!, $channel: String!) {
  menu(slug: $slug, channel: $channel) {
    items {
      ...MenuItem
      children { ...MenuItem }
    }
  }
}`;

const body = {
	query,
	variables: { slug, channel },
};

const headers = {
	"Content-Type": "application/json",
	...(SALEOR_APP_TOKEN ? { Authorization: `Bearer ${SALEOR_APP_TOKEN}` } : {}),
};

try {
	const res = await fetch(API_URL, {
		method: "POST",
		headers,
		body: JSON.stringify(body),
	});
	const json = await res.json();
	console.log(JSON.stringify(json, null, 2));
	if (!res.ok) process.exit(2);
	if (json.errors) process.exit(3);
} catch (err) {
	console.error(err);
	process.exit(4);
}
