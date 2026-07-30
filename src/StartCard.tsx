// Стартовая карточка входа.
// UI-компоненты (Card, Avatar, Heading, Text, Button) — из вывода composeUi (finam-design-system).
// Добавлены только layout-примитивы (Flex) для отступов макета и обработчики кликов.
import { Avatar, Button, Card, Flex, Heading, Text } from "@radix-ui/themes";
import { LockGlyph } from "./icons";

export function StartCard({ onOpen }: { onOpen: () => void }) {
  return (
    <Card variant="surface" style={{ width: 520 }}>
      <Flex direction="column" align="center" gap="6" style={{ padding: "48px 80px" }}>
        <Flex direction="column" align="center" gap="4">
          <Avatar
            size="8"
            radius="full"
            color="blue"
            variant="soft"
            src=""
            alt="Вход в систему"
            fallback={<LockGlyph />}
          />
          <Flex direction="column" align="center" gap="2">
            <Heading size="7" align="center" weight="bold">
              Вход в систему
            </Heading>
            <Text size="4" align="center" color="gray">
              Чтобы использовать каталог нужно войти или зарегистрироваться
            </Text>
          </Flex>
        </Flex>

        <Flex direction="column" gap="3" width="100%">
          <Button size="3" variant="solid" onClick={onOpen} style={{ height: 48 }}>
            Вход в систему
          </Button>
          <Button
            size="3"
            variant="outline"
            color="gray"
            onClick={onOpen}
            style={{ height: 48 }}
          >
            Зарегистрироваться
          </Button>
        </Flex>
      </Flex>
    </Card>
  );
}
