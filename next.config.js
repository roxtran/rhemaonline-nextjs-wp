const imageHostnames = [
  process.env.WP_DOMAIN,
  process.env.CC_DOMAIN,
  process.env.YT_IMG,
  process.env.CC_IMG,
  process.env.CLOUDINARY_DOMAIN,
].filter(Boolean);

module.exports = {
  images: {
    remotePatterns: imageHostnames.map((hostname) => ({
      hostname,
    })),
  },
  env: {
    HOME_URL: process.env.HOME_URL,
  },
};
