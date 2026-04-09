import useOnlineStatus from "./_components/useOnlineStatus";

export default function UseOnlineStatus() {
  const isOnline = useOnlineStatus();

  return <h1>{isOnline ? "✅ Online" : "❌ Disconnected"}</h1>;
}
