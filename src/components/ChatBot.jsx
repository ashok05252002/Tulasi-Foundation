import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  CornerDownLeft,
  Headphones,
  MessageCircle,
  MoreVertical,
  Phone,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { companyData } from '../data/companyData';
import { mockProjects } from '../data/mockProjects';
import { offices, getWhatsAppUrl } from '../config/contact';

const OPENING_OPTIONS = [
  'I want to buy a property.',
  'I want to develop my land.',
  'I want to sell my land.',
  'I want to know about Tulasi Foundation.',
];

const ChatBot = ({ actionButton = null }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const getCurrentTime = () =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const createInitialMessages = () => [
    {
      id: 1,
      sender: 'bot',
      text: `Welcome to ${companyData.name} — ${companyData.tagline}.`,
      time: getCurrentTime(),
    },
    {
      id: 2,
      sender: 'bot',
      text: 'What are you looking for?',
      time: getCurrentTime(),
      options: OPENING_OPTIONS,
    },
  ];

  const [messages, setMessages] = useState(createInitialMessages);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasUnread(false);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen, messages, isTyping]);

  const addBotMessage = (text, options = null) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          sender: 'bot',
          text,
          time: getCurrentTime(),
          options,
        },
      ]);
      setIsTyping(false);
    }, 450);
  };

  const handleSend = (textToSend = null) => {
    const text = (textToSend !== null ? textToSend : inputValue).trim();
    if (!text) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: 'user',
        text,
        time: getCurrentTime(),
      },
    ]);
    if (textToSend === null) setInputValue('');
    handleBotLogic(text);
  };

  const handleBotLogic = (input) => {
    const lower = input.toLowerCase();

    if (lower.includes('buy a property') || lower.includes('ajra') || lower.includes('project')) {
      const list = mockProjects
        .map((p) => `• ${p.name} (${p.status})`)
        .join('\n');
      addBotMessage(
        `We offer DTCP-approved plots, villas (${companyData.villasBuiltDisplay} built), and apartments.\n\nConfirmed AJRA Garden projects in Kanyakumari district:\n${list}`,
        [
          'DTCP Approval Info',
          'Book Site Visit',
          'Plots, Villas & Apartments',
          'Main Menu',
        ]
      );
    } else if (lower.includes('develop my land') || lower.includes('joint venture') || lower.includes('jv')) {
      addBotMessage(
        'Joint Venture (JV): You keep ownership of your land as defined in the JV agreement. Tulasi Foundation handles DTCP approvals, planning, construction, marketing, and sales, and you receive an agreed share of developed area or sale proceeds in writing.',
        ['Landowner Enquiry', 'Outright Purchase', 'Nagercoil Office', 'Chennai Office', 'Main Menu']
      );
    } else if (lower.includes('sell my land') || lower.includes('outright')) {
      addBotMessage(
        'Outright Purchase: You sell your land directly to Tulasi Foundation at an agreed price. We take on development, approval, and sales responsibilities, and you receive a fixed price per the transaction terms.',
        ['Landowner Enquiry', 'Joint Venture (JV)', 'Nagercoil Office', 'Chennai Office', 'Main Menu']
      );
    } else if (lower.includes('know about tulasi') || lower.includes('about') || lower.includes('experience') || lower.includes('31')) {
      addBotMessage(
        `${companyData.name} brings ${companyData.experienceYears} years of real estate experience, rooted in Kanyakumari under Managing Director ${companyData.leadership.managingDirector.name}.\n\n• ${companyData.completedAjraDisplay} completed AJRA Garden projects\n• ${companyData.villasBuiltDisplay} villas built\n• ${companyData.sqFtSoldFormatted} sq. ft. sold\n\nNow expanding to Chennai with approvals first, quality construction, and transparent dealing.`,
        ['In-House Capabilities', 'Chennai Expansion', 'AJRA Garden Projects', 'Main Menu']
      );
    } else if (lower.includes('dtcp') || lower.includes('approval')) {
      addBotMessage(
        'Approvals First. Quality Construction Next.\n\nWe follow a 4-stage process: Land → DTCP Approval → Construction → Plot or Home. DTCP approval provides clear planning and easier bank financing for buyers, and proper statutory handling for landowners.',
        ['Book Site Visit', 'In-House Capabilities', 'Main Menu']
      );
    } else if (lower.includes('capabilit') || lower.includes('in-house') || lower.includes('villa') || lower.includes('apartment') || lower.includes('plot')) {
      addBotMessage(
        'Design to Delivery, Under One Roof (50+ villas built):\n1. Architecture — experienced in-house design team\n2. Construction — quality building on approved land\n3. Interiors — finished homes, ready to move in\n4. CCTV Security — in-house surveillance\n5. Home Theatre — in-house audio-visual setups\n6. Handover — complete delivery to customers',
        ['Book Site Visit', 'AJRA Garden Projects', 'Main Menu']
      );
    } else if (lower.includes('chennai') && lower.includes('expansion')) {
      addBotMessage(
        `From Kanyakumari to Chennai: After delivering ${companyData.completedAjraDisplay} AJRA Garden projects and ${companyData.villasBuiltDisplay} villas in Kanyakumari, Tulasi Foundation brings the same approvals-first, quality construction, and transparent dealing approach to Chennai.`,
        ['Chennai Office', 'I want to develop my land.', 'Main Menu']
      );
    } else if (lower.includes('nagercoil')) {
      const o = offices.nagercoil;
      addBotMessage(
        `Nagercoil Head Office:\n${o.name} (${o.designation})\nPhone: ${o.phone}\nEmail: ${o.email}\nAddress: ${o.address}`,
        ['Chat on WhatsApp', 'Chennai Office', 'Main Menu']
      );
    } else if (lower.includes('chennai')) {
      const o = offices.chennai;
      addBotMessage(
        `Chennai Office:\n${o.name} (${o.designation})\nPhone: ${o.phone}\nEmail: ${o.email}\nAddress: ${o.address}`,
        ['Nagercoil Office', 'Landowner Enquiry', 'Main Menu']
      );
    } else if (lower.includes('site visit') || lower.includes('visit') || lower.includes('book')) {
      addBotMessage(
        `You can schedule a site visit through the Contact section on our page or directly via WhatsApp with our Nagercoil office (${offices.nagercoil.phone}).`,
        ['Chat on WhatsApp', 'Nagercoil Office', 'Main Menu']
      );
    } else if (lower.includes('landowner') || lower.includes('enquiry')) {
      addBotMessage(
        'Visit our Partner With Us page (/partnership) to submit your land details (location, extent, district, survey number, and preferred model) via WhatsApp or email.',
        ['Chat on WhatsApp', 'Nagercoil Office', 'Chennai Office', 'Main Menu']
      );
    } else if (lower.includes('whatsapp')) {
      window.open(
        getWhatsAppUrl('Hello Tulasi Foundation, I would like to enquire.'),
        '_blank',
        'noopener,noreferrer'
      );
      addBotMessage(
        'WhatsApp has been opened with a prefilled message. Please click Send in WhatsApp to connect with our Nagercoil office.',
        ['Main Menu']
      );
    } else if (lower.includes('main menu') || lower.includes('menu')) {
      addBotMessage('What are you looking for?', OPENING_OPTIONS);
    } else {
      addBotMessage(
        `Thank you for your message. Please choose one of the options below or contact our Nagercoil (${offices.nagercoil.phone}) or Chennai (${offices.chennai.phone}) office directly.`,
        OPENING_OPTIONS
      );
    }
  };

  const handleReset = () => {
    setMessages(createInitialMessages());
    setShowMenu(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div
      className={`floating-actions-dock fixed flex flex-col items-end font-sans print:hidden ${
        isOpen ? 'z-50' : 'z-40'
      }`}
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 flex h-[540px] max-h-[calc(100svh-8.5rem-env(safe-area-inset-bottom,0px))] w-[calc(100vw-2rem-env(safe-area-inset-left,0px)-env(safe-area-inset-right,0px))] flex-col overflow-hidden rounded-[22px] bg-[#efeae2] shadow-[0_24px_60px_rgba(16,44,28,0.28)] border border-[#102c1c]/15 sm:mb-4 sm:max-h-[calc(100svh-10rem-env(safe-area-inset-bottom,0px))] sm:w-[390px]"
          >
            {/* Header */}
            <div className="relative z-10 flex items-center justify-between bg-[#0f2c1c] px-4 py-3.5 text-white shadow-md">
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white p-1.5 shadow-sm">
                  <img
                    src="/tulasi-logo-icon.png"
                    alt="Tulasi Foundation"
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#0f2c1c] bg-[#22c55e]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-wide text-white flex items-center gap-1.5">
                    Tulasi Foundation
                    <Sparkles size={12} className="text-[#D6B563]" />
                  </h3>
                  <p className="text-[11px] font-medium text-[#a9d4b5]">
                    {isTyping ? 'Typing...' : 'Online · Kanyakumari & Chennai'}
                  </p>
                </div>
              </div>

              <div className="relative flex items-center gap-1">
                <a
                  href={`tel:${offices.nagercoil.phoneRaw}`}
                  title="Call Nagercoil Office"
                  className="rounded-full p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Phone size={16} />
                </a>

                <button
                  onClick={() => setShowMenu((prev) => !prev)}
                  className="rounded-full p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                  aria-label="Chat options"
                >
                  <MoreVertical size={17} />
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  className="rounded-full p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                  aria-label="Close chat"
                >
                  <ChevronDown size={19} />
                </button>

                <AnimatePresence>
                  {showMenu && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: -5 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: -5 }}
                      className="absolute right-0 top-12 w-44 rounded-xl bg-white py-1.5 text-xs text-[#102c1c] shadow-xl border border-black/10 z-20"
                    >
                      <button
                        onClick={handleReset}
                        className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left font-medium hover:bg-black/5"
                      >
                        <RotateCcw size={14} className="text-[#1d6b3e]" />
                        Reset Conversation
                      </button>
                      <button
                        onClick={() => {
                          setShowMenu(false);
                          setIsOpen(false);
                        }}
                        className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left font-medium hover:bg-black/5 text-red-600"
                      >
                        <X size={14} />
                        Close Chat
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Messages */}
            <div className="relative flex-1 overflow-y-auto px-4 py-4 space-y-4">
              <div className="flex justify-center">
                <span className="rounded-full bg-[#d4dfd5] px-3 py-1 text-[10px] font-semibold tracking-wider text-[#2c4234] uppercase">
                  Today
                </span>
              </div>

              {messages.map((msg) => (
                <div key={msg.id} className="flex flex-col">
                  <div
                    className={`relative max-w-[85%] rounded-2xl px-4 py-2.5 text-sm shadow-sm whitespace-pre-line ${
                      msg.sender === 'user'
                        ? 'self-end rounded-br-sm bg-[#dcf8c6] text-[#102c1c]'
                        : 'self-start rounded-bl-sm bg-white text-[#102c1c]'
                    }`}
                  >
                    <p className="leading-relaxed">{msg.text}</p>
                    <div
                      className={`mt-1 flex items-center gap-1 text-[9px] ${
                        msg.sender === 'user'
                          ? 'justify-end text-[#5a7661]'
                          : 'justify-end text-[#7a8b80]'
                      }`}
                    >
                      <span>{msg.time}</span>
                      {msg.sender === 'user' && <Check size={11} className="text-[#3b82f6]" />}
                    </div>
                  </div>

                  {msg.options && msg.options.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5 self-start max-w-[92%]">
                      {msg.options.map((option) => (
                        <button
                          key={option}
                          onClick={() => handleSend(option)}
                          className="rounded-full border border-[#1d6b3e]/30 bg-white px-3 py-1.5 text-xs font-medium text-[#1d6b3e] shadow-sm transition-all hover:bg-[#1d6b3e] hover:text-white active:scale-95"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-1.5 self-start rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-sm">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#1d6b3e]/60" style={{ animationDelay: '0ms' }} />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#1d6b3e]/60" style={{ animationDelay: '150ms' }} />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#1d6b3e]/60" style={{ animationDelay: '300ms' }} />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="bg-[#f0f0f0] px-3 py-3 border-t border-black/5">
              <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm border border-black/5">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your message..."
                  className="flex-1 bg-transparent text-sm text-[#102c1c] outline-none placeholder:text-[#86968c]"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!inputValue.trim()}
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-all ${
                    inputValue.trim()
                      ? 'bg-[#1d6b3e] text-white hover:bg-[#102c1c] hover:scale-105'
                      : 'bg-black/5 text-[#a0aba4] cursor-not-allowed'
                  }`}
                  aria-label="Send message"
                >
                  {inputValue.trim() ? <Send size={15} /> : <CornerDownLeft size={15} />}
                </button>
              </div>

              <div className="mt-1.5 flex items-center justify-center gap-1.5 text-[10px] text-[#7a857e]">
                <Headphones size={10} />
                <span>Tulasi Foundation Support · Nagercoil &amp; Chennai</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shared Floating Triggers Stack */}
      <div className="floating-actions-triggers flex flex-col items-center gap-2.5 sm:gap-3">
        {actionButton}

        <motion.button
          onClick={() => setIsOpen((prev) => !prev)}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          aria-label={isOpen ? 'Close chat support' : 'Open chat support'}
          className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-[#1d6b3e] text-white shadow-[0_8px_28px_rgba(16,44,28,0.28)] transition-all hover:bg-[#102c1c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6b3e] sm:h-14 sm:w-14"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={20} className="sm:h-[22px] sm:w-[22px]" />
              </motion.div>
            ) : (
              <motion.div
                key="chat"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <MessageCircle size={22} className="fill-current text-white sm:h-6 sm:w-6" />
                {hasUnread && (
                  <span className="absolute -right-1 -top-1 flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500 border border-white" />
                  </span>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {!isOpen && (
            <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-[#102c1c] px-3 py-1.5 text-xs font-medium text-white shadow-lg opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:inline-block">
              Chat with us
            </span>
          )}
        </motion.button>
      </div>
    </div>
  );
};

export default ChatBot;
