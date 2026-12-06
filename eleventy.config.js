module.exports = function (eleventyConfig) {

  eleventyConfig.addPassthroughCopy("style.css");
  eleventyConfig.addPassthroughCopy("theme.js");
  eleventyConfig.addPassthroughCopy("media");
  eleventyConfig.addPassthroughCopy("api-practice.js");
  eleventyConfig.addPassthroughCopy("form.js");
  

  eleventyConfig.ignores.add("README.md");
  return {
    dir: {
      input: "src"
    }
  }
};