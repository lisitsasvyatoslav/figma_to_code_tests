import { useState } from "react";
import { Flex } from "@radix-ui/themes";
import { StartCard } from "./StartCard";
import { LoginModal } from "./LoginModal";

export function App() {
  const [open, setOpen] = useState(false);

  return (
    <Flex
      align="center"
      justify="center"
      style={{ minHeight: "100vh", background: "var(--color-background)" }}
    >
      <StartCard onOpen={() => setOpen(true)} />
      <LoginModal open={open} onOpenChange={setOpen} />
    </Flex>
  );
}
