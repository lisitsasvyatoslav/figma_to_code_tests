import { useState } from 'react'
import {
  Box,
  Button,
  Dialog,
  Flex,
  Heading,
  IconButton,
  Text,
  TextField,
} from '@radix-ui/themes'
import passIcon from './assets/pass.svg'
import { CloseIcon, EyeIcon, EyeSlashIcon } from './icons'

function SignInDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (v: boolean) => void
}) {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Content style={{ maxWidth: 456, borderRadius: 20 }} size="4">
        <Flex direction="column" gap="5">
          {/* Заголовок + крестик */}
          <Flex justify="between" align="start">
            <Dialog.Title mb="0" size="6" weight="bold">
              Войти
            </Dialog.Title>
            <Dialog.Close>
              <IconButton variant="ghost" color="gray" aria-label="Закрыть">
                <CloseIcon />
              </IconButton>
            </Dialog.Close>
          </Flex>

          {/* Поля */}
          <Flex direction="column" gap="3">
            <TextField.Root
              size="3"
              type="tel"
              placeholder="Введите ваш телефон"
            />
            <TextField.Root
              size="3"
              type={showPassword ? 'text' : 'password'}
              placeholder="Введите пароль"
            >
              <TextField.Slot side="right">
                <IconButton
                  size="2"
                  variant="ghost"
                  color="gray"
                  aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? <EyeIcon size={20} /> : <EyeSlashIcon size={20} />}
                </IconButton>
              </TextField.Slot>
            </TextField.Root>
          </Flex>

          {/* Соглашение */}
          <Text as="p" className="agreement" mt="1">
            Нажимая «Войти», вы принимаете условия{' '}
            <a href="#" onClick={(e) => e.preventDefault()}>
              соглашения
            </a>{' '}
            и{' '}
            <a href="#" onClick={(e) => e.preventDefault()}>
              политики конфиденциальности
            </a>{' '}
            и подтверждаете, что проинформированы об{' '}
            <a href="#" onClick={(e) => e.preventDefault()}>
              условиях договора инвестконсультирования
            </a>{' '}
            и{' '}
            <a href="#" onClick={(e) => e.preventDefault()}>
              регламента брокерского обслуживания
            </a>
          </Text>

          {/* Кнопки */}
          <Flex direction="column" gap="3">
            <Button size="3" variant="solid" style={{ width: '100%' }}>
              Войти
            </Button>
            <Button size="3" variant="soft" style={{ width: '100%' }}>
              Зарегистрироваться
            </Button>
          </Flex>
        </Flex>
      </Dialog.Content>
    </Dialog.Root>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <Flex align="center" justify="center" style={{ minHeight: '100vh' }} p="4">
      <Flex direction="column" align="center" gap="6" style={{ width: 360 }}>
        {/* Шапка: иконка + тексты */}
        <Flex direction="column" align="center" gap="4">
          <img src={passIcon} alt="" className="pass-icon" />
          <Flex direction="column" align="center" gap="2">
            <Heading as="h1" size="7" weight="bold" align="center">
              {open ? 'Требуется вход в систему' : 'Вход в систему'}
            </Heading>
            <Text as="p" size="4" weight="medium" align="center">
              Чтобы использовать каталог нужно войти или зарегистрироваться
            </Text>
          </Flex>
        </Flex>

        {/* Кнопки */}
        <Flex direction="column" align="center" gap="3" style={{ width: '100%' }}>
          <Button
            size="3"
            variant="solid"
            style={{ width: '100%' }}
            onClick={() => setOpen(true)}
          >
            Вход в систему
          </Button>
          <Button
            size="3"
            variant="ghost"
            style={{ width: '100%' }}
            onClick={() => setOpen(true)}
          >
            Зарегистрироваться
          </Button>
        </Flex>
      </Flex>

      <SignInDialog open={open} onOpenChange={setOpen} />
    </Flex>
  )
}
