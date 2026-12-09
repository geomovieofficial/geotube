// Enable a public APK link only after the app is ready for public distribution.
// Example: publicApkUrl: "https://github.com/OWNER/geotube/releases/download/v1.0/GeoTube.apk"
const releaseConfig = {
  publicApkUrl: "https://github.com/geomovieofficial/geotube/releases/download/untagged-92ddca0d893eb5261812/geotube.apk"
};
if (releaseConfig.publicApkUrl) {
  try {
    const url = new URL(releaseConfig.publicApkUrl, window.location.href);
    if (url.protocol === "https:" && url.pathname.toLowerCase().endsWith(".apk")) {
      const button = document.getElementById("release-button");
      const status = document.getElementById("release-status");
      const description = document.getElementById("release-description");
      if (button && status && description) {
        button.href = url.href;
        button.textContent = "↓ Download APK";
        status.textContent = "Android APK available";
        description.textContent = "Download GeoTube for Android. Review our Privacy Policy and Terms of Service before installation.";
      }
    }
  } catch (_) {
    /* Keep the testing notice if the release link is invalid. */
  }
}
