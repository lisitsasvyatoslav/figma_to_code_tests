"use client";

import { useState } from "react";
import {
  Avatar,
  Button,
  Card,
  Dialog,
  Flex,
  Heading,
  IconButton,
  Link,
  Text,
  TextField,
} from "@radix-ui/themes";
import { DismissIcon, EyeIcon, EyeSlashIcon } from "./icons";

// Собрано через finam-design-system MCP (composeUi), guidanceRevision 96423dec3e9785ac.
// Исправления по Do/Don't портала: в модалке одна primary-кнопка («Войти»),
// «Зарегистрироваться» — второстепенная outline; у полей — связанные подписи (aria-label).

export function LoginPrototype() {
  const [modalOpen, setModalOpen] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <Flex direction="column" align="center" justify="center" gap="3" style={{ minHeight: "100vh" }}>
      <Card variant="surface" style={{ width: 520 }}>
        <Flex direction="column" align="center" gap="7" px="9" py="8">
          <Flex direction="column" align="center" gap="4" style={{ width: 360 }}>
            <Avatar
              src="/lock-illustration.png"
              alt="Замок с паролем"
              size="9"
              color="blue"
              variant="soft"
              fallback=""
              style={{ background: "transparent" }}
            />
            <Heading size="7" align="center">
              Вход в систему
            </Heading>
            <Text size="4" align="center">
              Чтобы использовать каталог нужно войти или зарегистрироваться
            </Text>
          </Flex>

          <Flex direction="column" gap="3" style={{ width: 360 }}>
            <Button variant="solid" size="3" onClick={() => setModalOpen(true)}>
              Вход в систему
            </Button>
            <Button variant="ghost" size="3" onClick={() => {}}>
              Зарегистрироваться
            </Button>
          </Flex>
        </Flex>
      </Card>

      <Dialog.Root open={modalOpen} onOpenChange={setModalOpen}>
        <Dialog.Content maxWidth="456px" style={{ borderRadius: 16, padding: "40px 48px" }}>
          <Flex justify="end">
            <Dialog.Close>
              <IconButton variant="ghost" color="gray" aria-label="Закрыть">
                <DismissIcon />
              </IconButton>
            </Dialog.Close>
          </Flex>

          <Dialog.Title size="5" mb="4">
            Войти
          </Dialog.Title>

          <Flex direction="column" gap="4">
            <TextField.Root
              size="3"
              placeholder="Введите ваш Email"
              type="email"
              aria-label="Email"
            />
            <TextField.Root
              size="3"
              placeholder="Введите пароль"
              type={passwordVisible ? "text" : "password"}
              aria-label="Пароль"
            >
              <TextField.Slot side="right">
                <IconButton
                  variant="ghost"
                  color="gray"
                  size="1"
                  onClick={() => setPasswordVisible((v) => !v)}
                  aria-label={passwordVisible ? "Скрыть пароль" : "Показать пароль"}
                >
                  {passwordVisible ? <EyeIcon /> : <EyeSlashIcon />}
                </IconButton>
              </TextField.Slot>
            </TextField.Root>
          </Flex>

          <Text size="1" color="gray" mt="4" as="p">
            Нажимая «Войти», вы принимаете условия{" "}
            <Link size="1" href="#">
              соглашения
            </Link>{" "}
            и{" "}
            <Link size="1" href="#">
              политики конфиденциальности
            </Link>{" "}
            и подтверждаете, что проинформированы об{" "}
            <Link size="1" href="#">
              условиях договора инвестконсультирования
            </Link>{" "}
            и{" "}
            <Link size="1" href="#">
              регламента брокерского обслуживания
            </Link>
          </Text>

          <Flex direction="column" gap="3" mt="4">
            <Button variant="solid" size="3" style={{ width: "100%" }}>
              Войти
            </Button>
            <Button variant="outline" size="3" style={{ width: "100%" }}>
              Зарегистрироваться
            </Button>
          </Flex>
        </Dialog.Content>
      </Dialog.Root>
    </Flex>
  );
}
