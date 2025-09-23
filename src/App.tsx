import { useState } from "react";
import BootScreen from "./components/util/BootScreen";

export default function App() {
  const [bootDone, setBootDone] = useState(false);

  if (!bootDone) {
    return <BootScreen onFinish={() => setBootDone(true)} />;
  }

  // Aquí luego podrías mostrar tu escritorio o dashboard
  return null;
}
