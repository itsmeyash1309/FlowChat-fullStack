import { useEffect, useState } from "react";

export default function FadeIn({ children }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <div
      className={`transition-opacity duration-800 ease-in-out ${
        visible ? "opacity-100" : "opacity-20"
      }`}
    >
      {children}
    </div>
  );
}
