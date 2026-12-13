export interface AgentActionCard {
  type: 'calendar_slots' | 'booking_link' | 'lead_captured' | 'handoff';
  slots?: Array<{ iso: string; label: string; time: string }>;
  bookingUrl?: string;
  summary?: string;
}

export interface AgentMessage {
  id: string;
  role: 'assistant' | 'user' | 'system';
  content: string;
  timestamp: string;
  actionCard?: AgentActionCard;
}

export interface AgentSessionPayload {
  sessionId: string;
  locale: 'es' | 'en' | 'pt';
  pageUrl: string;
  messages: AgentMessage[];
  leadContext?: {
    name?: string;
    email?: string;
    company?: string;
    phone?: string;
    intent?:
      | 'ai_agents'
      | 'appointment_flow'
      | 'custom_software'
      | 'discovery'
      | 'rescue';
  };
}

export interface AgentConnectorConfig {
  endpointUrl: string;
  calendarBookingUrl: string;
}

export const defaultAgentConfig: AgentConnectorConfig = {
  endpointUrl: 'https://crm.creapolis.dev/api/public/chat',
  calendarBookingUrl: 'https://calendly.com/creapolis/30min',
};

const AGENT_TIMEOUT_MS = 45_000;

/**
 * Sends a message to the agent webhook. If it is unreachable, answers locally
 * with static information and a link to the real booking calendar.
 */
export async function sendAgentMessage(
  payload: AgentSessionPayload,
  config: AgentConnectorConfig = defaultAgentConfig,
): Promise<AgentMessage> {
  const lastUserMsg =
    [...payload.messages].reverse().find((m) => m.role === 'user')?.content ||
    '';
  const isEn = payload.locale === 'en';
  const isPt = payload.locale === 'pt';

  // 1. Primary real agent connection
  if (config.endpointUrl) {
    try {
      // Use threadId from sessionStorage if available
      let storedThreadId: string | null = null;
      if (typeof window !== 'undefined') {
        storedThreadId = window.sessionStorage.getItem(
          'creapolis_chat_thread_id',
        );
      }

      // Real agent turns routinely need ~15s; bail out gracefully beyond that
      // instead of leaving the visitor on an endless typing indicator.
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), AGENT_TIMEOUT_MS);
      let res: Response;
      try {
        res = await fetch(config.endpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: lastUserMsg,
            threadId: storedThreadId || undefined,
          }),
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timeoutId);
      }

      if (res.ok) {
        const data = await res.json();
        if (data.threadId && typeof window !== 'undefined') {
          window.sessionStorage.setItem(
            'creapolis_chat_thread_id',
            data.threadId,
          );
        }
        if (data.reply) {
          return {
            id: `agent-${Date.now()}`,
            role: 'assistant',
            content: data.reply,
            timestamp: new Date().toISOString(),
          };
        }
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return {
          id: `agent-${Date.now()}`,
          role: 'assistant',
          content: isEn
            ? 'Sorry — that took too long and I would rather not keep you waiting. Could you send your message again?'
            : isPt
              ? 'Desculpa — demorei demais e prefiro não te deixar esperando. Pode enviar sua mensagem de novo?'
              : 'Perdona — tardé demasiado en responderte y prefiero no dejarte esperando. ¿Me repites tu mensaje?',
          timestamp: new Date().toISOString(),
        };
      }
      console.warn(
        '[Creapolis Agent Connector] Live agent failed, falling back to local simulation:',
        err,
      );
    }
  }

  // 2. Smart local simulation fallback
  const fallbackMsg = lastUserMsg.toLowerCase();

  if (
    fallbackMsg.includes('cita') ||
    fallbackMsg.includes('agenda') ||
    fallbackMsg.includes('calendario') ||
    fallbackMsg.includes('book') ||
    fallbackMsg.includes('schedule') ||
    fallbackMsg.includes('reuni')
  ) {
    // Without the live agent we cannot see Tiago's real availability, so we
    // never invent time slots: we hand the visitor the real booking calendar.
    return {
      id: `agent-${Date.now()}`,
      role: 'assistant',
      content: isEn
        ? 'You can book a 30-minute discovery call directly on Tiago’s calendar — pick whatever time suits you best:'
        : isPt
          ? 'Você pode agendar uma chamada de diagnóstico de 30 minutos direto na agenda do Tiago — escolha o horário que for melhor para você:'
          : 'Puedes agendar una llamada de diagnóstico de 30 minutos directamente en el calendario de Tiago — elige el horario que mejor te quede:',
      timestamp: new Date().toISOString(),
      actionCard: {
        type: 'booking_link',
        bookingUrl: config.calendarBookingUrl,
      },
    };
  }

  if (
    fallbackMsg.includes('precio') ||
    fallbackMsg.includes('cost') ||
    fallbackMsg.includes('price') ||
    fallbackMsg.includes('cuanto') ||
    fallbackMsg.includes('cuánto') ||
    fallbackMsg.includes('quanto') ||
    fallbackMsg.includes('custo') ||
    fallbackMsg.includes('preço')
  ) {
    return {
      id: `agent-${Date.now()}`,
      role: 'assistant',
      content: isEn
        ? 'Our fixed-price models: 1) AI Agent & Scheduling: from $2,500 USD (2-4 wks). 2) Discovery Sprint: $1,200–$2,000 USD (100% credited to build). 3) Custom MVP Build: from $6,500 USD. Would you like to schedule a 30-min discovery call to review your exact workflow?'
        : isPt
          ? 'Nossos modelos com escopo fechado: 1) Agentes de IA e Agendamento: a partir de $2,500 USD (2-4 semanas). 2) Discovery Sprint: $1,200–$2,000 USD (100% creditável ao build). 3) MVP sob medida: a partir de $6,500 USD. Quer agendar uma chamada para analisar seu caso?'
          : 'Trabajamos con paquetes de alcance cerrado: 1) Agentes de IA y Agendamiento: desde $2,500 USD (2 a 4 semanas). 2) Discovery Sprint: $1,200–$2,000 USD (100% acreditable al desarrollo). 3) MVP a medida: desde $6,500 USD. ¿Quieres que revisemos tu flujo en una llamada de 30 minutos sin costo?',
      timestamp: new Date().toISOString(),
    };
  }

  return {
    id: `agent-${Date.now()}`,
    role: 'assistant',
    content: isEn
      ? 'I can help qualify your project, calculate estimated savings with AI agents, or book a call directly in Tiago’s calendar. Which system would you like to explore?'
      : isPt
        ? 'Posso te ajudar a qualificar seu projeto, calcular o retorno de agentes de IA ou agendar uma reunião direto na agenda do Tiago. Qual área deseja explorar?'
        : 'Te puedo ayudar a evaluar la viabilidad de tu proyecto, calcular el ahorro con agentes de IA o agendar una llamada directamente en la agenda de Tiago. ¿Qué flujo te gustaría automatizar primero?',
    timestamp: new Date().toISOString(),
  };
}
