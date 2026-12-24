// The host's songs start by themselves once everyone is ready, but browsers
// only allow sound after a gesture. Keep one context for the whole party and
// unlock it from the host's own clicks; iOS would otherwise block each new song.
let shared = null;
export function partyAudioContext() {
  if (!shared || shared.state === "closed")
    shared = new (window.AudioContext || window.webkitAudioContext)();
  return shared;
}
export function unlockPartyAudio() {
  try {
    void partyAudioContext()
      .resume()
      .catch(() => {});
  } catch {
    /* The player reports the problem when a song actually starts. */
  }
}
export function releasePartyAudio() {
  const context = shared;
  shared = null;
  void context?.close().catch(() => {});
}
