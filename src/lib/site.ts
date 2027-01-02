export const REPOSITORY = "https://github.com/tacshi/Icebow";
export const RELEASES = `${REPOSITORY}/releases`;
export const ISSUES = `${REPOSITORY}/issues`;
export const LINUX_HOST_INSTALL =
  "curl -fsSL https://raw.githubusercontent.com/tacshi/Icebow/main/scripts/install-host.sh | sh";

/** The public TestFlight link, once Apple has approved the beta. */
export const TESTFLIGHT: string | undefined = "https://testflight.apple.com/join/g338B9SD";

/** Whether the latest release has the Android beta's file. */
export const ANDROID_BETA = true;

/** Current mobile beta availability, used to keep the home page and /download in sync. */
export const PHONE_BETA_STATE: "both" | "ios" | "android" | "none" =
  TESTFLIGHT && ANDROID_BETA
    ? "both"
    : TESTFLIGHT
      ? "ios"
      : ANDROID_BETA
        ? "android"
        : "none";

/** True once at least one phone beta is open for downloads. */
export const HAS_PHONE_BETA = PHONE_BETA_STATE !== "none";
