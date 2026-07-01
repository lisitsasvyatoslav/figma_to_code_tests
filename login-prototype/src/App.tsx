import { useState } from "react";
import {
  Button,
  Dialog,
  Flex,
  Heading,
  IconButton,
  Text,
  TextField,
} from "@radix-ui/themes";
import passUrl from "./assets/pass.svg";
import { CrossIcon, EyeIcon, EyeSlashIcon } from "./icons";

export default function App() {
  const [open, setOpen] = useState(false);
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="page">
      {/* ----- Start point: centered login prompt ----- */}
      <Flex direction="column" align="center" gap="7" style={{ width: 360 }}>
        <Flex direction="column" align="center" gap="4">
          <img src={passUrl} width={140} height={140} alt="Пароль" />
          <Flex direction="column" align="center" gap="4">
            <Heading size="7" weight="bold" align="center">
              Вход в систему
            </Heading>
            <Text size="4" weight="medium" align="center">
              Чтобы использовать каталог нужно войти или зарегистрироваться
            </Text>
          </Flex>
        </Flex>

        <Flex direction="column" gap="3" width="100%">
          <Button className="cta" size="3" onClick={() => setOpen(true)}>
            Вход в систему
          </Button>
          <Button
            className="cta"
            size="3"
            variant="ghost"
            onClick={() => setOpen(true)}
          >
            Зарегистрироваться
          </Button>
        </Flex>
      </Flex>

      {/* ----- Modal: sign-in form ----- */}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Content
          className="login-modal"
          maxWidth="456px"
          aria-describedby={undefined}
        >
          <Flex direction="column" gap="6">
            <Flex direction="column" gap="5">
              <Flex direction="column" gap="1">
                <Flex justify="end">
                  <Dialog.Close>
                    <IconButton
                      variant="ghost"
                      color="gray"
                      aria-label="Закрыть"
                    >
                      <CrossIcon />
                    </IconButton>
                  </Dialog.Close>
                </Flex>
                <Dialog.Title size="6" weight="bold" mb="0">
                  Войти
                </Dialog.Title>
              </Flex>

              <Flex direction="column" gap="4">
                <TextField.Root
                  className="login-field"
                  size="3"
                  type="tel"
                  placeholder="Введите ваш телефон"
                />
                <TextField.Root
                  className="login-field"
                  size="3"
                  type={showPass ? "text" : "password"}
                  placeholder="Введите пароль"
                >
                  <TextField.Slot side="right">
                    <IconButton
                      variant="ghost"
                      color="gray"
                      onClick={() => setShowPass((v) => !v)}
                      aria-label={showPass ? "Скрыть пароль" : "Показать пароль"}
                    >
                      {showPass ? <EyeIcon /> : <EyeSlashIcon />}
                    </IconButton>
                  </TextField.Slot>
                </TextField.Root>
              </Flex>
            </Flex>

            <Flex direction="column" gap="4">
              <Text as="p" className="legal">
                Нажимая «Войти», вы принимаете условия{" "}
                <a href="#">соглашения</a> и{" "}
                <a href="#">политики конфиденциальности</a> и подтверждаете, что
                проинформированы об{" "}
                <a href="#">условиях договора инвестконсультирования</a> и{" "}
                <a href="#">регламента брокерского обслуживания</a>
              </Text>

              <Flex direction="column" gap="3">
                <Button className="cta" size="3" onClick={() => setOpen(false)}>
                  Войти
                </Button>
                <Button className="cta" size="3" variant="ghost">
                  Зарегистрироваться
                </Button>
              </Flex>
            </Flex>
          </Flex>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  );
}
