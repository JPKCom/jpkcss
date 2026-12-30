export default {
	lang: "en",
	layout: "page.njk",
	eleventyComputed: {
		permalink: (data) => `${data.key === "index" ? "/" : `/${data.key}/`}`,
	},
};
