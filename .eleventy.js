module.exports = function (eleventyConfig) {

    eleventyConfig.addPassthroughCopy("src/assets");
    eleventyConfig.addPassthroughCopy("src/images");
    eleventyConfig.addPassthroughCopy("src/CNAME");

    // Keeps the footer's "last updated" honest: it is stamped at build time,
    // and the site rebuilds on every push.
    eleventyConfig.addFilter("year", (date) =>
        new Date(date).getUTCFullYear()
    );

    eleventyConfig.addFilter("humanDate", (date) =>
        new Date(date).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
            timeZone: "UTC",
        })
    );

    return {
        dir: {
            input: "src",
            includes: "_includes",
            output: "_site"
        }
    };
};
