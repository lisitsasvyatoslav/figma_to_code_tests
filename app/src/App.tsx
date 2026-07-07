import { useState } from "react";
import {
  Theme,
  Flex,
  Text,
  Heading,
  Link,
  Button,
  Dialog,
  TextField,
  IconButton,
} from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";

function AuthGate() {
  const [open, setOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Flex direction="column" align="center" justify="center" gap="6" className="auth-gate">
      <Text size="9">🔒</Text>

      <Flex direction="column" align="center" gap="2">
        <Heading size="7" weight="bold" as="h1">
          Вход в систему
        </Heading>
        <Text size="4" color="gray" as="p">
          Чтобы использовать каталог нужно войти или зарегистрироваться
        </Text>
      </Flex>

      <Flex direction="column" align="center" gap="3">
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger>
            <Button variant="solid" size="3">
              Вход в систему
            </Button>
          </Dialog.Trigger>

          <Dialog.Content size="3" maxWidth="480px">
            <Flex direction="row" align="center" justify="between" mb="4">
              <Dialog.Title size="5" mb="0">
                Войти
              </Dialog.Title>
              <Dialog.Close>
                <Button variant="ghost" color="gray" size="2">
                  ✕
                </Button>
              </Dialog.Close>
            </Flex>

            <Flex direction="column" gap="4">
              <Flex direction="column" gap="1">
                <Text as="label" htmlFor="phone" size="2" weight="medium">
                  Телефон *
                </Text>
                <TextField.Root
                  id="phone"
                  size="3"
                  type="tel"
                  placeholder="Введите ваш телефон"
                  required
                />
              </Flex>

              <Flex direction="column" gap="1">
                <Text as="label" htmlFor="password" size="2" weight="medium">
                  Пароль *
                </Text>
                <TextField.Root
                  id="password"
                  size="3"
                  placeholder="Введите пароль"
                  required
                  type={showPassword ? "text" : "password"}
                >
                  <TextField.Slot side="right">
                    <IconButton
                      variant="ghost"
                      color="gray"
                      size="1"
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
                    >
                      {showPassword ? "🙈" : "👁"}
                    </IconButton>
                  </TextField.Slot>
                </TextField.Root>
              </Flex>

              <Text size="1" color="gray" className="auth-gate__legal">
                Нажимая «Войти», вы принимаете условия{" "}
                <Link href="#" size="1">
                  соглашения
                </Link>{" "}
                и{" "}
                <Link href="#" size="1">
                  политики конфиденциальности
                </Link>{" "}
                и подтверждаете, что проинформированы об{" "}
                <Link href="#" size="1">
                  условиях договора инвестконсультирования
                </Link>{" "}
                и{" "}
                <Link href="#" size="1">
                  регламента брокерского обслуживания
                </Link>
              </Text>

              <Flex direction="column" gap="3">
                <Button variant="solid" size="3" type="submit">
                  Войти
                </Button>
                <Button variant="outline" size="3" onClick={() => setOpen(false)}>
                  Зарегистрироваться
                </Button>
              </Flex>
            </Flex>
          </Dialog.Content>
        </Dialog.Root>

        <Link size="3" href="#">
          Зарегистрироваться
        </Link>
      </Flex>
    </Flex>
  );
}

export default function App() {
  return (
    <Theme accentColor="indigo">
      <AuthGate />
    </Theme>
  );
}
