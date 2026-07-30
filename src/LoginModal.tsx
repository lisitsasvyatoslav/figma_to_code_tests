// Модалка логина.
// UI-компоненты (Dialog, TextField, Text, Button) — из вывода composeUi (finam-design-system).
// Исправление по Do/Don't: главное действие «Войти» — solid, «Зарегистрироваться» — вторичная
// (в макете обе были сплошными синими = две primary в одной модалке).
// Добавлены: контролируемое открытие, крестик/Esc/оверлей на закрытие, переключатель видимости пароля.
import { useState } from "react";
import { Button, Dialog, Flex, IconButton, Text, TextField } from "@radix-ui/themes";
import { EyeGlyph, PhoneGlyph } from "./icons";

export function LoginModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Content maxWidth="456px">
        <Flex direction="column" gap="5">
          <Flex justify="between" align="center">
            <Dialog.Title size="6" mb="0">
              Войти
            </Dialog.Title>
            <Dialog.Close>
              <IconButton variant="ghost" color="gray" aria-label="Закрыть">
                <CloseGlyph />
              </IconButton>
            </Dialog.Close>
          </Flex>

          <Flex direction="column" gap="3">
            <TextField.Root placeholder="Введите ваш телефон" type="tel" size="3">
              <TextField.Slot>
                <PhoneGlyph />
              </TextField.Slot>
            </TextField.Root>

            <TextField.Root
              placeholder="Введите пароль"
              type={showPassword ? "text" : "password"}
              size="3"
            >
              <TextField.Slot side="right">
                <IconButton
                  variant="ghost"
                  color="gray"
                  aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  <EyeGlyph off={showPassword} />
                </IconButton>
              </TextField.Slot>
            </TextField.Root>
          </Flex>

          <Text size="1" color="gray">
            Нажимая «Войти», вы принимаете условия соглашения и политики
            конфиденциальности и подтверждаете, что проинформированы об условиях
            договора инвестконсультирования и регламента брокерского обслуживания
          </Text>

          <Flex direction="column" gap="3">
            <Button size="3" variant="solid" style={{ height: 48 }}>
              Войти
            </Button>
            <Button size="3" variant="soft" color="gray" style={{ height: 48 }}>
              Зарегистрироваться
            </Button>
          </Flex>
        </Flex>
      </Dialog.Content>
    </Dialog.Root>
  );
}

function CloseGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
