import { useState } from "react";
import {
  Button,
  Dialog,
  Flex,
  Heading,
  IconButton,
  Link,
  Text,
  TextField,
} from "@radix-ui/themes";
import passIcon from "./assets/pass-x80.svg";
import dismissIcon from "./assets/dismiss.svg";
import eyeSlashIcon from "./assets/eye-slash.svg";
import eyeOpenIcon from "./assets/eye-open.svg";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <Flex align="center" justify="center" style={{ minHeight: "100vh" }}>
      {/* Form: gap 40 между блоком заголовка и кнопками */}
      <Flex direction="column" align="center" gap="7">
        {/* Heading: иконка → тексты, gap 16 */}
        <Flex direction="column" align="center" gap="4">
          <img src={passIcon} width={140} height={140} alt="Пароль под замком" />
          <Flex direction="column" align="center" gap="4" width="360px">
            <Heading size="7" align="center">
              {modalOpen ? "Требуется вход в систему" : "Вход в систему"}
            </Heading>
            <Text size="4" weight="medium" align="center">
              Чтобы использовать каталог нужно войти или зарегистрироваться
            </Text>
          </Flex>
        </Flex>

        {/* Buttons: ширина 360, gap 12 */}
        <Flex direction="column" gap="3" width="360px">
          <Dialog.Root
            open={modalOpen}
            onOpenChange={(open) => {
              setModalOpen(open);
              if (!open) setPasswordVisible(false);
            }}
          >
            <Dialog.Trigger>
              <Button size="3" className="signin-btn">
                Войти
              </Button>
            </Dialog.Trigger>

            <Dialog.Content maxWidth="456px" className="signin-modal" aria-describedby={undefined}>
              {/* Header: крестик справа, затем заголовок, отступ снизу 8 */}
              <Flex direction="column" gap="1" pb="2">
                <Flex justify="end">
                  <Dialog.Close>
                    <IconButton variant="ghost" color="gray" aria-label="Закрыть">
                      <img src={dismissIcon} width={24} height={24} alt="" />
                    </IconButton>
                  </Dialog.Close>
                </Flex>
                <Dialog.Title size="6" mb="0">
                  Войти
                </Dialog.Title>
              </Flex>

              <Flex direction="column" gap="6" mt="4">
                {/* Fields: gap 16 */}
                <Flex direction="column" gap="4">
                  <TextField.Root
                    size="3"
                    type="email"
                    placeholder="Введите ваш Email"
                    className="signin-field"
                  />
                  <TextField.Root
                    size="3"
                    type={passwordVisible ? "text" : "password"}
                    placeholder="Введите пароль"
                    className="signin-field"
                  >
                    <TextField.Slot side="right">
                      <IconButton
                        variant="ghost"
                        color="gray"
                        aria-label={passwordVisible ? "Скрыть пароль" : "Показать пароль"}
                        onClick={() => setPasswordVisible((v) => !v)}
                      >
                        <img
                          src={passwordVisible ? eyeOpenIcon : eyeSlashIcon}
                          width={24}
                          height={24}
                          alt=""
                        />
                      </IconButton>
                    </TextField.Slot>
                  </TextField.Root>
                </Flex>

                {/* Юридический текст + кнопки: gap 16 */}
                <Flex direction="column" gap="4">
                  <Text className="legal-text" style={{ color: "#55657c" }}>
                    Нажимая «Войти», вы принимаете условия{" "}
                    <Link
                      href="https://www.finam.ru/documents/offers/ft/ua/"
                      target="_blank"
                      underline="always"
                    >
                      соглашения
                    </Link>{" "}
                    и{" "}
                    <Link
                      href="https://www.finam.ru/documents/offers/ft/pp/"
                      target="_blank"
                      underline="always"
                    >
                      политики конфиденциальности
                    </Link>{" "}
                    и подтверждаете, что проинформированы об{" "}
                    <Link
                      href="https://zaoik.finam.ru/invest-advisor/risks/"
                      target="_blank"
                      underline="always"
                    >
                      условиях договора инвестконсультирования
                    </Link>{" "}
                    и{" "}
                    <Link
                      href="https://zaoik.finam.ru/broker/regulations/"
                      target="_blank"
                      underline="always"
                    >
                      регламента брокерского обслуживания
                    </Link>
                  </Text>

                  {/* Buttons модалки: gap 12 */}
                  <Flex direction="column" gap="3">
                    <Button size="3" className="signin-btn" onClick={() => setModalOpen(false)}>
                      Войти
                    </Button>
                    <Button size="3" variant="ghost" className="signin-btn">
                      Зарегистрироваться
                    </Button>
                  </Flex>
                </Flex>
              </Flex>
            </Dialog.Content>
          </Dialog.Root>

          <Button size="3" variant="ghost" className="signin-btn">
            Зарегистрироваться
          </Button>
        </Flex>
      </Flex>
    </Flex>
  );
}
