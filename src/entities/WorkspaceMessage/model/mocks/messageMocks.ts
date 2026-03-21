import type { PaginatedResponse } from "@/shared/types/pagination";
import { MessageRole, MessageStatus } from "../types/workspaceMessage";
import type { WorkspaceMessage } from "../types/workspaceMessage";

export const MOCK_MESSAGES: WorkspaceMessage[] = [
  {
    id: "msg-1",
    role: MessageRole.USER,
    content: "Какие основные угрозы для промышленных SCADA-систем?",
    createdAt: "2026-03-20T09:00:00Z",
    sourceReferences: [],
    status: MessageStatus.SENT,
  },
  {
    id: "msg-2",
    role: MessageRole.ASSISTANT,
    content: `Основные угрозы для SCADA-систем:

1. **Удалённый доступ** — незащищённые VPN и RDP
2. **Устаревшее ПО** — неподдерживаемые ОС без патчей
3. **Отсутствие сегментации** — плоская сеть IT/OT
4. **Фишинг** — социальная инженерия операторов
5. **Инсайдерские угрозы** — привилегированные пользователи без мониторинга`,
    createdAt: "2026-03-20T09:01:00Z",
    sourceReferences: [1, 3],
    status: MessageStatus.SENT,
  },
  {
    id: "msg-3",
    role: MessageRole.USER,
    content: "Какие стандарты регулируют безопасность АСУ ТП?",
    createdAt: "2026-03-20T09:05:00Z",
    sourceReferences: [],
    status: MessageStatus.SENT,
  },
  {
    id: "msg-4",
    role: MessageRole.ASSISTANT,
    content: `Ключевые стандарты:

- **IEC 62443** — серия стандартов для промышленной кибербезопасности
- **NIST SP 800-82** — руководство по безопасности ICS
- **ISO 27001** — система управления ИБ
- **ГОСТ Р 56205** — российский аналог IEC 62443

Рекомендую начать с IEC 62443, так как он наиболее специфичен для вашего контекста.`,
    createdAt: "2026-03-20T09:06:00Z",
    sourceReferences: [2],
    status: MessageStatus.SENT,
  },
  {
    id: "msg-5",
    role: MessageRole.USER,
    content: "Составь план аудита безопасности на квартал",
    createdAt: "2026-03-20T09:15:00Z",
    sourceReferences: [],
    status: MessageStatus.SENT,
  },
  {
    id: "msg-6",
    role: MessageRole.ASSISTANT,
    content: `**План аудита Q2 2026:**

**Неделя 1–2:** Инвентаризация активов
→ Сканирование сети, каталогизация устройств

**Неделя 3–4:** Оценка уязвимостей
→ Nessus/OpenVAS сканы, анализ конфигураций

**Неделя 5–6:** Тестирование на проникновение
→ Внешний и внутренний пентест

**Неделя 7–8:** Анализ политик и процедур
→ Проверка документации, опрос персонала

**Неделя 9–10:** Отчётность
→ Матрица рисков, план устранения, презентация руководству

Бюджет: ~₽1.8M (включая внешних аудиторов).`,
    createdAt: "2026-03-20T09:17:00Z",
    sourceReferences: [1, 2, 4],
    status: MessageStatus.SENT,
  },
  {
    id: "msg-7",
    role: MessageRole.USER,
    content: "Что такое модель Purdue и как она применяется?",
    createdAt: "2026-03-20T09:30:00Z",
    sourceReferences: [],
    status: MessageStatus.SENT,
  },
  {
    id: "msg-8",
    role: MessageRole.ASSISTANT,
    content: `**Модель Purdue** — эталонная архитектура для промышленных сетей:

- **Уровень 0:** Физические процессы (датчики, исполнительные механизмы)
- **Уровень 1:** Контроллеры (PLC, RTU)
- **Уровень 2:** Системы управления (HMI, SCADA)
- **Уровень 3:** Операции (MES, Historian)
- **DMZ:** Буферная зона
- **Уровень 4–5:** Корпоративная сеть (ERP, email)

Главный принцип — трафик не должен пересекать уровни напрямую без прохождения через DMZ.`,
    createdAt: "2026-03-20T09:32:00Z",
    sourceReferences: [3],
    status: MessageStatus.SENT,
  },
  {
    id: "msg-9",
    role: MessageRole.USER,
    content:
      "Проанализируй основные уязвимости из отчёта и предложи матрицу приоритетов по NIST.",
    createdAt: "2026-03-20T10:00:00Z",
    sourceReferences: [],
    status: MessageStatus.SENT,
  },
  {
    id: "msg-10",
    role: MessageRole.ASSISTANT,
    content: `Рекомендую матрицу приоритетов по NIST:

**Неделя 1–2 (Критично)**
→ Патч-менеджмент SCADA-систем
→ Сегментация сети (VLAN для OT/IT)

**Месяц 1 (Высокий приоритет)**
→ Внедрение MFA на все входные точки
→ Обучение сотрудников по фишингу

**Квартал 1 (Среднесрочно)**
→ Сертификация по ISO 27001
→ Внедрение SIEM-системы

Бюджет на критичные меры: ~₽2.3M по оценкам из аудита.`,
    createdAt: "2026-03-20T10:01:30Z",
    sourceReferences: [2, 4],
    status: MessageStatus.SENT,
  },
  {
    id: "msg-11",
    role: MessageRole.USER,
    content: "Какие инструменты мониторинга рекомендуешь для OT-сети?",
    createdAt: "2026-03-20T10:15:00Z",
    sourceReferences: [],
    status: MessageStatus.SENT,
  },
  {
    id: "msg-12",
    role: MessageRole.ASSISTANT,
    content: `Инструменты для мониторинга OT-сетей:

**Специализированные:**
- **Claroty** — глубокая видимость промышленных протоколов
- **Nozomi Networks** — обнаружение аномалий в реальном времени
- **Dragos** — threat intelligence для ICS

**Универсальные:**
- **Splunk** — SIEM с OT-плагинами
- **Grafana + Prometheus** — метрики и алерты
- **Wireshark** — анализ трафика

Для вашего масштаба рекомендую Nozomi + Splunk как основную связку.`,
    createdAt: "2026-03-20T10:17:00Z",
    sourceReferences: [1, 5],
    status: MessageStatus.SENT,
  },
  {
    id: "msg-13",
    role: MessageRole.USER,
    content: "Подготовь краткий бриф для руководства по результатам анализа",
    createdAt: "2026-03-20T10:30:00Z",
    sourceReferences: [],
    status: MessageStatus.SENT,
  },
  {
    id: "msg-14",
    role: MessageRole.ASSISTANT,
    content: `**Бриф для руководства:**

🔴 **Критические риски (3):** Непропатченные SCADA, плоская сеть, отсутствие MFA
🟡 **Высокие риски (5):** Устаревшие ОС, слабые пароли, нет мониторинга OT
🟢 **Средние (8):** Документация, обучение, резервное копирование

**Требуемый бюджет:** ₽4.1M на Q2–Q3
**ROI:** Снижение вероятности инцидента на ~70%
**Срок реализации:** 6 месяцев для критических мер

Рекомендую утвердить первый этап (₽2.3M) на ближайшем совещании.`,
    createdAt: "2026-03-20T10:32:00Z",
    sourceReferences: [1, 2, 3, 4],
    status: MessageStatus.SENT,
  },
];

/**
 * Page 1 = самые свежие сообщения (конец массива).
 * Каждая следующая страница — более старые.
 */
export function getMockMessagesPage(
  page: number,
  limit: number,
): PaginatedResponse<WorkspaceMessage> {
  const total = MOCK_MESSAGES.length;
  const end = total - (page - 1) * limit;
  const start = Math.max(end - limit, 0);
  const items = MOCK_MESSAGES.slice(start, end);

  return {
    items,
    total,
    page,
    limit,
  };
}
