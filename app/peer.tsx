import { useVideo, HMSPeer } from "@100mslive/react-sdk";

type PeerProps = {
  peer: HMSPeer;
};

function Peer({ peer }: PeerProps) {
  const { videoRef } = useVideo({
    trackId: peer.videoTrack,
  });

  return (
    <div className="peer-container">
      <video
        ref={videoRef}
        className={`peer-video ${peer.isLocal ? "local" : ""}`}
        autoPlay
        muted={peer.isLocal} // only mute local video
        playsInline
      />
      <div className="peer-name">
        {peer.name} {peer.isLocal ? "(You)" : ""}
      </div>
    </div>
  );
}

export default Peer;
