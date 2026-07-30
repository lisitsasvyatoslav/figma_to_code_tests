import { useState } from "react";
import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Flex,
  Grid,
  Heading,
  HoverCard,
  IconButton,
  Link,
  Section,
  Separator,
  TabNav,
  Tabs,
  Text,
} from "@radix-ui/themes";
import { CHOOSE_CARDS, CHOOSE_TABS, FAQ_ITEMS, type ChooseCard } from "./content";

const PRODUCTS_NAV = [
  "Компании и рынки",
  "Инвестиции",
  "Премиум",
  "Автоследование",
  "Банк",
  "Форекс",
  "Обучение",
  "Группа «Финам»",
];

const MAIN_NAV = [
  "Про рынок",
  "Инструменты анализа",
  "Календарь",
  "Рынок облигаций",
  "Аналитика",
  "AI-скринер",
  "Pre-IPO",
];

const POPULAR_CARDS = [
  {
    price: "1000 ₽",
    description: "За первое пополнение счета на сумму от 30 тыс рублей",
    image: "/assets/popular-1.png",
  },
  { price: "500 ₽", description: "За участие в IBO", image: "/assets/popular-2.png" },
  {
    price: "500 ₽",
    description: "За подключение к стратегиям автоследования",
    image: "/assets/popular-3.png",
  },
  {
    price: "300 ₽",
    description: "За использование сервиса «Финам AI-скринер»",
    image: "/assets/popular-4.png",
  },
];

const BENEFIT_CARDS = [
  { title: "1 бонус = 1 рубль", subtitle: "Выгодный курс", icon: "/assets/coin-1.png" },
  { title: "3 000 бонусов", subtitle: "В каждом квартале", icon: "/assets/coin-2.png" },
  { title: "До 12 000 бонусов", subtitle: "В год", icon: "/assets/coin-3.png" },
];

function InfoTooltip({ text }: { text: string }) {
  return (
    <HoverCard.Root openDelay={100} closeDelay={100}>
      <HoverCard.Trigger>
        <IconButton
          variant="ghost"
          color="gray"
          size="1"
          className="info-trigger"
          aria-label="Дополнительная информация"
        >
          <img src="/assets/icon-info.png" alt="" width={20} height={20} />
        </IconButton>
      </HoverCard.Trigger>
      <HoverCard.Content size="1" className="tooltip-dark" side="top">
        <Text size="1">{text}</Text>
      </HoverCard.Content>
    </HoverCard.Root>
  );
}

function ChooseCardView({ card }: { card: ChooseCard }) {
  return (
    <Card size="3" className={`choose-card tint-${card.tint}`}>
      <Flex justify="between" gap="4" className="choose-inner">
        <Flex direction="column" justify="between" className="choose-text">
          <Flex direction="column" className="choose-desc">
            <Text size="3">{card.descriptionLines[0]}</Text>
            {card.descriptionLines[1] && (
              <Flex align="center" gap="1">
                <Text size="3">{card.descriptionLines[1]}</Text>
                {card.tooltip && <InfoTooltip text={card.tooltip} />}
              </Flex>
            )}
            {!card.descriptionLines[1] && card.tooltip && <InfoTooltip text={card.tooltip} />}
          </Flex>
          <Heading size="7" weight="medium">
            {card.price}
          </Heading>
        </Flex>
        <Box className="choose-img" style={{ backgroundImage: `url(${card.image})` }} />
      </Flex>
    </Card>
  );
}

export function FinamBonusLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <Box className="page">
      <Box className="site-header">
        <Container size="4">
          <Flex align="center" gap="6" className="header-inner">
            <img className="header-logo" src="/assets/logo.png" alt="Финам" />
            <Flex direction="column" className="header-nav" flexGrow="1">
              <Flex align="center" justify="between" className="header-row-top">
                <TabNav.Root size="1" className="products-nav">
                  {PRODUCTS_NAV.map((item, i) => (
                    <TabNav.Link key={item} href="#" active={i === 0}>
                      {item}
                    </TabNav.Link>
                  ))}
                </TabNav.Root>
                <Flex align="center" gap="2" className="header-utils">
                  <Button variant="ghost" color="gray" size="1" className="btn-on-dark">
                    <Text size="1">Контакты</Text>
                    <img src="/assets/icon-chevron-down-12.png" alt="" width={12} height={12} />
                  </Button>
                  <IconButton
                    variant="ghost"
                    color="gray"
                    size="2"
                    radius="full"
                    className="btn-on-dark"
                    aria-label="Переключить тему"
                  >
                    <img src="/assets/icon-theme.png" alt="" width={20} height={20} />
                  </IconButton>
                  <Separator orientation="vertical" size="1" className="sep-on-dark" />
                  <IconButton
                    variant="ghost"
                    color="gray"
                    size="2"
                    radius="full"
                    className="btn-on-dark"
                    aria-label="Все сервисы"
                  >
                    <img src="/assets/icon-services.png" alt="" width={16} height={16} />
                  </IconButton>
                  <Button variant="ghost" color="gray" size="1" className="btn-on-dark btn-login">
                    <Text size="1" weight="medium">
                      Войти
                    </Text>
                    <img src="/assets/icon-arrow-enter.png" alt="" width={19} height={18} />
                  </Button>
                </Flex>
              </Flex>
              <Flex align="center" justify="between" className="header-row-main">
                <TabNav.Root size="2" className="main-nav">
                  {MAIN_NAV.map((item) => (
                    <TabNav.Link key={item} href="#">
                      {item}
                    </TabNav.Link>
                  ))}
                </TabNav.Root>
                <Flex gap="2" className="header-ctas">
                  <Button size="2">Открыть счёт</Button>
                  <Button size="2" variant="soft" color="gray" className="btn-dark-alt">
                    Открыть демосчет
                  </Button>
                </Flex>
              </Flex>
            </Flex>
          </Flex>
        </Container>
      </Box>

      <Box className="hero">
        <Box className="hero-pic hero-pic-1" aria-hidden="true" />
        <Box className="hero-pic hero-pic-2" aria-hidden="true" />
        <Container size="4">
          <Flex direction="column" align="center" gap="6" className="hero-content">
            <Badge variant="soft" color="gray" size="1" className="hero-tag">
              Только для квалифицированных инвесторов
            </Badge>
            <Heading as="h1" size="9" weight="bold" className="hero-title">
              Участвуйте в программе лояльности «Финам Бонус»
            </Heading>
            <Text size="4" className="hero-subtitle">
              Мы подарим вам 500 приветственных бонусов! Пользуйтесь сервисами «Финама»,
              диверсифицируйте ваш портфель, активно торгуйте, а мы начислим за это вам бонусы и
              кешбэк за торговый оборот.
            </Text>
            <Flex gap="3" className="hero-ctas">
              <Button size="4">Зарегистрироваться</Button>
              <Button size="4" variant="soft" color="gray" className="btn-hero-secondary">
                Мои бонусы
              </Button>
            </Flex>
            <Text size="2" className="hero-note">
              Участие в программе «Финам Бонус» доступно только лицам старше 18 лет
            </Text>
          </Flex>
        </Container>
      </Box>

      <Section size="2">
        <Container size="4">
          <Grid columns="3" gap="5">
            {BENEFIT_CARDS.map((card) => (
              <Card size="3" className="benefit-card" key={card.title}>
                <Flex direction="column" gap="4" className="benefit-inner">
                  <Heading size="6" weight="bold">
                    {card.title}
                  </Heading>
                  <Text size="3">{card.subtitle}</Text>
                  <Flex align="end" justify="between" className="benefit-bottom">
                    <Button variant="soft" color="gray" size="2">
                      Смотреть курсы
                    </Button>
                    <img className="benefit-icon" src={card.icon} alt="" width={90} height={90} />
                  </Flex>
                </Flex>
              </Card>
            ))}
          </Grid>
        </Container>
      </Section>

      <Section size="2">
        <Container size="4">
          <Flex direction="column" align="center" gap="6">
            <Heading size="8" weight="medium">
              Популярные бонусы
            </Heading>
            <Grid columns="4" gap="5" className="popular-grid">
              {POPULAR_CARDS.map((card) => (
                <Card size="3" className="popular-card" key={card.price + card.description}>
                  <Flex direction="column" gap="3" className="popular-inner">
                    <Heading size="8" weight="medium">
                      {card.price}
                    </Heading>
                    <Text size="3">{card.description}</Text>
                    <Box
                      className="popular-img"
                      style={{ backgroundImage: `url(${card.image})` }}
                    />
                    <IconButton
                      variant="soft"
                      color="gray"
                      size="4"
                      className="popular-arrow"
                      aria-label="Подробнее о бонусе"
                    >
                      <img src="/assets/icon-chevron-right.png" alt="" width={8} height={15} />
                    </IconButton>
                  </Flex>
                </Card>
              ))}
            </Grid>
          </Flex>
        </Container>
      </Section>

      <Section size="2">
        <Container size="4">
          <Box className="how-card">
            <Flex direction="column" align="center" gap="8">
              <Heading size="8" weight="bold">
                Как получить 3000 бонусов
              </Heading>
              <Flex className="steps" gap="0">
                <Flex direction="column" align="center" gap="5" className="step">
                  <img className="step-round" src="/assets/step-1.png" alt="Шаг 1" />
                  <Flex direction="column" gap="3" align="center" className="step-text">
                    <Text size="3" weight="bold">
                      Зарегистрируйтесь в программе
                    </Text>
                    <Text size="2" color="gray">
                      Мы подарим вам 500 бонусов за регистрацию!
                    </Text>
                  </Flex>
                </Flex>
                <Flex direction="column" align="center" gap="5" className="step">
                  <img className="step-round" src="/assets/step-2.png" alt="Шаг 2" />
                  <Flex direction="column" gap="3" align="center" className="step-text">
                    <Text size="3" weight="bold">
                      Совершайте действия
                    </Text>
                    <Text size="2" color="gray">
                      Просмотрите доступные действия в бонусном меню и выполняйте те, которые
                      подходят вам
                    </Text>
                  </Flex>
                </Flex>
                <Flex direction="column" align="center" gap="5" className="step">
                  <img className="step-round" src="/assets/step-3.png" alt="Шаг 3" />
                  <Flex direction="column" gap="3" align="center" className="step-text">
                    <Flex align="center" gap="2">
                      <Text size="3" weight="bold">
                        Получайте бонусы
                      </Text>
                      <InfoTooltip text="Каждый бонус равен 1 рублю. Ближайшая выплата будет с 12 по 20 января 2026 года" />
                    </Flex>
                    <Text size="2" color="gray">
                      За каждое выполненное действие вы получите бонусы.
                    </Text>
                  </Flex>
                </Flex>
              </Flex>
              <Button size="3">Зарегистрироваться</Button>
            </Flex>
          </Box>
        </Container>
      </Section>

      <Section size="2">
        <Container size="4">
          <Flex direction="column" align="center" gap="6">
            <Heading size="8" weight="bold">
              Бонусы на выбор
            </Heading>
            <Tabs.Root defaultValue="tariff" className="choose-tabs">
              <Tabs.List justify="center">
                {CHOOSE_TABS.map((tab) => (
                  <Tabs.Trigger key={tab.value} value={tab.value}>
                    {tab.label}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
              {CHOOSE_TABS.map((tab) => (
                <Tabs.Content key={tab.value} value={tab.value}>
                  <Grid columns="3" gap="5" className="choose-grid">
                    {CHOOSE_CARDS.filter((card) => card.categories.includes(tab.value)).map(
                      (card) => (
                        <ChooseCardView card={card} key={card.price + card.descriptionLines[0]} />
                      ),
                    )}
                  </Grid>
                </Tabs.Content>
              ))}
            </Tabs.Root>
          </Flex>
        </Container>
      </Section>

      <Section size="2">
        <Container size="4">
          <Box className="achievements-banner">
            <Flex direction="column" gap="6" className="achievements-content">
              <Heading size="8" weight="medium" className="on-dark">
                Достижения в личном кабинете
              </Heading>
              <Text size="3" className="on-dark achievements-sub">
                Присоединитесь к бонусной программе, чтобы получать достижения
              </Text>
              <Button size="3" className="achievements-cta">
                Смотреть все достижения
              </Button>
            </Flex>
            <Box className="achievements-art" aria-hidden="true" />
          </Box>
        </Container>
      </Section>

      <Section size="2">
        <Container size="4">
          <Card size="4" className="contact-card">
            <Flex justify="between" align="center" gap="6">
              <Flex direction="column" gap="5" className="contact-text">
                <Heading size="8" weight="bold">
                  Контактная информация
                </Heading>
                <ul className="contact-list">
                  <li>
                    <Text size="3" color="gray">
                      +7 (495) 1-346-346
                    </Text>
                  </li>
                  <li>
                    <Text size="3" color="gray">
                      *1945 — бесплатный номер по РФ для абонентов «Мегафон», «Билайн», МТС и Теле2
                    </Text>
                  </li>
                </ul>
                <Flex direction="column" gap="1">
                  <Text size="3" weight="bold">
                    Остались вопросы? Воспользуйтесь бесплатной консультацией
                  </Text>
                  <Text size="3" color="gray">
                    Наш специалист перезвонит и ответит на все вопросы
                  </Text>
                </Flex>
                <Button size="3" className="contact-cta">
                  Получить бесплатную консультацию
                </Button>
              </Flex>
              <Box className="contact-art" aria-hidden="true" />
            </Flex>
          </Card>
        </Container>
      </Section>

      <Section size="2">
        <Container size="4">
          <Flex direction="column" align="center" gap="5" className="faq">
            <Heading size="8" weight="bold">
              Частые вопросы
            </Heading>
            <Text size="3" align="center">
              С подробностями программы «Финам Бонус» вы можете ознакомиться в{" "}
              <Link href="#">Условиях</Link>.
            </Text>
            <Flex direction="column" className="faq-list">
              {FAQ_ITEMS.map((item, i) => {
                const isOpen = openFaq === i;
                return (
                  <Box className="faq-row" key={item.question}>
                    <button
                      type="button"
                      className="faq-heading"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                    >
                      <Text size="4" weight="medium">
                        {item.question}
                      </Text>
                      <img
                        className={`faq-chevron${isOpen ? " open" : ""}`}
                        src="/assets/icon-chevron-down-24.png"
                        alt=""
                        width={15}
                        height={8}
                      />
                    </button>
                    {isOpen && (
                      <Box className="faq-content">
                        <Text size="3" color="gray">
                          {item.answer}
                        </Text>
                      </Box>
                    )}
                    <Separator size="4" />
                  </Box>
                );
              })}
            </Flex>
          </Flex>
        </Container>
      </Section>

      <Section size="2">
        <Container size="4">
          <Flex direction="column" gap="6" className="notes">
            <Heading size="8" weight="medium" className="notes-title">
              Примечания
            </Heading>
            <Flex direction="column" gap="4" className="notes-text">
              <Text size="3" color="gray">
                Операции на финансовом рынке сопряжены с риском и могут привести к потере
                инвестированных средств. Доходность не гарантируется. До совершения сделок
                ознакомьтесь с Регламентом брокерского обслуживания (в том числе с декларациями о
                рисках и тарифами), иными документами и информацией на сайте{" "}
                <Link href="https://zaoik.finam.ru/about" target="_blank">
                  https://zaoik.finam.ru/about
                </Link>
                .
              </Text>
              <Text size="3" color="gray">
                Брокерские услуги оказывает АО «ФИНАМ».
              </Text>
              <Text size="3" color="gray">
                Условия ориентировочные и могут по усмотрению АО «ФИНАМ» быть изменены (в том числе
                в отношении конкретного клиента). Не является офертой.
              </Text>
              <Text size="3" color="gray">
                Программа лояльности «Финам Бонус» (далее – «Программа») проводится организатором
                АО «ФИНАМ» в период с 15.01.2024 до отмены организатором и разделена на этапы
                (календарные кварталы). 4-й Этап в 2025 году заканчивается 26 декабря. Информацию
                об организаторе Программы, о правилах ее проведения, вознаграждении, сроках, месте
                и порядке его получения можно получить в сети Интернет по адресу{" "}
                <Link href="https://bonus.finam.ru/" target="_blank">
                  https://bonus.finam.ru/
                </Link>
                , а также в офисе АО «ФИНАМ» по адресу г. Москва, пер. Настасьинский, д. 7, стр. 2.
              </Text>
              <Text size="3" color="gray">
                Условия программы лояльности «Финам Бонус» доступны по{" "}
                <Link href="#">ссылке</Link>.
              </Text>
              <Text size="3" color="gray">
                Лучший брокер России <Link href="#">по версии народного рейтинга banki.ru</Link>
                <br />
                Брокерская компания 2023 года{" "}
                <Link href="#">по версии премии «Элита фондового рынка»</Link>
                <br />
                Рейтинг на основе отзывов <Link href="#">на платформе Яндекс Карты</Link>
              </Text>
            </Flex>
          </Flex>
        </Container>
      </Section>
    </Box>
  );
}
