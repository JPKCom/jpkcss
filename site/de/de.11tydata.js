export default {
	lang: "de",
	layout: "page.njk",
	eleventyComputed: {
		permalink: (data) => `/de${data.key === "index" ? "/" : `/${data.key}/`}`,
	},
};
