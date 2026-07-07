"use client";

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
import passIcon from "./assets/pass-x80.svg";
import dismissIcon from "./assets/dismiss.svg";
import eyeSlashIcon from "./assets/eye-slash.svg";

export function SigninExp2() {
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Пароль всегда скрыт при повторном открытии модалки
  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) setShowPassword(false);
  }

  return (
    <Flex className="page" direction="column" align="center" justify="center">
      <Flex direction="column" align="center" gap="7" width="360px">
        <Flex direction="column" align="center" gap="4">
          <Avatar
            className="lock-icon"
            src={passIcon}
            alt="Замок с паролем"
            fallback=""
            radius="none"
          />
          <Flex direction="column" align="center" gap="4">
            <Heading size="7" align="center">
              {open ? "Требуется вход в систему" : "Вход в систему"}
            </Heading>
            <Text size="4" weight="medium" align="center">
              Чтобы использовать каталог нужно войти или зарегистрироваться
            </Text>
          </Flex>
        </Flex>

        <Flex direction="column" gap="3" width="100%">
          <Dialog.Root open={open} onOpenChange={handleOpenChange}>
            <Dialog.Trigger>
              <Button size="4" variant="solid">
                {open ? "Войти" : "Вход в систему"}
              </Button>
            </Dialog.Trigger>

            <Dialog.Content className="signin-dialog" maxWidth="456px">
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
                          <img src={dismissIcon} alt="" width={24} height={24} />
                        </IconButton>
                      </Dialog.Close>
                    </Flex>
                    <Dialog.Title size="6" mb="0">
                      Войти
                    </Dialog.Title>
                  </Flex>

                  <Flex direction="column" gap="4">
                    <TextField.Root
                      className="big-field"
                      size="3"
                      type="tel"
                      placeholder="Введите ваш телефон"
                      aria-label="Телефон"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                    <TextField.Root
                      className="big-field"
                      size="3"
                      type={showPassword ? "text" : "password"}
                      placeholder="Введите пароль"
                      aria-label="Пароль"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    >
                      <TextField.Slot side="right">
                        <IconButton
                          variant="ghost"
                          color="gray"
                          aria-label={
                            showPassword ? "Скрыть пароль" : "Показать пароль"
                          }
                          onClick={() => setShowPassword((v) => !v)}
                        >
                          <img
                            src={eyeSlashIcon}
                            alt=""
                            width={24}
                            height={24}
                            className={showPassword ? "eye-active" : undefined}
                          />
                        </IconButton>
                      </TextField.Slot>
                    </TextField.Root>
                  </Flex>
                </Flex>

                <Flex direction="column" gap="4">
                  <Text size="1" color="gray">
                    Нажимая «Войти», вы принимаете условия{" "}
                    <Link
                      href="https://www.finam.ru/"
                      target="_blank"
                      color="blue"
                      underline="always"
                      size="1"
                    >
                      соглашения
                    </Link>{" "}
                    и{" "}
                    <Link
                      href="https://www.finam.ru/"
                      target="_blank"
                      color="blue"
                      underline="always"
                      size="1"
                    >
                      политики конфиденциальности
                    </Link>{" "}
                    и подтверждаете, что проинформированы об{" "}
                    <Link
                      href="https://www.finam.ru/"
                      target="_blank"
                      color="blue"
                      underline="always"
                      size="1"
                    >
                      условиях договора инвестконсультирования
                    </Link>{" "}
                    и{" "}
                    <Link
                      href="https://www.finam.ru/"
                      target="_blank"
                      color="blue"
                      underline="always"
                      size="1"
                    >
                      регламента брокерского обслуживания
                    </Link>
                  </Text>

                  <Flex direction="column" gap="3">
                    {/* Одна visually primary — «Войти» (правило дизайн-системы). */}
                    <Button size="4" variant="solid">
                      Войти
                    </Button>
                    {/* В макете здесь вторая solid-синяя кнопка (bad pattern);
                        по правилам модалки снижена до вторичной soft. */}
                    <Button size="4" variant="soft" color="gray">
                      Зарегистрироваться
                    </Button>
                  </Flex>
                </Flex>
              </Flex>
            </Dialog.Content>
          </Dialog.Root>

          <Button size="4" variant="ghost">
            Зарегистрироваться
          </Button>
        </Flex>
      </Flex>
    </Flex>
  );
}
