import { useState } from "react";
import {
  Avatar,
  Button,
  Dialog,
  Flex,
  Heading,
  IconButton,
  Link,
  Text,
  TextField,
} from "@radix-ui/themes";
import { Cross2Icon, EyeClosedIcon, EyeOpenIcon } from "@radix-ui/react-icons";

// Собрано через finam-design-system composeUi (Design Brief → Composition → TSX),
// поверх добавлены состояния: открытие/закрытие модалки, глазок пароля, валидация.
export function App() {
  const [open, setOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setErrors({});
      setShowPassword(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};
    if (!email.trim()) {
      nextErrors.email = "Введите email";
    } else if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      nextErrors.email = "Проверьте формат email";
    }
    if (!password) {
      nextErrors.password = "Введите пароль";
    }
    setErrors(nextErrors);
    if (!nextErrors.email && !nextErrors.password) {
      handleOpenChange(false);
    }
  };

  return (
    <Flex
      direction="column"
      align="center"
      justify="center"
      gap="6"
      minHeight="100vh"
      px="4"
    >
      <Avatar
        src="/lock-illustration.png"
        alt="Замок с паролем"
        fallback="🔒"
        size="8"
        radius="none"
        color="gray"
        variant="soft"
        style={{ background: "transparent" }}
      />
      <Flex
        direction="column"
        align="center"
        gap="2"
        maxWidth="360px"
        style={{ textAlign: "center" }}
      >
        <Heading size="7">
          {open ? "Требуется вход в систему" : "Вход в систему"}
        </Heading>
        <Text size="4" color="gray">
          Чтобы использовать каталог нужно войти или зарегистрироваться
        </Text>
      </Flex>

      <Flex direction="column" align="center" gap="4" width="360px">
        <Dialog.Root open={open} onOpenChange={handleOpenChange}>
          <Dialog.Trigger>
            <Button size="3" style={{ width: "100%" }}>
              Вход в систему
            </Button>
          </Dialog.Trigger>

          <Dialog.Content maxWidth="456px" aria-describedby={undefined}>
            <Flex justify="end">
              <Dialog.Close>
                <IconButton
                  variant="ghost"
                  color="gray"
                  aria-label="Закрыть окно входа"
                >
                  <Cross2Icon width="18" height="18" />
                </IconButton>
              </Dialog.Close>
            </Flex>
            <Dialog.Title size="6" mb="4">
              Войти
            </Dialog.Title>

            <form onSubmit={handleSubmit} noValidate>
              <Flex direction="column" gap="4">
                <Flex direction="column" gap="1">
                  <Text as="label" size="2" weight="medium" htmlFor="email">
                    Email{" "}
                    <Text color="red" aria-hidden>
                      *
                    </Text>
                  </Text>
                  <TextField.Root
                    id="email"
                    type="email"
                    size="3"
                    placeholder="Введите ваш Email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    color={errors.email ? "red" : undefined}
                    aria-invalid={errors.email ? true : undefined}
                  />
                  {errors.email && (
                    <Text size="1" color="red">
                      {errors.email}
                    </Text>
                  )}
                </Flex>

                <Flex direction="column" gap="1">
                  <Text as="label" size="2" weight="medium" htmlFor="password">
                    Пароль{" "}
                    <Text color="red" aria-hidden>
                      *
                    </Text>
                  </Text>
                  <TextField.Root
                    id="password"
                    type={showPassword ? "text" : "password"}
                    size="3"
                    placeholder="Введите пароль"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    color={errors.password ? "red" : undefined}
                    aria-invalid={errors.password ? true : undefined}
                  >
                    <TextField.Slot side="right">
                      <IconButton
                        type="button"
                        variant="ghost"
                        color="gray"
                        aria-label={
                          showPassword ? "Скрыть пароль" : "Показать пароль"
                        }
                        onClick={() => setShowPassword((value) => !value)}
                      >
                        {showPassword ? <EyeOpenIcon /> : <EyeClosedIcon />}
                      </IconButton>
                    </TextField.Slot>
                  </TextField.Root>
                  {errors.password && (
                    <Text size="1" color="red">
                      {errors.password}
                    </Text>
                  )}
                </Flex>

                <Text size="1" color="gray">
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
                  <Button type="submit" size="3">
                    Войти
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    color="gray"
                    size="3"
                  >
                    Зарегистрироваться
                  </Button>
                </Flex>
              </Flex>
            </form>
          </Dialog.Content>
        </Dialog.Root>

        <Button variant="ghost" size="3">
          Зарегистрироваться
        </Button>
      </Flex>
    </Flex>
  );
}
