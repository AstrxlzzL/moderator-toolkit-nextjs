import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Checking suspicious avatars</h1>
      <p>A toolkit page for moderators handling sock puppets and scam accounts.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Check your forum's rules before acting on a match.</small></p>
    </main>
  );
}
