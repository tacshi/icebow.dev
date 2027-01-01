export const REPOSITORY = "https://github.com/tacshi/Icebow";
export const RELEASES = `${REPOSITORY}/releases`;
export const ISSUES = `${REPOSITORY}/issues`;
export const LINUX_HOST_INSTALL =
  "curl -fsSL https://raw.githubusercontent.com/tacshi/Icebow/main/scripts/install-host.sh | sh";

/** The public TestFlight link, once Apple has approved the beta. */
export const TESTFLIGHT: string | undefined = undefined;

/** Whether the latest release has the Android beta's file. */
export const ANDROID_BETA = false;

/** True once at least one phone beta is open for downloads. */
export const HAS_PHONE_BETA = Boolean(TESTFLIGHT || ANDROID_BETA);
