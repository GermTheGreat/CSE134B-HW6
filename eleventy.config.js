module.exports = function (eleventyConfig) {

  eleventyConfig.addPassthroughCopy("src/style.css");
  eleventyConfig.addPassthroughCopy("src/theme.js");
  eleventyConfig.addPassthroughCopy("src/media");
  eleventyConfig.addPassthroughCopy("src/api-practice.js");
  eleventyConfig.addPassthroughCopy("src/form.js");
  
  return {
    dir: {
      input: "src"
    }
  }
};